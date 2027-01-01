import type { InjectionKey, Ref } from 'vue';

export type GenerationType =
  | 'normal'
  | 'regenerate'
  | 'swipe'
  | 'continue'
  | 'quiet'
  | 'impersonate'
  | 'unknown';

export type RecallPathMode = 'auto' | 'manual';
export type PushQueryMode = 'combined' | 'tail' | 'user';
export type CredentialStorageMode = 'extension-store' | 'session';
export type ModelServiceKind = 'embedding' | 'rerank';

export interface GenerationFrame {
  id: string;
  stableChatId: string;
  type: GenerationType;
  dryRun: boolean;
  agentResume: boolean;
  eligible: boolean;
  signal: AbortSignal;
  startedAt: number;
  originalLastIndex: number | null;
  originalLastRunId: string | null;
  originalLastStateId: string | null;
  latestUserMessage: string;
  /** Monotonic performance.now() prewarm deadline captured at generation entry */
  prewarmDeadline?: number;
  /** True when prewarm ran in GENERATE_AFTER_DATA fallback without generate_interceptor */
  latePrewarm?: boolean;
}

export interface RecallBase {
  kind: 'committed';
  stableChatId: string;
  runId: string;
  stateId: string;
  messageIndex: number;
  swipeIndex: number;
}

export interface RunningSource {
  kind: 'running';
  stableChatId: string;
  runId: string;
  invocationId: string;
}

export type RecallSource = RecallBase | RunningSource;

export interface RecallExecution {
  id: string;
  source: RecallSource;
  signal: AbortSignal;
  /** Monotonic deadline in performance.now() milliseconds */
  deadline: number;
  configRevision: number;
  cacheEpoch: number;
}

export interface SummaryEntry {
  /** Physical 1-based line number in summaries.md */
  lineNo: number;
  /** Logical 1-based non-empty entry ordinal */
  ordinal: number;
  /** Sub-chunk index when an unusually long line (>200 chars) is split for embedding */
  chunkIndex: number;
  text: string;
  /** Normalized full line text for display */
  lineText: string;
  /** Deterministic SHA-256 hex of normalized embedding text */
  hash: string;
  /** UTF-8 byte length of normalized embedding text */
  byteLength: number;
  /** Inclusive code-unit start offset of this sub-chunk inside lineText */
  charStart?: number;
  /** Exclusive code-unit end offset of this sub-chunk inside lineText */
  charEnd?: number;
}

export interface SummaryDocument {
  source: RecallSource;
  path: string;
  pathSource: 'auto-memory' | 'auto-root' | 'auto-manifest' | 'manual' | 'tool-arg';
  sha256: string;
  entries: readonly SummaryEntry[];
  /** Non-empty logical lines in chronological order (1 entry per logical line) */
  logicalLines: readonly { lineNo: number; ordinal: number; text: string }[];
  /** True when running event replay hit pagination/budget limits or page read errors */
  incomplete?: boolean;
  /** Machine-readable reason when incomplete is true (e.g. 'events-truncated') */
  incompleteReason?: string;
}

export interface FrozenRecallExtra {
  schemaVersion: 1;
  generationId: string;
  stableChatId: string;
  sourceRunId: string;
  sourceStateId: string;
  sourcePath: string;
  sourceFileSha256: string;
  /** Chronological tail of logical non-empty summary lines (bounded up to 500 lines) */
  tailLines: readonly string[];
  totalLines: number;
  defaultFrom: number;
  defaultTo: number;
  pushText: string;
  pushTraceId?: string;
  windowEnabled: boolean;
  pushEnabled: boolean;
}

export interface EmbeddingConfig {
  endpoint: string;
  model: string;
  dimensions: number | null;
  batchSize: number;
  useProxy: boolean;
  /** Optional query-only task instruction prefix (never applied to document vectors) */
  queryInstruction?: string;
}

export interface RerankConfig {
  enabled: boolean;
  endpoint: string;
  model: string;
  useProxy: boolean;
  threshold: number | null;
  concurrency: 2 | 3;
}

