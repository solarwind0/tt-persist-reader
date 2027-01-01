import type { InjectionKey } from 'vue';

export type DraftFlushFn = () => Promise<void> | void;

export interface RecallDraftRegistry {
  register: (fn: DraftFlushFn) => () => void;
  /**
   * Synchronously invokes all registered non-secret draft flushers so any
   * `updateSettings` calls start immediately on the current tick.
   * Returns a Promise when at least one flusher produced async work, or null
   * when all forms were clean (no pending commits).
   */
  flushAll: () => Promise<void> | null;
}

export const RECALL_DRAFT_REGISTRY_KEY: InjectionKey<RecallDraftRegistry> = Symbol(
  'tt-persist-reader-recall-draft-registry',
);
