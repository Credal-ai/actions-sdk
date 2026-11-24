import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import deepResearch from "../../src/actions/providers/firecrawl/deepResearch";
import { firecrawlDeepResearchParamsSchema } from "../../src/actions/autogen/types";
import type { firecrawlDeepResearchParamsType } from "../../src/actions/autogen/types";
import { ApiError } from "../../src/actions/util/axiosClient";

/* eslint-disable @typescript-eslint/no-explicit-any */
const mockPost = jest.fn<(...args: any[]) => Promise<any>>();
const mockGet = jest.fn<(...args: any[]) => Promise<any>>();
const mockDelete = jest.fn<(...args: any[]) => Promise<any>>();

jest.mock("../../src/actions/util/axiosClient", () => ({
  ...(jest.requireActual("../../src/actions/util/axiosClient") as object),
  axiosClient: {
    post: (...args: any[]) => mockPost(...args),
    get: (...args: any[]) => mockGet(...args),
    delete: (...args: any[]) => mockDelete(...args),
  },
}));

const authParams = { apiKey: "fc-test" };
const agentUrl = "https://api.firecrawl.dev/v2/agent";
const runUrl = `${agentUrl}/job-1`;
const authHeaders = { Authorization: "Bearer fc-test" };

const processing = { data: { success: true, status: "processing" } };
const sources = [{ url: "https://example.com/cereal", title: "Cereal history" }];
const completed = { data: { success: true, status: "completed", data: { report: "# Cereal", sources } } };

// A request must carry a finite timeout of at most maxMs, or one stalled connection could hang the action forever
const expectBoundedRequest = (call: unknown[], url: string, maxMs: number) => {
  const [calledUrl, ...rest] = call;
  const config = rest[rest.length - 1] as { headers: unknown; timeout: unknown };
  expect(calledUrl).toBe(url);
  expect(config.headers).toEqual(authHeaders);
  expect(typeof config.timeout).toBe("number");
  expect(config.timeout as number).toBeGreaterThan(0);
  expect(config.timeout as number).toBeLessThanOrEqual(maxMs);
};

