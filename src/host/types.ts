export type HostUnsubscribe = () => void | Promise<void>;

export type CharacterChatRef = {
  kind: 'character';
  characterId: string;
  fileName: string;
};

export type GroupChatRef = {
  kind: 'group';
  chatId: string;
};

export type ChatRef = CharacterChatRef | GroupChatRef;

export interface AgentMessageExtra {
  runId: string;
  persistStateId?: string | null;
  persistBaseStateId?: string | null;
  persistStateStatus?: string;
  persistChangeCount?: number;
}

export interface RawSwipeInfo {
  extra?: {
    tauritavern?: {
      agent?: AgentMessageExtra;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  };
  send_date?: string | number;
  gen_started?: string | number;
  gen_finished?: string | number;
  [key: string]: unknown;
}

export interface RawChatMessage {
  name?: string;
  is_user?: boolean;
  is_system?: boolean;
  mes?: string;
  send_date?: string | number;
  swipe_id?: number;
  swipes?: Array<string | null>;
  swipe_info?: RawSwipeInfo[] | Record<string, RawSwipeInfo | null | undefined>;
  extra?: {
    tauritavern?: {
      agent?: AgentMessageExtra;
      [key: string]: unknown;
    };
    tt_swipe_cold?: boolean;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface ChatHistoryPage {
  startIndex: number;
  totalCount?: number;
  messages: RawChatMessage[];
  cursor?: unknown;
  hasMoreBefore: boolean;
}

export interface ChatHandle {
  stableId: () => Promise<string>;
  history: {
    tail: (options: { limit: number }) => Promise<ChatHistoryPage>;
    before: (page: ChatHistoryPage, options: { limit: number }) => Promise<ChatHistoryPage>;
  };
}

export type AgentRunStatus =
  | 'created'
  | 'initializing_workspace'
  | 'assembling_context'
  | 'calling_model'
  | 'compacting_context'
  | 'dispatching_tool'
  | 'applying_workspace_patch'
  | 'awaiting_host_commit'
  | 'finishing'
  | 'completed'
  | 'partial_success'
  | 'cancelling'
  | 'cancelled'
  | 'failed';

export const ACTIVE_AGENT_RUN_STATUSES: AgentRunStatus[] = [
  'created',
  'initializing_workspace',
  'assembling_context',
  'calling_model',
  'compacting_context',
  'dispatching_tool',
  'applying_workspace_patch',
  'awaiting_host_commit',
  'finishing',
  'cancelling',
];

export interface AgentRunSummary {
  runId: string;
  status: AgentRunStatus;
  createdAt: string;
  updatedAt?: string;
  terminalAt?: string;
  committedMessage?: {
    commitId: string;
    messageId: string;
    messageIndex?: number;
    committedAt: string;
  };
}

export interface AgentRunEvent {
  seq: number;
  id?: string;
  runId?: string;
  timestamp?: string;
  level?: string;
  type: string;
  payload?: Record<string, unknown>;
}

export interface RunEventPageRequest {
  runId: string;
  beforeSeq?: number;
  afterSeq?: number;
  limit?: number;
}

export interface RunEventPage {
  events: AgentRunEvent[];
  minSeq: number | null;
  maxSeq: number | null;
}

export interface ReadWorkspaceFileResult {
  path: string;
  text: string;
  chars: number;
  words: number;
  sha256: string;
}

export interface LayoutFrame {
  left: number;
  top: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

export interface LayoutSnapshot {
  version: number;
  timestampMs: number;
  viewport: LayoutFrame;
  safeFrame?: LayoutFrame;
}

export interface ExtensionStoreApi {
  getJson: (options: { namespace: string; key: string; table?: string }) => Promise<unknown>;
  tryGetJson: (options: { namespace: string; key: string; table?: string }) => Promise<{ found: boolean; value?: unknown }>;
  setJson: (options: { namespace: string; key: string; value: unknown; table?: string }) => Promise<void>;
  deleteJson?: (options: { namespace: string; key: string; table?: string }) => Promise<void>;
}

export interface TauriTavernApi {
  chat?: {
    current?: {
      ref?: () => ChatRef | null;
      handle?: () => ChatHandle | null;
    };
    open?: (ref: ChatRef) => ChatHandle;
  };
  agent?: {
    readWorkspaceFile: (options: { runId: string; path: string }) => Promise<ReadWorkspaceFileResult>;
    readEvents: (options: {
      runId: string;
      afterSeq?: number;
      beforeSeq?: number;
      limit?: number;
      invocationId?: string;
      includeTimelineProjection?: boolean;
    }) => Promise<{ events: AgentRunEvent[]; timelineProjection?: unknown }>;
    listRuns: (options: {
      chatRef?: ChatRef;
      stableChatId?: string;
      statuses?: AgentRunStatus[];
      before?: { createdAt: string; runId: string };
      limit?: number;
    }) => Promise<{ runs: AgentRunSummary[]; nextCursor?: { createdAt: string; runId: string } }>;
    subscribe?: (
      runId: string,
      handler: (event: AgentRunEvent) => void,
      options?: { afterSeq?: number; limit?: number; intervalMs?: number; onError?: (err: unknown) => void },
    ) => HostUnsubscribe;
  };
  layout?: {
    snapshot: () => LayoutSnapshot;
    subscribe: (handler: (snapshot: LayoutSnapshot) => void) => Promise<HostUnsubscribe>;
  };
  extension?: {
    store?: ExtensionStoreApi;
  };
}

export interface SillyTavernEventSource {
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  off?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, listener: (...args: unknown[]) => void) => void;
}

export interface SillyTavernContext {
  chat?: RawChatMessage[];
  name2?: string;
  groupId?: string | null;
  characterId?: number | string | null;
  chatId?: string | null;
  eventSource?: SillyTavernEventSource;
  eventTypes?: Record<string, string>;
  messageFormatting?: (
    mes: string,
    chName: string,
    isSystem: boolean,
    isUser: boolean,
    isMedia?: boolean,
  ) => string;
}

declare global {
  interface Window {
    __TAURITAVERN__?: {
      ready?: Promise<void> | null;
      api?: TauriTavernApi;
    };
    __TAURITAVERN_MAIN_READY__?: Promise<void>;
    SillyTavern?: {
      getContext?: () => SillyTavernContext | null;
    };
    DOMPurify?: {
      sanitize: (dirty: string, cfg?: Record<string, unknown>) => string;
    };
    hljs?: {
      getLanguage?: (lang: string) => unknown;
      highlight?: (code: string, options: { language: string; ignoreIllegals?: boolean }) => { value: string };
    };
  }
}

export interface HostEventCallbacks {
  onChatChanged?: () => void;
  onGenerationStarted?: () => void;
  onGenerationEnded?: () => void;
  onMessageUpdated?: () => void;
}

export interface HostClient {
  isAvailable: () => boolean;
  getCurrentChatKey: () => Promise<{
    chatRef: ChatRef | null;
    stableChatId: string | null;
    handle: ChatHandle | null;
  }>;
  readHistoryTail: (handle: ChatHandle, limit: number) => Promise<ChatHistoryPage>;
  readHistoryBefore: (handle: ChatHandle, page: ChatHistoryPage, limit: number) => Promise<ChatHistoryPage>;
  readWorkspaceFile: (runId: string, path: string) => Promise<ReadWorkspaceFileResult | null>;
  readRunEvents: (request: RunEventPageRequest) => Promise<RunEventPage>;
  readAllRunEvents: (runId: string, maxPages?: number) => Promise<AgentRunEvent[]>;
  listRuns: (options: {
    chatRef?: ChatRef;
    stableChatId?: string;
    statuses?: AgentRunStatus[];
    limit?: number;
  }) => Promise<AgentRunSummary[]>;
  subscribeRun: (
    runId: string,
    handler: (event: AgentRunEvent) => void,
    options?: { afterSeq?: number },
  ) => HostUnsubscribe | null;
  formatLegacyMarkdown: (text: string) => string;
  sanitizeHtml: (html: string) => string;
  highlightCode: (code: string, language?: string) => string | null;
  subscribeHostEvents: (callbacks: HostEventCallbacks) => () => void;
  getViewport: () => { width: number; height: number };
  subscribeViewport: (handler: (vp: { width: number; height: number }) => void) => Promise<() => void>;
  getExtensionStore: () => ExtensionStoreApi | null;
}
