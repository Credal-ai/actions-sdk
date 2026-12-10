import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from "@jest/globals";
import deepResearch from "../../src/actions/providers/firecrawl/deepResearch.js";
import { firecrawlDeepResearchDefinition } from "../../src/actions/autogen/templates.js";
import { firecrawlDeepResearchParamsSchema } from "../../src/actions/autogen/types.js";
import type {
  ActionExecutionOptions,
  ActionUsage,
} from "../../src/actions/execution.js";

const base = "https://api.firecrawl.dev/v2/agent";
const result = {
  report: "A researched report",
  sources: [
    { url: "https://example.com", title: "Example", description: "A source" },
  ],
};
const json = (data: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(data), { status }));
const completed = () =>
  json({ success: true, status: "completed", data: result, creditsUsed: 42 });
const cancelled = () =>
  json({
    success: true,
    status: "failed",
    error: "Job cancelled",
    creditsUsed: 17,
  });
const hang = (_url: unknown, init?: RequestInit): Promise<Response> =>
  new Promise((_resolve, reject) => {
    init?.signal?.addEventListener("abort", () => reject(init.signal?.reason), {
      once: true,
    });
  });

let fetchMock: jest.SpiedFunction<typeof fetch>;
const run = (
  params: Record<string, unknown> = {},
  options?: ActionExecutionOptions,
) =>
  deepResearch({
    params: { query: "Research this", ...params },
    authParams: { apiKey: "test-key" },
    options,
  });

beforeEach(() => {
  jest.useFakeTimers();
  fetchMock = jest.spyOn(globalThis, "fetch");
  // Unplanned requests must never reach Firecrawl.
  fetchMock.mockRejectedValue(new Error("Unexpected HTTP request"));
});
afterEach(() => {
  expect(jest.getTimerCount()).toBe(0);
  jest.restoreAllMocks();
  jest.useRealTimers();
});

