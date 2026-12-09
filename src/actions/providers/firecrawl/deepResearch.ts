import { z } from "zod";
import type { firecrawlDeepResearchFunction } from "../../autogen/types.js";
import { firecrawlDeepResearchOutputSchema, firecrawlDeepResearchParamsSchema } from "../../autogen/types.js";
import type { ActionUsage } from "../../execution.js";

const AGENT_URL = "https://api.firecrawl.dev/v2/agent";
const MAX_RESEARCH_MS = 180_000;
const CLEANUP_MS = 5_000;
const MAX_CREDITS = 500;

const reportSchema = {
  type: "object",
  required: ["report", "sources"],
  properties: {
    report: {
      type: "string",
      minLength: 1,
      description: "A detailed markdown research report answering the question.",
    },
    sources: {
      type: "array",
      description: "Sources used in the report.",
      items: {
        type: "object",
        required: ["url", "title"],
        properties: {
          url: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
        },
      },
    },
  },
};

const responseSchema = z.object({
  success: z.boolean().optional(),
  id: z.string().min(1).optional(),
  status: z.string().optional(),
  data: z.unknown().optional(),
  error: z.string().optional(),
  creditsUsed: z.number().finite().nonnegative().optional(),
  stopReason: z.string().optional(),
});

type AgentResponse = z.infer<typeof responseSchema>;

// Native fetch makes one attempt. Retrying an ambiguous POST could create a second paid job.
async function request(url: string, apiKey: string, signal: AbortSignal, method = "GET", body?: unknown) {
  signal.throwIfAborted();
  const response = await fetch(url, {
    method,
    signal,
    redirect: "error",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  if (!response.ok) {
    // Release the response body without allowing its contents into errors or logs.
    void response.body?.cancel().catch(() => {});
    throw new Error(`Firecrawl Agent ${method} failed (HTTP ${response.status}).`);
  }
  const data = responseSchema.parse(await response.json());
  return data;
}

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason);
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    signal.addEventListener("abort", onAbort, { once: true });
  });
}

function isTerminal(data: AgentResponse): boolean {
  return ["completed", "failed", "cancelled"].includes(data.status ?? "");
}

function recordTerminalUsage(usage: ActionUsage, data: AgentResponse) {
  usage.status = data.status ?? "unknown";
  usage.creditsUsed = data.creditsUsed;
  usage.stopReason = data.stopReason ?? usage.stopReason;
}

async function cancelAndReconcile(url: string, apiKey: string, usage: ActionUsage) {
  // Cleanup uses its own signal because the research signal may already be aborted.
  const controller = new AbortController();
  const deadline = Date.now() + CLEANUP_MS;
  const timer = setTimeout(() => controller.abort(new Error("Firecrawl cleanup timed out.")), CLEANUP_MS);
  try {
    try {
      await request(url, apiKey, controller.signal, "DELETE");
    } catch {
      // A job may have finished just before cancellation. Still try to read its final usage.
    }
    while (!controller.signal.aborted && Date.now() < deadline) {
      const data = await request(url, apiKey, controller.signal);
      if (isTerminal(data)) {
        recordTerminalUsage(usage, data);
        return;
      }
      await sleep(Math.min(250, Math.max(1, deadline - Date.now())), controller.signal);
    }
  } catch {
    // Cancellation is best effort. Unknown usage must not be reported as zero or as final spend.
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}

const deepResearch: firecrawlDeepResearchFunction = async ({ params, authParams, options }) => {
  const { query, timeLimit } = firecrawlDeepResearchParamsSchema.parse(params);
  const { apiKey } = authParams;
  if (!apiKey) throw new Error("Missing Firecrawl API key");
  options?.signal?.throwIfAborted();

  const timeoutMs =
    typeof timeLimit === "number" && Number.isFinite(timeLimit) && timeLimit > 0
      ? Math.min(timeLimit * 1000, MAX_RESEARCH_MS)
      : MAX_RESEARCH_MS;
  const deadline = Date.now() + timeoutMs;
  const controller = new AbortController();
  const usage: ActionUsage = { provider: "firecrawl", status: "unknown" };
  let creationAttempted = false;
  let terminal = false;
  let stopReason: string | undefined;
  const abort = () => {
    stopReason = "aborted";
    controller.abort(new Error("Deep research aborted."));
  };
  const timeout = () => {
    stopReason = "timed_out";
    controller.abort(new Error("Deep research timed out."));
  };
  const checkDeadline = () => {
    if (!controller.signal.aborted && Date.now() >= deadline) timeout();
    controller.signal.throwIfAborted();
  };
  options?.signal?.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(timeout, timeoutMs);

  try {
    checkDeadline();
    creationAttempted = true;
    const start = await request(AGENT_URL, apiKey, controller.signal, "POST", {
      prompt: query,
      schema: reportSchema,
      maxCredits: MAX_CREDITS,
    });
    // Capture the ID before checking the deadline so a late acknowledgement can be cancelled.
    usage.jobId = start.id;
    checkDeadline();
    if (start.success === false || !start.id) {
      throw new Error("Failed to start Firecrawl Agent research (no successful job acknowledgement).");
    }

    const url = `${AGENT_URL}/${encodeURIComponent(start.id)}`;
    let intervalMs = 1000;
    while (true) {
      checkDeadline();
      const data = await request(url, apiKey, controller.signal);
      // Keep final usage even when the response finishes at the deadline.
      if (isTerminal(data)) {
        terminal = true;
        recordTerminalUsage(usage, data);
      }
      checkDeadline();
      if (data.success === false || data.stopReason || data.status === "failed" || data.status === "cancelled") {
        throw new Error(`Deep research failed. ${data.stopReason ?? data.error ?? data.status ?? "Unknown failure"}`);
      }
      if (data.status === "completed") {
        const result = z
          .object({ report: z.string().trim().min(1), sources: firecrawlDeepResearchOutputSchema.shape.sources })
          .parse(data.data);
        return firecrawlDeepResearchOutputSchema.parse({ finalAnalysis: result.report, sources: result.sources });
      }
      if (data.status !== "processing" && data.status !== "queued" && data.status !== "running") {
        throw new Error("Firecrawl Agent returned an invalid research status.");
      }
      await sleep(Math.min(intervalMs, Math.max(1, deadline - Date.now())), controller.signal);
      intervalMs = Math.min(Math.floor(intervalMs * 1.5), 5000);
    }
  } catch (error) {
    const failure = controller.signal.aborted ? controller.signal.reason : error;
    // Cleanup has its own deadline and must not change the original failure.
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", abort);
    usage.stopReason ??= stopReason ?? "request_failed";
    if (usage.jobId && !terminal) {
      await cancelAndReconcile(`${AGENT_URL}/${encodeURIComponent(usage.jobId)}`, apiKey, usage);
    }
    throw failure;
  } finally {
    clearTimeout(timer);
    options?.signal?.removeEventListener("abort", abort);
    controller.abort();
    if (creationAttempted) {
      try {
        // Do not await telemetry. Also consume rejected promises from async callback implementations.
        void Promise.resolve(options?.onUsage?.({ ...usage })).catch(() => {});
      } catch {
        // Telemetry must not change the action's result.
      }
    }
  }
};

export default deepResearch;