export interface RecallSettings {
  schemaVersion: 1;
  enabled: boolean;
  pathMode: RecallPathMode;
  manualPath: string;
  credentialStorage: CredentialStorageMode;

  window: {
    enabled: boolean;
    from: number;
    to: number;
  };

  push: {
    enabled: boolean;
    queryMode: PushQueryMode;
    userMaxChars: number;
    tailLines: number;
    excludeRecentLines: number;
    timeoutMs: number;
    topK: number;
    contextLines: number;
    maxChars: number;
  };

  pull: {
    enabled: boolean;
    topK: number;
    excludeRecentLines: number;
    contextLines: number;
    maxTotalHits: number;
    maxTotalChars: number;
    allowCustomFilePath: boolean;
  };

  embedding: EmbeddingConfig;
  rerank: RerankConfig;
}

export interface CredentialStatus {
  configured: boolean;
  storage: 'extension-store' | 'session' | 'none';
  maskedPreview?: string;
  /** Present when credential storage could not be read or last mutation failed */
  error?: string | null;
}

export interface RecallRequest {
  mode: 'push' | 'pull' | 'sandbox';
  queries: readonly string[];
  topK: number;
  excludeRecentLines: number;
  contextLines: number;
  maxTotalHits: number;
  maxTotalChars: number;
  filePath?: string;
  /** Optional override for sandbox testing (e.g. disable reranker or tweak threshold without saving settings) */
  rerankOverride?: {
    enabled?: boolean;
    threshold?: number | null;
  };
}

export interface QueryScore {
  queryIndex: number;
  cosine?: number;
  vectorRank?: number;
  bm25?: number;
  bm25Rank?: number;
  rrf: number;
  rerank?: number;
  rerankFallback?: boolean;
  finalRank: number;
}

export interface RecallHit {
  lineNo: number;
  ordinal: number;
  text: string;
  matchedQueries: number[];
  scores: QueryScore[];
  contextBefore: string[];
  contextAfter: string[];
}

export interface RecallTimings {
  readMs: number;
  embeddingMs: number;
  bm25Ms: number;
  rerankMs: number;
  totalMs: number;
}

export type RecallTraceKind = 'window' | 'push' | 'pull' | 'sandbox';
export type RecallTraceStatus =
  | 'ok'
  | 'empty'
  | 'partial'
  | 'timeout'
  | 'cancelled'
  | 'skipped'
  | 'error';

export interface RecallTrace {
  id: string;
  at: number;
  kind: RecallTraceKind;
  status: RecallTraceStatus;
  stableChatId: string;
  generationId?: string;
  generationType?: GenerationType;
  runId?: string;
  sourceRunId?: string;
  stateId?: string;
  messageIndex?: number;
  filePath?: string;
  windowRange?: { from: number; to: number; totalLines: number; returnedLines: number };
  macroExpanded?: boolean;
  queries: string[];
  timings: RecallTimings;
  cacheHits: number;
  embeddedCount: number;
  hits: RecallHit[];
  renderedPreview?: string;
  reasons: string[];
}

export interface RecallAppliedParams {
  topK: number;
  excludeRecentLines: number;
  contextLines: number;
  maxTotalHits: number;
  maxTotalChars: number;
  rerankEnabled: boolean;
  rerankThreshold: number | null;
  filePath?: string;
}

export interface RecallResult {
  hits: RecallHit[];
  partial: boolean;
  reasons: string[];
  traceId: string;
  trace: RecallTrace;
  renderedText: string;
  appliedParams?: RecallAppliedParams;
}

export interface RebuildProgress {
  phase: 'idle' | 'scanning' | 'embedding' | 'saving' | 'done' | 'cancelled' | 'error';
  totalUnique: number;
  completedUnique: number;
  cachedUnique: number;
  newlyEmbedded: number;
  currentBatch: number;
  totalBatches: number;
  message?: string;
}

