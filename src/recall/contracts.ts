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
}

export interface SummaryDocument {
  source: RecallSource;
  path: string;
  pathSource: 'auto-memory' | 'auto-root' | 'auto-manifest' | 'manual' | 'tool-arg';
  sha256: string;
  entries: readonly SummaryEntry[];
  /** Non-empty logical lines in chronological order (1 entry per logical line) */
  logicalLines: readonly { lineNo: number; ordinal: number; text: string }[];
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

export interface RecallResult {
  hits: RecallHit[];
  partial: boolean;
  reasons: string[];
  traceId: string;
  trace: RecallTrace;
  renderedText: string;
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
  ) => Promise<IndexStats>;
  clearCache: (scope: 'old-models' | 'current-chat' | 'all', stableChatId?: string) => Promise<void>;
  inspectIndex: (source: RecallBase | null) => Promise<IndexStats>;
  testModel: (
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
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
  saveCredential: (service: ModelServiceKind, apiKey: string) => Promise<void>;
  clearCredential: (service: ModelServiceKind) => Promise<void>;
  testModel: (
    service: ModelServiceKind,
    override?: {
      endpoint?: string;
      model?: string;
      dimensions?: number | null;
      useProxy?: boolean;
      ephemeralApiKey?: string;
    },
  ) => Promise<ModelTestResult>;
  refreshIndexStats: () => Promise<void>;
  startRebuild: () => Promise<void>;
  cancelRebuild: () => void;
  clearVectorCache: (scope: 'old-models' | 'current-chat' | 'all') => Promise<void>;
  runSandboxSearch: (input: {
    queries: string[];
    topK: number;
    excludeRecentLines: number;
    contextLines: number;
    rerankEnabled?: boolean;
    rerankThreshold?: number | null;
    filePath?: string;
  }) => Promise<RecallResult | null>;
  cancelSandboxSearch: () => void;
  clearTraces: () => void;
  openConsole: () => Promise<void>;
}

export const RECALL_UI_KEY: InjectionKey<RecallUiPort> = Symbol('tt-persist-reader-recall-ui');