describe("firecrawl deepResearch", () => {
  beforeEach(() => {
    // fake timers so the polling backoff and the time limit play out instantly
    jest.useFakeTimers();
    mockPost.mockReset();
    mockGet.mockReset();
    mockDelete.mockReset();
    mockPost.mockResolvedValue({ status: 200, data: { success: true, id: "job-1" } });
    mockDelete.mockResolvedValue({ data: { success: true } });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("starts an agent run and returns its report and sources", async () => {
    mockGet.mockResolvedValueOnce(processing).mockResolvedValueOnce(completed);

    const result = deepResearch({ params: { query: "research cereal", maxCredits: 100 }, authParams });
    await jest.advanceTimersByTimeAsync(5_000);

    await expect(result).resolves.toEqual({ finalAnalysis: "# Cereal", sources });
    expect(mockPost).toHaveBeenCalledTimes(1);
    expect(mockPost).toHaveBeenCalledWith(
      agentUrl,
      {
        prompt: "research cereal",
        schema: {
          type: "object",
          properties: {
            report: { type: "string", description: "A markdown report that answers the question" },
            sources: {
              type: "array",
              items: {
                type: "object",
                properties: { url: { type: "string" }, title: { type: "string" } },
                required: ["url", "title"],
              },
            },
          },
          required: ["report", "sources"],
        },
        maxCredits: 100,
      },
      { headers: authHeaders, timeout: expect.any(Number), signal: expect.any(AbortSignal) },
    );
    expect(mockGet).toHaveBeenCalledTimes(2);
    expectBoundedRequest(mockPost.mock.calls[0], agentUrl, 30_000);
    expectBoundedRequest(mockGet.mock.calls[0], runUrl, 30_000);
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("still accepts the retired maxDepth and maxUrls params and does not send them to Firecrawl", async () => {
    const legacyParams = { query: "research cereal", timeLimit: 30, maxDepth: 2, maxUrls: 5 };
    expect(firecrawlDeepResearchParamsSchema.safeParse(legacyParams)).toEqual({
      success: true,
      data: { query: "research cereal", timeLimit: 30 },
    });
    mockGet.mockResolvedValueOnce(completed);

    await deepResearch({ params: legacyParams, authParams });

    const body = mockPost.mock.calls[0][1];
    expect(body).not.toHaveProperty("maxDepth");
    expect(body).not.toHaveProperty("maxUrls");
    expect(body.prompt).toBe("research cereal");
  });

  it("normalizes numeric strings accepted by the public action's parameter validation", async () => {
    // invokeAction validates with the coercing schema but passes the original parameters to the provider.
    const params = { query: "research cereal", maxCredits: "100" } as unknown as firecrawlDeepResearchParamsType;
    mockGet.mockResolvedValueOnce(completed);

    await deepResearch({ params, authParams });

    expect(mockPost.mock.calls[0][1].maxCredits).toBe(100);
  });

  it("returns an empty source list when the run reports no sources", async () => {
    mockGet.mockResolvedValueOnce({ data: { status: "completed", data: { report: "# Cereal" } } });

    await expect(deepResearch({ params: { query: "research cereal" }, authParams })).resolves.toEqual({
      finalAnalysis: "# Cereal",
      sources: [],
    });
  });

  it("throws the agent error when the run fails, without cancelling a run that already ended", async () => {
    mockGet.mockResolvedValueOnce({ data: { success: true, status: "failed", error: "Agent reached max credits" } });

    await expect(deepResearch({ params: { query: "research cereal" }, authParams })).rejects.toThrow(
      "Deep research failed. Reason: Agent reached max credits",
    );
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("does not return a credit-limited run's partial report as completed research", async () => {
    mockGet.mockResolvedValueOnce({
      data: {
        status: "failed",
        stopReason: "credit_limit_reached",
        error: "Agent reached max credits",
        partial: { report: "Incomplete report", sources },
        partialSchemaValid: true,
      },
    });

    await expect(deepResearch({ params: { query: "research cereal", maxCredits: 100 }, authParams })).rejects.toThrow(
      "Deep research failed. Reason: Agent reached max credits",
    );
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("throws instead of returning an empty report when a completed run has no report", async () => {
    mockGet.mockResolvedValueOnce({ data: { success: true, status: "completed", data: { sources } } });

    await expect(deepResearch({ params: { query: "research cereal" }, authParams })).rejects.toThrow(
      "Deep research completed without a report.",
    );
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("requires an API key before calling Firecrawl", async () => {
    await expect(deepResearch({ params: { query: "research cereal" }, authParams: {} })).rejects.toThrow(
      "Missing Firecrawl API key",
    );
    expect(mockPost).not.toHaveBeenCalled();
  });

  it("throws when Firecrawl does not return a run id", async () => {
    mockPost.mockResolvedValue({ status: 200, data: {} });

    await expect(deepResearch({ params: { query: "research cereal" }, authParams })).rejects.toThrow(
      "Failed to start deep research (no job id). HTTP 200",
    );
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("aborts a stalled start request after 30 seconds without polling an unknown run", async () => {
    const error = new ApiError("Start request aborted");
    mockPost.mockImplementationOnce(
      (_url, _body, { signal }) =>
        new Promise((_resolve, reject) => {
          signal.addEventListener("abort", () => reject(error), { once: true });
        }),
    );
    const result = deepResearch({ params: { query: "research cereal" }, authParams });
    const outcome = expect(result).rejects.toBe(error);

    await jest.advanceTimersByTimeAsync(30_000);

    await outcome;
    expect(mockGet).not.toHaveBeenCalled();
    expect(mockDelete).not.toHaveBeenCalled();
    expect(jest.getTimerCount()).toBe(0);
  });

  describe("time limit", () => {
    // The polling budget is the time limit plus a 15s buffer, including requests and backoff sleeps.
    // A missing or non-positive time limit falls back to 60s.
    it.each([
      { timeLimit: 30, waitMs: 45_000 },
      { timeLimit: undefined, waitMs: 75_000 },
      { timeLimit: 0, waitMs: 75_000 },
      { timeLimit: "5" as unknown as number, waitMs: 20_000 },
    ])(
      "keeps polling for $waitMs ms with timeLimit $timeLimit, then cancels the run",
      async ({ timeLimit, waitMs }) => {
        mockGet.mockResolvedValue(processing);
        let settled = false;

        const result = deepResearch({ params: { query: "research cereal", timeLimit }, authParams });
        const outcome = expect(result).rejects.toThrow("Deep research polling timed out.");
        result.catch(() => undefined).finally(() => (settled = true));

        await jest.advanceTimersByTimeAsync(waitMs - 1_000);
        expect(settled).toBe(false);
        expect(mockDelete).not.toHaveBeenCalled();

        await jest.advanceTimersByTimeAsync(6_000);
        await outcome;
        expect(mockDelete).toHaveBeenCalledTimes(1);
        expectBoundedRequest(mockDelete.mock.calls[0], runUrl, 10_000);
      },
    );

    it("keeps waiting through a payload without a status, then cancels the run once the time is up", async () => {
      mockGet.mockResolvedValue({ data: { success: true } });

      const result = deepResearch({ params: { query: "research cereal", timeLimit: 5 }, authParams });
      const outcome = expect(result).rejects.toThrow("Deep research polling timed out (no status).");
      await jest.advanceTimersByTimeAsync(30_000);

      await outcome;
      expect(mockDelete).toHaveBeenCalledWith(runUrl, expect.anything());
    });

    it("recovers when a payload without a status is followed by a real one", async () => {
      mockGet.mockResolvedValueOnce({ data: { success: true } }).mockResolvedValueOnce(completed);

      const result = deepResearch({ params: { query: "research cereal" }, authParams });
      await jest.advanceTimersByTimeAsync(5_000);

      await expect(result).resolves.toEqual({ finalAnalysis: "# Cereal", sources });
      expect(mockDelete).not.toHaveBeenCalled();
    });

    it("stops at the deadline without sleeping past it or starting another status request", async () => {
      mockGet.mockResolvedValue(processing);
      const result = deepResearch({ params: { query: "research cereal", timeLimit: 5 }, authParams });
      const outcome = expect(result).rejects.toThrow("Deep research polling timed out.");

      await jest.advanceTimersByTimeAsync(20_000);

      expect(mockDelete).toHaveBeenCalledTimes(1);
      const pollCount = mockGet.mock.calls.length;
      await jest.advanceTimersByTimeAsync(5_000);
      expect(mockGet).toHaveBeenCalledTimes(pollCount);
      await outcome;
    });

    it("aborts an in-flight status request when the polling budget expires", async () => {
      mockGet.mockImplementationOnce(
        (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal?.addEventListener("abort", () => reject(new ApiError("Status request aborted")), { once: true });
          }),
      );
      const result = deepResearch({ params: { query: "research cereal", timeLimit: 5 }, authParams });
      const outcome = expect(result).rejects.toThrow("Deep research polling timed out.");

      await jest.advanceTimersByTimeAsync(19_999);
      expect(mockDelete).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(1);

      expect(mockDelete).toHaveBeenCalledTimes(1);
      await outcome;
    });

    it("rejects a completed response received after the polling deadline", async () => {
      mockGet.mockImplementationOnce(() => new Promise(resolve => setTimeout(() => resolve(completed), 25_000)));
      const result = deepResearch({ params: { query: "research cereal", timeLimit: 5 }, authParams });
      const outcome = expect(result).rejects.toThrow("Deep research polling timed out.");

      await jest.advanceTimersByTimeAsync(25_000);

      await outcome;
    });
  });

  describe("cleanup of a run that is no longer being waited for", () => {
    it("aborts a stalled status request after 30 seconds and cancels the run", async () => {
      const error = new ApiError("Status request aborted");
      mockGet.mockImplementationOnce(
        (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal?.addEventListener("abort", () => reject(error), { once: true });
          }),
      );
      const result = deepResearch({ params: { query: "research cereal", timeLimit: 60 }, authParams });
      const outcome = expect(result).rejects.toBe(error);

      await jest.advanceTimersByTimeAsync(30_000);

      expect(mockDelete).toHaveBeenCalledTimes(1);
      await outcome;
      expect(jest.getTimerCount()).toBe(0);
    });

    it("aborts a stalled cancellation after 10 seconds and preserves the polling error", async () => {
      const error = new ApiError("Request failed with status 503", 503);
      mockGet.mockRejectedValueOnce(error);
      mockDelete.mockImplementationOnce(
        (_url, { signal }) =>
          new Promise((_resolve, reject) => {
            signal?.addEventListener("abort", () => reject(new ApiError("Cancel request aborted")), { once: true });
          }),
      );
      let settled = false;
      const result = deepResearch({ params: { query: "research cereal" }, authParams });
      const outcome = expect(result).rejects.toBe(error);
      result.catch(() => undefined).finally(() => (settled = true));

      await jest.advanceTimersByTimeAsync(9_999);
      expect(settled).toBe(false);
      await jest.advanceTimersByTimeAsync(1);

      expect(settled).toBe(true);
      await outcome;
      expect(jest.getTimerCount()).toBe(0);
    });

    it.each([
      { name: "a 503", error: new ApiError("Request failed with status 503", 503, { error: "unavailable" }) },
      { name: "a 429", error: new ApiError("Request failed with status 429", 429, { error: "rate limited" }) },
      { name: "a network error", error: new ApiError("No response received from server for the run") },
    ])("cancels the run and rethrows the error when a status request fails with $name", async ({ error }) => {
      mockGet.mockResolvedValueOnce(processing).mockRejectedValueOnce(error);

      const result = deepResearch({ params: { query: "research cereal" }, authParams });
      const outcome = expect(result).rejects.toBe(error);
      await jest.advanceTimersByTimeAsync(5_000);

      await outcome;
      expect(mockDelete).toHaveBeenCalledTimes(1);
      expectBoundedRequest(mockDelete.mock.calls[0], runUrl, 10_000);
    });

    it("still throws the timeout error when cancelling the run fails or times out", async () => {
      mockGet.mockResolvedValue(processing);
      mockDelete.mockRejectedValue(new ApiError("No response received from server for the run"));

      const result = deepResearch({ params: { query: "research cereal", timeLimit: 5 }, authParams });
      const outcome = expect(result).rejects.toThrow("Deep research polling timed out.");
      await jest.advanceTimersByTimeAsync(30_000);

      await outcome;
      expect(mockDelete).toHaveBeenCalledTimes(1);
    });

    it("still throws the original error when cancelling the run fails too", async () => {
      const error = new ApiError("Request failed with status 500", 500, { error: "boom" });
      mockGet.mockRejectedValueOnce(error);
      mockDelete.mockRejectedValue(new ApiError("Request failed with status 409", 409, { error: "already finished" }));

      await expect(deepResearch({ params: { query: "research cereal" }, authParams })).rejects.toBe(error);
      expect(mockDelete).toHaveBeenCalledTimes(1);
    });
  });
});