export interface IndexStats {
  stableChatId: string;
  resolvedPath: string | null;
  pathSource: SummaryDocument['pathSource'] | null;
  baseMessageIndex: number | null;
  baseStateId: string | null;
  modelFingerprint: string;
  actualDimensions: number | null;
  totalLogicalLines: number;
  uniqueEntries: number;
  indexedUnique: number;
  pendingUnique: number;
  otherBranchEntries: number;
  oldModelEntries: number;
  oldModelBuckets: number;
  estimatedBytes: number;
}

export interface ModelTestResult {
  ok: boolean;
  service: ModelServiceKind;
  latencyMs: number;
  resolvedUrl: string;
  dimensions?: number;
  sampleScores?: number[];
  errorMessage?: string;
  /** Sanitized error category/code (e.g. http-401, http-404, http-429, network-error, timeout) */
  errorCode?: string;
  /** True when embedding test exercised a non-empty queryInstruction prefix */
  testedWithInstruction?: boolean;
}

export interface RecallStorePort {
  tryGetJson: (options: { table: string; key: string }) => Promise<{ found: boolean; value?: unknown }>;
  setJson: (options: { table: string; key: string; value: unknown }) => Promise<void>;
  deleteJson: (options: { table: string; key: string }) => Promise<void>;
  listKeys: (options: { table: string }) => Promise<string[]>;
  getBlob: (options: { table: string; key: string }) => Promise<Blob | null>;
  setBlob: (options: { table: string; key: string; data: Uint8Array | Blob }) => Promise<void>;
  deleteBlob: (options: { table: string; key: string }) => Promise<void>;
  listBlobKeys: (options: { table: string }) => Promise<string[]>;
  listTables: () => Promise<string[]>;
  deleteTable: (options: { table: string }) => Promise<void>;
}

export interface ModelRequest {
  endpoint: string;
  useProxy: boolean;
  body: Record<string, unknown>;
  /** Optional explicit key override only for unsaved connection test */
  ephemeralApiKey?: string;
}

export interface RecallHostPort {
  resolveBase: (frame: GenerationFrame) => Promise<RecallBase | null>;
  resolveCurrentChatBase: () => Promise<RecallBase | null>;
  loadDocument: (execution: RecallExecution, filePath?: string) => Promise<SummaryDocument | null>;
  getStore: () => RecallStorePort | null;
  requestModel: (
    service: ModelServiceKind,
    request: ModelRequest,
    signal: AbortSignal,
  ) => Promise<unknown>;
  hasCredential: (service: ModelServiceKind) => Promise<boolean>;
}

export interface RecallRuntime {
  getSettings: () => RecallSettings;
  updateSettings: (next: RecallSettings) => void;
  getConfigRevision: () => number;
  prewarm: (frame: GenerationFrame) => Promise<FrozenRecallExtra | null>;
  search: (request: RecallRequest, execution: RecallExecution) => Promise<RecallResult>;
  rebuild: (
    source: RecallBase,
    signal: AbortSignal,
    onProgress: (progress: RebuildProgress) => void,
    options?: { force?: boolean },
  ) => Promise<IndexStats>;
  clearCache: (scope: 'old-models' | 'current-chat' | 'all', stableChatId?: string) => Promise<void>;
  inspectIndex: (source: RecallBase | null) => Promise<IndexStats>;
  testModel: (
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
      batchSize?: number;
      queryInstruction?: string;
      useProxy?: boolean;
      ephemeralApiKey?: string;
    },
    signal?: AbortSignal,
  ) => Promise<ModelTestResult>;
  getTraces: (stableChatId?: string) => readonly RecallTrace[];
  subscribeTraces: (listener: () => void) => () => void;
  recordWindowExpansion: (
    frozen: FrozenRecallExtra,
    range: { from: number; to: number; returnedLines: number },
  ) => void;
  clearTraces: (stableChatId?: string) => void;
  dispose: () => void;
}

