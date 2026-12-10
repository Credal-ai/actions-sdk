/** Final observed outcome of a Firecrawl job. Missing credits are unknown, not zero. */
export interface ActionUsage {
  provider: "firecrawl";
  jobId?: string;
  status: string;
  creditsUsed?: number;
  stopReason?: string;
}

export interface ActionExecutionOptions {
  signal?: AbortSignal;
  /** Called once per attempted research job. Errors do not affect the action. */
  onUsage?: (usage: ActionUsage) => void;
}

export interface ActionFunctionInput<P, A> {
  params: P;
  authParams: A;
  options?: ActionExecutionOptions;
}
