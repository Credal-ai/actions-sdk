import type {
  AuthParamsType,
  firecrawlDeepResearchFunction,
  firecrawlDeepResearchParamsType,
  firecrawlDeepResearchOutputType,
} from "../../autogen/types.js";
import { axiosClient } from "../../util/axiosClient.js";
import { firecrawlDeepResearchOutputSchema, firecrawlDeepResearchParamsSchema } from "../../autogen/types.js";

// Firecrawl shuts down /v1/deep-research on 2026-12-10, so deep research runs on the agent API.
// https://docs.firecrawl.dev/migrating-from-deep-research
const agentUrl = "https://api.firecrawl.dev/v2/agent";

// Asks the agent for the report and sources that deep research returned
const researchSchema = {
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
};

// Every request gets a timeout, otherwise one stalled connection would hold the action past its time limit.
// Cancelling is cleanup after the action has already given up, so it gets less time than the other calls.
const requestTimeoutMs = 30_000;
const cancelTimeoutMs = 10_000;

type FirecrawlStartResponse = {
  id: string; // researchJobId
};

type FirecrawlPollResponse = {
  status: "processing" | "completed" | "failed";
  data?: {
    report?: string;
    sources?: Array<{ title: string; url: string }>;
  };
  error?: string;
};

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

// Axios's socket timeout can be kept alive by a slowly streaming response. Abort bounds the whole request as well.
async function withRequestTimeout<T>(timeoutMs: number, request: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await request(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

const deepResearch: firecrawlDeepResearchFunction = async ({
  params,
  authParams,
}: {
  params: firecrawlDeepResearchParamsType;
  authParams: AuthParamsType;
}): Promise<firecrawlDeepResearchOutputType> => {
  const { query, timeLimit, maxCredits } = firecrawlDeepResearchParamsSchema.parse(params);
  const { apiKey } = authParams;
  if (!apiKey) throw new Error("Missing Firecrawl API key");

  const headers = { Authorization: `Bearer ${apiKey}` };

  // 1) Kick off job
  const start = await withRequestTimeout(requestTimeoutMs, signal =>
    axiosClient.post<FirecrawlStartResponse>(
      agentUrl,
      { prompt: query, schema: researchSchema, maxCredits },
      { headers, timeout: requestTimeoutMs, signal },
    ),
  );

  if (!start.data?.id) {
    throw new Error(`Failed to start deep research (no job id). HTTP ${start.status}`);
  }

  const researchJobId = start.data.id;

  // 2) Poll until the run finishes (with timeout + backoff)
  const pollUrl = `${agentUrl}/${researchJobId}`;
  let intervalMs = 1000; // start at 1s
  const maxIntervalMs = 5000; // cap at 5s
  const maxWaitMs = (typeof timeLimit === "number" && timeLimit > 0 ? timeLimit : 60) * 1000 + 15_000; // timeLimit + 15s buffer
  const deadline = Date.now() + maxWaitMs;
  let lastStatus: string | undefined = "processing";
  const timeoutError = () =>
    new Error(lastStatus ? "Deep research polling timed out." : "Deep research polling timed out (no status).");

  // Resolves with the run once Firecrawl reports it completed or failed, and throws otherwise
  const waitForRun = async (): Promise<FirecrawlPollResponse> => {
    while (true) {
      const remainingMs = deadline - Date.now();
      if (remainingMs <= 0) throw timeoutError();

      const timeout = Math.min(requestTimeoutMs, remainingMs);
      const res = await withRequestTimeout(timeout, signal =>
        axiosClient.get<FirecrawlPollResponse>(pollUrl, { headers, timeout, signal }),
      ).catch(error => {
        if (Date.now() >= deadline) throw timeoutError();
        throw error;
      });

      if (Date.now() >= deadline) throw timeoutError();
      const data = res.data;
      lastStatus = data?.status;
      if (data?.status === "completed" || data?.status === "failed") return data;

      // processing, or a transient bad payload without a status
      await sleep(Math.min(intervalMs, deadline - Date.now()));
      intervalMs = Math.min(Math.floor(intervalMs * 1.5), maxIntervalMs);
    }
  };

  let run: FirecrawlPollResponse;
  try {
    run = await waitForRun();
  } catch (error) {
    // The agent has no time limit of its own, so a run we stop waiting for, whether the time limit ran out or a status
    // request failed, is cancelled instead of left spending credits. Cancelling is best effort and bounded, so the
    // error that ended the wait is still the one the caller sees.
    await withRequestTimeout(cancelTimeoutMs, signal =>
      axiosClient.delete(pollUrl, { headers, timeout: cancelTimeoutMs, signal }),
    ).catch(() => undefined);
    throw error;
  }

  if (run.status === "failed") {
    throw new Error(`Deep research failed. ${run.error ? `Reason: ${run.error}` : ""}`.trim());
  }

  // Validate + return
  const report = run.data?.report;
  if (!report) throw new Error("Deep research completed without a report.");
  return firecrawlDeepResearchOutputSchema.parse({ finalAnalysis: report, sources: run.data?.sources ?? [] });
};

export default deepResearch;