describe("Firecrawl Agent deep research", () => {
  it("posts the required schema and fixed budget, polls v2, and preserves the public output", async () => {
    const onUsage = jest.fn<(usage: ActionUsage) => void>();
    fetchMock
      .mockImplementationOnce(() => json({ success: true, id: "job/1" }))
      .mockImplementationOnce(completed);
    await expect(
      run(
        { maxCredits: 9999, maxDepth: 2, maxUrls: 4, schema: {} },
        { onUsage },
      ),
    ).resolves.toEqual({
      finalAnalysis: result.report,
      sources: result.sources,
    });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(base);
    expect(init).toMatchObject({
      method: "POST",
      redirect: "error",
      headers: { Authorization: "Bearer test-key" },
    });
    const body = JSON.parse(init?.body as string);
    expect(Object.keys(body).sort()).toEqual([
      "maxCredits",
      "prompt",
      "schema",
    ]);
    expect(body).toMatchObject({
      prompt: "Research this",
      maxCredits: 500,
      schema: {
        required: ["report", "sources"],
        properties: {
          report: { type: "string" },
          sources: { items: { required: ["url", "title"] } },
        },
      },
    });
    expect(fetchMock.mock.calls[1][0]).toBe(`${base}/job%2F1`);
    expect(onUsage).toHaveBeenCalledTimes(1);
    expect(onUsage).toHaveBeenCalledWith({
      provider: "firecrawl",
      jobId: "job/1",
      status: "completed",
      creditsUsed: 42,
      stopReason: undefined,
    });
  });

  it("advertises query alone while accepting deprecated saved parameters", () => {
    expect(
      Object.keys(firecrawlDeepResearchDefinition.parameters?.properties ?? {}),
    ).toEqual(["query"]);
    expect(firecrawlDeepResearchDefinition).not.toHaveProperty(
      "compatibilityParameters",
    );
    expect(
      firecrawlDeepResearchParamsSchema.parse({
        query: "Q",
        maxDepth: "3",
        maxUrls: 8,
        timeLimit: "999",
      }),
    ).toEqual({ query: "Q", maxDepth: 3, maxUrls: 8, timeLimit: 999 });
  });

  it.each([undefined, 999, 0, -1])(
    "enforces a 180-second deadline with timeLimit=%s and requests cancellation",
    async (timeLimit) => {
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      fetchMock.mockImplementation((_url, init) => {
        if (init?.method === "POST") return json({ success: true, id: "job" });
        if (init?.method === "DELETE") return json({ success: true });
        if (fetchMock.mock.calls.some(([, call]) => call?.method === "DELETE"))
          return cancelled();
        return json({ status: "processing", creditsUsed: 7 });
      });
      const outcome = run({ timeLimit }, { onUsage }).catch((error) => error);
      await jest.advanceTimersByTimeAsync(179_999);
      expect(
        fetchMock.mock.calls.some(([, init]) => init?.method === "DELETE"),
      ).toBe(false);
      await jest.advanceTimersByTimeAsync(1);
      expect(await outcome).toEqual(new Error("Deep research timed out."));
      expect(
        fetchMock.mock.calls.filter(([, init]) => init?.method === "DELETE"),
      ).toHaveLength(1);
      expect(onUsage).toHaveBeenCalledWith({
        provider: "firecrawl",
        jobId: "job",
        status: "failed",
        creditsUsed: 17,
        stopReason: "timed_out",
      });
    },
  );

  it("includes job creation in the deadline and never retries an ambiguous POST", async () => {
    const onUsage = jest.fn<(usage: ActionUsage) => void>();
    fetchMock.mockImplementation(hang);
    const outcome = run({}, { onUsage }).catch((error) => error);
    await jest.advanceTimersByTimeAsync(180_000);
    expect(await outcome).toEqual(new Error("Deep research timed out."));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(onUsage).toHaveBeenCalledWith({
      provider: "firecrawl",
      status: "unknown",
      stopReason: "timed_out",
    });
  });

  it("uses a shorter legacy deadline and aborts an in-flight poll", async () => {
    fetchMock
      .mockImplementationOnce(() => json({ id: "job" }))
      .mockImplementationOnce(hang)
      .mockImplementationOnce(() => json({ success: true }))
      .mockImplementationOnce(cancelled);
    const outcome = run({ timeLimit: "2" }).catch((error) => error);
    await jest.advanceTimersByTimeAsync(2000);
    expect(await outcome).toEqual(new Error("Deep research timed out."));
    expect(fetchMock.mock.calls[1][1]?.signal?.aborted).toBe(true);
    expect(fetchMock.mock.calls[2][1]?.method).toBe("DELETE");
  });

  it.each(["poll", "sleep"])(
    "cancels on external abort during %s and uses a fresh cleanup signal",
    async (phase) => {
      const controller = new AbortController();
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(
          phase === "poll" ? hang : () => json({ status: "processing" }),
        )
        .mockImplementationOnce(() => json({ success: true }))
        .mockImplementationOnce(cancelled);
      const outcome = run({}, { signal: controller.signal, onUsage }).catch(
        (error) => error,
      );
      await jest.advanceTimersByTimeAsync(0);
      controller.abort();
      await jest.advanceTimersByTimeAsync(0);
      expect(await outcome).toEqual(new Error("Deep research aborted."));
      expect(fetchMock.mock.calls[2][1]?.signal).not.toBe(
        fetchMock.mock.calls[1][1]?.signal,
      );
      expect(onUsage).toHaveBeenCalledTimes(1);
      expect(onUsage.mock.calls[0][0]).toMatchObject({
        creditsUsed: 17,
        stopReason: "aborted",
      });
    },
  );

  it("does not create a job for a pre-aborted call", async () => {
    const controller = new AbortController();
    controller.abort(new Error("Already cancelled"));
    await expect(run({}, { signal: controller.signal })).rejects.toThrow(
      "Already cancelled",
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["delete", "status", "processing"])(
    "bounds cleanup to five seconds when %s stalls",
    async (phase) => {
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(hang);
      if (phase === "delete") fetchMock.mockImplementation(hang);
      else {
        fetchMock.mockImplementationOnce(() => json({ success: true }));
        fetchMock.mockImplementation(
          phase === "status"
            ? hang
            : () => json({ status: "processing", creditsUsed: 9 }),
        );
      }
      const outcome = run({}, { onUsage }).catch((error) => error);
      await jest.advanceTimersByTimeAsync(184_999);
      expect(onUsage).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(1);
      expect(await outcome).toEqual(new Error("Deep research timed out."));
      expect(onUsage).toHaveBeenCalledWith({
        provider: "firecrawl",
        jobId: "job",
        status: "unknown",
        stopReason: "timed_out",
      });
    },
  );

  it.each([
    { status: "failed", error: "Research failed" },
    { status: "cancelled" },
    {
      status: "failed",
      stopReason: "credit_limit_reached",
      partial: result,
      partialSchemaValid: true,
    },
    { status: "completed", stopReason: "credit_limit_reached", data: result },
    { success: false, status: "completed", data: result },
  ])(
    "rejects failed or stopped results without partial success: %j",
    async (response) => {
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(() => json({ ...response, creditsUsed: 500 }));
      await expect(run({}, { onUsage })).rejects.toThrow(
        "Deep research failed",
      );
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(onUsage).toHaveBeenCalledTimes(1);
      expect(onUsage.mock.calls[0][0]).toMatchObject({
        status: response.status,
        creditsUsed: 500,
      });
      if (response.stopReason)
        expect(onUsage.mock.calls[0][0].stopReason).toBe(response.stopReason);
    },
  );

  it.each([
    {},
    { report: "", sources: [] },
    { report: " \n ", sources: [] },
    { report: "Report" },
    { report: "Report", sources: [{ url: "https://example.com" }] },
  ])("rejects invalid completed output: %j", async (data) => {
    fetchMock
      .mockImplementationOnce(() => json({ id: "job" }))
      .mockImplementationOnce(() => json({ status: "completed", data }));
    await expect(run()).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it.each([500, 429])(
    "does not retry creation after HTTP %s",
    async (status) => {
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      fetchMock.mockImplementationOnce(() =>
        json({ error: "Failure" }, status),
      );
      await expect(run({}, { onUsage })).rejects.toThrow(`HTTP ${status}`);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(onUsage.mock.calls[0][0]).toEqual({
        provider: "firecrawl",
        status: "unknown",
        stopReason: "request_failed",
      });
    },
  );

  it("reconciles usage when DELETE reports a job already finished, without turning a timeout into success", async () => {
    const onUsage = jest.fn<(usage: ActionUsage) => void>();
    fetchMock
      .mockImplementationOnce(() => json({ id: "job" }))
      .mockImplementationOnce(hang)
      .mockImplementationOnce(() =>
        json({ error: "Agent already finished" }, 409),
      )
      .mockImplementationOnce(completed);
    const outcome = run({ timeLimit: 1 }, { onUsage }).catch((error) => error);
    await jest.advanceTimersByTimeAsync(1000);
    expect(await outcome).toEqual(new Error("Deep research timed out."));
    expect(onUsage.mock.calls[0][0]).toMatchObject({
      status: "completed",
      creditsUsed: 42,
      stopReason: "timed_out",
    });
  });

  it.each([
    { status: "completed", data: result, creditsUsed: 42 },
    { status: "failed", stopReason: "credit_limit_reached", creditsUsed: 0 },
  ])(
    "retains terminal usage received at the deadline: %j",
    async (response) => {
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      const startedAt = Date.now();
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(async () => {
          const res = await json(response);
          // Parsing can finish after the deadline before the timer callback runs.
          jest.spyOn(res, "json").mockImplementation(async () => {
            jest.setSystemTime(startedAt + 180_001);
            return response;
          });
          return res;
        });

      await expect(run({}, { onUsage })).rejects.toThrow(
        "Deep research timed out.",
      );
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(onUsage).toHaveBeenCalledTimes(1);
      expect(onUsage).toHaveBeenCalledWith({
        provider: "firecrawl",
        jobId: "job",
        status: response.status,
        creditsUsed: response.creditsUsed,
        stopReason: response.stopReason ?? "timed_out",
      });
    },
  );

  it("does not report usage if the deadline expires before creation is attempted", async () => {
    const onUsage = jest.fn<(usage: ActionUsage) => void>();
    await expect(run({ timeLimit: 1e-8 }, { onUsage })).rejects.toThrow(
      "Deep research timed out.",
    );
    expect(fetchMock).not.toHaveBeenCalled();
    expect(onUsage).not.toHaveBeenCalled();
  });

  it.each(["deadline", "external abort"])(
    "preserves a poll failure when %s occurs during cleanup",
    async (interruption) => {
      const controller = new AbortController();
      const onUsage = jest.fn<(usage: ActionUsage) => void>();
      const pollError = new Error("Connection reset");
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(
          () =>
            new Promise((_resolve, reject) => {
              setTimeout(() => reject(pollError), 179_500);
            }),
        )
        .mockImplementationOnce(hang);
      const outcome = run({}, { signal: controller.signal, onUsage }).catch(
        (error) => error,
      );
      await jest.advanceTimersByTimeAsync(179_500);
      expect(fetchMock.mock.calls[2][1]?.method).toBe("DELETE");
      if (interruption === "external abort") controller.abort();
      await jest.advanceTimersByTimeAsync(5_000);

      expect(await outcome).toBe(pollError);
      expect(onUsage).toHaveBeenCalledTimes(1);
      expect(onUsage).toHaveBeenCalledWith({
        provider: "firecrawl",
        jobId: "job",
        status: "unknown",
        stopReason: "request_failed",
      });
    },
  );

  it("cancels after a poll transport error and retains the original error", async () => {
    fetchMock
      .mockImplementationOnce(() => json({ id: "job" }))
      .mockRejectedValueOnce(new Error("Connection reset"))
      .mockImplementationOnce(() => json({ success: true }))
      .mockImplementationOnce(cancelled);
    await expect(run()).rejects.toThrow("Connection reset");
    expect(fetchMock.mock.calls[2][1]?.method).toBe("DELETE");
  });

  it.each([false, true])(
    "isolates callback errors, async=%s",
    async (asyncCallback) => {
      fetchMock
        .mockImplementationOnce(() => json({ id: "job" }))
        .mockImplementationOnce(completed);
      const onUsage = asyncCallback
        ? async () => {
            throw new Error("Telemetry failed");
          }
        : () => {
            throw new Error("Telemetry failed");
          };
      await expect(run({}, { onUsage })).resolves.toEqual({
        finalAnalysis: result.report,
        sources: result.sources,
      });
    },
  );
});