export interface RecallUiPort {
  settings: RecallSettings;
  embeddingCredential: Ref<CredentialStatus>;
  rerankCredential: Ref<CredentialStatus>;
  credentialBusy: Ref<boolean>;
  credentialError: Ref<string | null>;
  settingsSaveError: Ref<string | null>;
  currentChatId: Ref<string | null>;
  traceScope: Ref<'current-chat' | 'all'>;
  indexStats: Ref<IndexStats | null>;
  indexStatsLoading: Ref<boolean>;
  rebuildProgress: Ref<RebuildProgress>;
  traces: Ref<readonly RecallTrace[]>;
  sandboxRunning: Ref<boolean>;
  sandboxResult: Ref<RecallResult | null>;
  sandboxError: Ref<string | null>;
  toolRegistered: Ref<boolean>;
  macroEngineMode: Ref<'new' | 'legacy' | 'unknown'>;

  updateSettings: (patch: Partial<RecallSettings>) => Promise<void>;
  retrySaveSettings: () => Promise<void>;
  saveCredential: (service: ModelServiceKind, apiKey: string) => Promise<void>;
  clearCredential: (service: ModelServiceKind) => Promise<void>;
  testModel: (
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
      batchSize?: number;
      queryInstruction?: string;
      useProxy?: boolean;
      ephemeralApiKey?: string;
    },
  ) => Promise<ModelTestResult>;
  refreshIndexStats: () => Promise<void>;
  startRebuild: (options?: { force?: boolean }) => Promise<void>;
  cancelRebuild: () => void;
  clearVectorCache: (scope: 'old-models' | 'current-chat' | 'all') => Promise<void>;
  runSandboxSearch: (input: {
    queries: string[];
    topK: number;
    excludeRecentLines: number;
    contextLines: number;
    maxTotalHits?: number;
    rerankEnabled?: boolean;
    rerankThreshold?: number | null;
    filePath?: string;
  }) => Promise<RecallResult | null>;
  cancelSandboxSearch: () => void;
  setTraceScope: (scope: 'current-chat' | 'all') => void;
  clearTraces: (scope?: 'current-chat' | 'all') => void;
  openConsole: () => Promise<void>;
}

export interface KnownEmbeddingModelProfile {
  /** Lowercase substring or exact model identifier match */
  match: string;
  label: string;
  allowedDimensions: readonly number[];
  maxBatchSize: number;
}

export const KNOWN_EMBEDDING_MODEL_PROFILES: readonly KnownEmbeddingModelProfile[] = [
  {
    match: 'qwen3.7-text-embedding-flash',
    label: 'qwen3.7-text-embedding-flash',
    allowedDimensions: [256, 512, 768, 1024],
    maxBatchSize: 20,
  },
  {
    match: 'text-embedding-v4',
    label: 'text-embedding-v4',
    allowedDimensions: [64, 128, 256, 512, 768, 1024, 1536, 2048],
    maxBatchSize: 10,
  },
  {
    match: 'text-embedding-v3',
    label: 'text-embedding-v3',
    allowedDimensions: [64, 128, 256, 512, 768, 1024],
    maxBatchSize: 10,
  },
] as const;

export const RECALL_LIMITS = {
  windowFrom: { min: 1, max: 500 },
  windowTo: { min: 1, max: 500 },
  pushUserMaxChars: { min: 50, max: 4000 },
  pushTailLines: { min: 1, max: 50 },
  pushTimeoutMs: { min: 500, max: 60000 },
  pushMaxChars: { min: 100, max: 20000 },
  pushTopK: { min: 1, max: 20 },
  pullTopK: { min: 1, max: 10 },
  sandboxTopK: { min: 1, max: 20 },
  excludeRecentLines: { min: 0, max: 500 },
  contextLines: { min: 0, max: 3 },
  maxTotalHits: { min: 1, max: 50 },
  pullMaxTotalChars: { min: 200, max: 40000 },
  embeddingDimensions: { min: 1, max: 65536 },
  embeddingBatchSize: { min: 1, max: 128 },
  queryInstructionMaxCodePoints: 500,
  queryTotalMaxCodePoints: 2400,
  rerankThreshold: { min: 0, max: 1 },
} as const;

export const RECALL_UI_KEY: InjectionKey<RecallUiPort> = Symbol('tt-persist-reader-recall-ui');
