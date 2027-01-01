<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import { RECALL_LIMITS, type RecallUiPort } from '../../recall/contracts';
import Icon from '../Icon.vue';
import RecallHitCard from './RecallHitCard.vue';
import { formatRecallReason } from './reason-labels';
import ToggleSwitch from './ToggleSwitch.vue';

interface ExecutedSandboxSnapshot {
  traceId?: string;
  topK: number;
  excludeRecentLines: number;
  contextLines: number;
  maxTotalHits: number;
  rerankEnabled: boolean;
  rerankThreshold: number | null;
  filePath?: string;
}

const props = defineProps<{
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();

const topKInputRef = ref<HTMLInputElement | null>(null);
const excludeInputRef = ref<HTMLInputElement | null>(null);
const contextInputRef = ref<HTMLInputElement | null>(null);
const thresholdInputRef = ref<HTMLInputElement | null>(null);

const queriesRaw = ref('');
const topK = ref<number | string>(
  clampInt(
    props.recallUi.settings.pull.topK,
    RECALL_LIMITS.sandboxTopK.min,
    RECALL_LIMITS.sandboxTopK.max,
    5,
  ),
);
const excludeRecentLines = ref<number | string>(
  clampInt(
    props.recallUi.settings.pull.excludeRecentLines,
    RECALL_LIMITS.excludeRecentLines.min,
    RECALL_LIMITS.excludeRecentLines.max,
    0,
  ),
);
const contextLines = ref<number | string>(
  clampInt(
    props.recallUi.settings.pull.contextLines,
    RECALL_LIMITS.contextLines.min,
    RECALL_LIMITS.contextLines.max,
    0,
  ),
);
const filePathOverride = ref<string>('');
const rerankEnabled = ref<boolean>(props.recallUi.settings.rerank.enabled);
const rerankThreshold = ref<string | number>(
  props.recallUi.settings.rerank.threshold === null
    ? ''
    : String(
        clampFloat(
          props.recallUi.settings.rerank.threshold,
          RECALL_LIMITS.rerankThreshold.min,
          RECALL_LIMITS.rerankThreshold.max,
        ),
      ),
);

const validationError = ref<string | null>(null);
const copiedOutput = ref(false);
const capturedRunSnapshot = ref<ExecutedSandboxSnapshot | null>(null);

function clampInt(
  raw: string | number | null | undefined,
  min: number,
  max: number,
  fallback: number,
): number {
  if (raw === null || raw === undefined) return fallback;
  const trimmed = String(raw).trim();
  if (!trimmed) return fallback;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(num)));
}

function clampFloat(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function parseClampedThreshold(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return clampFloat(num, RECALL_LIMITS.rerankThreshold.min, RECALL_LIMITS.rerankThreshold.max);
}

const SANDBOX_MAX_QUERIES = 6;

const allNonEmptyQueries = computed(() =>
  queriesRaw.value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0),
);

const parsedQueries = computed(() => allNonEmptyQueries.value.slice(0, SANDBOX_MAX_QUERIES));
const droppedQueryCount = computed(() =>
  Math.max(0, allNonEmptyQueries.value.length - SANDBOX_MAX_QUERIES),
);

const effectiveTopK = computed(() =>
  clampInt(
    topK.value,
    RECALL_LIMITS.sandboxTopK.min,
    RECALL_LIMITS.sandboxTopK.max,
    props.recallUi.settings.pull.topK,
  ),
);

const effectiveMaxTotalHits = computed(() => {
  const pullMax = clampInt(
    props.recallUi.settings.pull.maxTotalHits,
    RECALL_LIMITS.maxTotalHits.min,
    RECALL_LIMITS.maxTotalHits.max,
    12,
  );
  return Math.max(
    RECALL_LIMITS.maxTotalHits.min,
    Math.min(RECALL_LIMITS.maxTotalHits.max, Math.max(pullMax, effectiveTopK.value)),
  );
});

const result = computed(() => props.recallUi.sandboxResult.value);

watch(result, (next) => {
  if (!next) {
    capturedRunSnapshot.value = null;
  }
});

const displayedAppliedParams = computed<ExecutedSandboxSnapshot | null>(() => {
  const res = result.value;
  if (!res) return null;
  if (res.appliedParams) {
    return {
      traceId: res.traceId,
      topK: res.appliedParams.topK,
      excludeRecentLines: res.appliedParams.excludeRecentLines,
      contextLines: res.appliedParams.contextLines,
      maxTotalHits: res.appliedParams.maxTotalHits,
      rerankEnabled: res.appliedParams.rerankEnabled,
      rerankThreshold: res.appliedParams.rerankThreshold,
      filePath: res.appliedParams.filePath,
    };
  }
  const snap = capturedRunSnapshot.value;
  if (snap && (!snap.traceId || snap.traceId === res.traceId)) {
    return snap;
  }
  return null;
});

const appliedRerankLabel = computed(() => {
  const ap = displayedAppliedParams.value;
  if (!ap) return '';
  if (!ap.rerankEnabled) return t('recall.sandboxAppliedRerankOff');
  if (ap.rerankThreshold !== null) {
    return t('recall.sandboxAppliedRerankOnThreshold', { threshold: ap.rerankThreshold });
  }
  return t('recall.sandboxAppliedRerankOn');
});

const timingSegments = computed(() => {
  const tm = result.value?.trace.timings;
  if (!tm) return [];
  const rawSum = tm.readMs + tm.embeddingMs + tm.bm25Ms + tm.rerankMs;
  const denom = Math.max(1, rawSum, tm.totalMs);
  return [
    { key: 'read', label: t('recall.timingRead'), ms: tm.readMs, pct: (tm.readMs / denom) * 100 },
    {
      key: 'embedding',
      label: t('recall.timingEmbedding'),
      ms: tm.embeddingMs,
      pct: (tm.embeddingMs / denom) * 100,
    },
    { key: 'bm25', label: t('recall.timingBm25'), ms: tm.bm25Ms, pct: (tm.bm25Ms / denom) * 100 },
    {
      key: 'rerank',
      label: t('recall.timingRerank'),
      ms: tm.rerankMs,
      pct: (tm.rerankMs / denom) * 100,
    },
  ];
});

function onTopKChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const fallback = clampInt(
    props.recallUi.settings.pull.topK,
    RECALL_LIMITS.sandboxTopK.min,
    RECALL_LIMITS.sandboxTopK.max,
    5,
  );
  const clamped = clampInt(
    input.value,
    RECALL_LIMITS.sandboxTopK.min,
    RECALL_LIMITS.sandboxTopK.max,
    fallback,
  );
  topK.value = clamped;
  input.value = String(clamped);
}

function onExcludeRecentChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const fallback = clampInt(
    props.recallUi.settings.pull.excludeRecentLines,
    RECALL_LIMITS.excludeRecentLines.min,
    RECALL_LIMITS.excludeRecentLines.max,
    0,
  );
  const clamped = clampInt(
    input.value,
    RECALL_LIMITS.excludeRecentLines.min,
    RECALL_LIMITS.excludeRecentLines.max,
    fallback,
  );
  excludeRecentLines.value = clamped;
  input.value = String(clamped);
}

function onContextLinesChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const fallback = clampInt(
    props.recallUi.settings.pull.contextLines,
    RECALL_LIMITS.contextLines.min,
    RECALL_LIMITS.contextLines.max,
    0,
  );
  const clamped = clampInt(
    input.value,
    RECALL_LIMITS.contextLines.min,
    RECALL_LIMITS.contextLines.max,
    fallback,
  );
  contextLines.value = clamped;
  input.value = String(clamped);
}

function onThresholdChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const clamped = parseClampedThreshold(input.value);
  const nextStr = clamped === null ? '' : String(clamped);
  rerankThreshold.value = nextStr;
  input.value = nextStr;
}

function onRerankToggle(e: Event) {
  rerankEnabled.value = (e.target as HTMLInputElement).checked;
}

function normalizeAllInputs(): {
  safeTopK: number;
  safeExclude: number;
  safeCtx: number;
  safeThreshold: number | null;
  trimmedPath: string;
} {
  const safeTopK = clampInt(
    topKInputRef.value ? topKInputRef.value.value : topK.value,
    RECALL_LIMITS.sandboxTopK.min,
    RECALL_LIMITS.sandboxTopK.max,
    clampInt(
      props.recallUi.settings.pull.topK,
      RECALL_LIMITS.sandboxTopK.min,
      RECALL_LIMITS.sandboxTopK.max,
      5,
    ),
  );
  topK.value = safeTopK;
  if (topKInputRef.value) topKInputRef.value.value = String(safeTopK);

  const safeExclude = clampInt(
    excludeInputRef.value ? excludeInputRef.value.value : excludeRecentLines.value,
    RECALL_LIMITS.excludeRecentLines.min,
    RECALL_LIMITS.excludeRecentLines.max,
    clampInt(
      props.recallUi.settings.pull.excludeRecentLines,
      RECALL_LIMITS.excludeRecentLines.min,
      RECALL_LIMITS.excludeRecentLines.max,
      0,
    ),
  );
  excludeRecentLines.value = safeExclude;
  if (excludeInputRef.value) excludeInputRef.value.value = String(safeExclude);

  const safeCtx = clampInt(
    contextInputRef.value ? contextInputRef.value.value : contextLines.value,
    RECALL_LIMITS.contextLines.min,
    RECALL_LIMITS.contextLines.max,
    clampInt(
      props.recallUi.settings.pull.contextLines,
      RECALL_LIMITS.contextLines.min,
      RECALL_LIMITS.contextLines.max,
      0,
    ),
  );
  contextLines.value = safeCtx;
  if (contextInputRef.value) contextInputRef.value.value = String(safeCtx);

  const safeThreshold = parseClampedThreshold(
    thresholdInputRef.value ? thresholdInputRef.value.value : rerankThreshold.value,
  );
  const nextThresholdStr = safeThreshold === null ? '' : String(safeThreshold);
  rerankThreshold.value = nextThresholdStr;
  if (thresholdInputRef.value) thresholdInputRef.value.value = nextThresholdStr;

  const trimmedPath = filePathOverride.value.trim();

  return { safeTopK, safeExclude, safeCtx, safeThreshold, trimmedPath };
}

async function onRunSearch() {
  if (props.recallUi.sandboxRunning.value) return;
  const queries = parsedQueries.value;
  if (queries.length === 0) {
    validationError.value = t('recall.sandboxEmptyQuery');
    return;
  }
  validationError.value = null;
  copiedOutput.value = false;

  const { safeTopK, safeExclude, safeCtx, safeThreshold, trimmedPath } = normalizeAllInputs();
  const snapshotMaxHits = Math.max(
    RECALL_LIMITS.maxTotalHits.min,
    Math.min(
      RECALL_LIMITS.maxTotalHits.max,
      Math.max(props.recallUi.settings.pull.maxTotalHits, safeTopK),
    ),
  );

  const pendingSnapshot: ExecutedSandboxSnapshot = {
    topK: safeTopK,
    excludeRecentLines: safeExclude,
    contextLines: safeCtx,
    maxTotalHits: snapshotMaxHits,
    rerankEnabled: rerankEnabled.value,
    rerankThreshold: safeThreshold,
    ...(trimmedPath ? { filePath: trimmedPath } : {}),
  };

  const res = await props.recallUi.runSandboxSearch({
    queries,
    topK: safeTopK,
    excludeRecentLines: safeExclude,
    contextLines: safeCtx,
    rerankEnabled: rerankEnabled.value,
    rerankThreshold: safeThreshold,
    ...(trimmedPath ? { filePath: trimmedPath } : {}),
  });

  const activeRes = res ?? props.recallUi.sandboxResult.value;
  if (activeRes) {
    capturedRunSnapshot.value = {
      ...pendingSnapshot,
      traceId: activeRes.traceId,
    };
  }
}

async function onCopyOutput() {
  const text = result.value?.renderedText;
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copiedOutput.value = true;
    setTimeout(() => {
      copiedOutput.value = false;
    }, 1800);
  } catch {
    copiedOutput.value = false;
  }
}
</script>

<template>
  <div class="ttpr-recall-sandbox-scroll">
    <div class="ttpr-recall-sandbox-inner">
      <section class="ttpr-recall-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="search" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.sandboxTitle') }}</h3>
          </div>
          <span
            class="ttpr-pill ttpr-mono ttpr-sandbox-query-count"
            :class="{ 'is-over': droppedQueryCount > 0 }"
          >
            {{ t('recall.sandboxQueryCount', { n: allNonEmptyQueries.length }) }}
          </span>
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.sandboxDesc') }}</p>

        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.sandboxQueriesLabel') }}</span>
          <textarea
            v-model="queriesRaw"
            rows="4"
            class="ttpr-input ttpr-recall-textarea"
            :placeholder="t('recall.sandboxQueriesPlaceholder')"
            @keydown.ctrl.enter.prevent="onRunSearch"
          />
          <span
            v-if="droppedQueryCount > 0"
            class="ttpr-recall-guardrail-warn ttpr-sandbox-query-limit-warn"
            role="alert"
          >
            <Icon name="alert" :size="12" />
            <span>
              {{
                t('recall.sandboxQueryLimitWarn', {
                  total: allNonEmptyQueries.length,
                  max: SANDBOX_MAX_QUERIES,
                  dropped: droppedQueryCount,
                })
              }}
            </span>
          </span>
        </label>

        <div class="ttpr-recall-num-grid ttpr-recall-sandbox-overrides">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxTopK') }}</span>
            <input
              ref="topKInputRef"
              v-model.number="topK"
              type="number"
              :min="RECALL_LIMITS.sandboxTopK.min"
              :max="RECALL_LIMITS.sandboxTopK.max"
              class="ttpr-input ttpr-mono ttpr-sandbox-topk"
              @change="onTopKChange"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxExcludeRecent') }}</span>
            <input
              ref="excludeInputRef"
              v-model.number="excludeRecentLines"
              type="number"
              :min="RECALL_LIMITS.excludeRecentLines.min"
              :max="RECALL_LIMITS.excludeRecentLines.max"
              class="ttpr-input ttpr-mono ttpr-sandbox-exclude"
              @change="onExcludeRecentChange"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxContextLines') }}</span>
            <input
              ref="contextInputRef"
              v-model.number="contextLines"
              type="number"
              :min="RECALL_LIMITS.contextLines.min"
              :max="RECALL_LIMITS.contextLines.max"
              class="ttpr-input ttpr-mono ttpr-sandbox-context"
              @change="onContextLinesChange"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxRerankThreshold') }}</span>
            <input
              ref="thresholdInputRef"
              v-model="rerankThreshold"
              type="number"
              step="0.05"
              :min="RECALL_LIMITS.rerankThreshold.min"
              :max="RECALL_LIMITS.rerankThreshold.max"
              class="ttpr-input ttpr-mono ttpr-sandbox-threshold"
              :placeholder="t('recall.thresholdPlaceholder')"
              @change="onThresholdChange"
            />
          </label>

          <label class="ttpr-recall-field is-span2">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxFilePath') }}</span>
            <input
              v-model="filePathOverride"
              type="text"
              class="ttpr-input ttpr-mono ttpr-sandbox-filepath"
              :placeholder="t('recall.sandboxFilePathPlaceholder')"
              autocomplete="off"
              spellcheck="false"
            />
          </label>
        </div>

        <div class="ttpr-recall-switch-row">
          <ToggleSwitch
            size="md"
            label-position="left"
            class="ttpr-switch-row-full"
            :checked="rerankEnabled"
            :label="t('recall.sandboxRerankToggle')"
            input-class="ttpr-sandbox-rerank-toggle"
            @change="onRerankToggle"
          />
        </div>

        <div class="ttpr-recall-field-hint ttpr-sandbox-max-hits-hint">
          <Icon name="info" :size="12" />
          <span>
            {{
              t('recall.sandboxMaxTotalHitsHint', {
                maxHits: effectiveMaxTotalHits,
                pullMaxHits: recallUi.settings.pull.maxTotalHits,
                limitMax: RECALL_LIMITS.maxTotalHits.max,
              })
            }}
          </span>
        </div>

        <div v-if="validationError" class="ttpr-error-text" role="alert">
          {{ validationError }}
        </div>

        <div class="ttpr-recall-card-actions">
          <button
            type="button"
            class="ttpr-btn ttpr-recall-btn-primary ttpr-sandbox-run-btn"
            :disabled="recallUi.sandboxRunning.value"
            @click="onRunSearch"
          >
            <Icon name="play" :size="12" />
            <span>
              {{ recallUi.sandboxRunning.value ? t('recall.sandboxRunning') : t('recall.sandboxRun') }}
            </span>
          </button>

          <button
            v-if="recallUi.sandboxRunning.value"
            type="button"
            class="ttpr-btn ttpr-recall-btn-warn ttpr-sandbox-cancel-btn"
            @click="recallUi.cancelSandboxSearch()"
          >
            <Icon name="stop" :size="12" />
            <span>{{ t('recall.sandboxCancel') }}</span>
          </button>
        </div>
      </section>

      <!-- Sandbox Error -->
      <div v-if="recallUi.sandboxError.value" class="ttpr-recall-card ttpr-recall-error-card" role="alert">
        <Icon name="alert" :size="15" />
        <span>{{ recallUi.sandboxError.value }}</span>
      </div>

      <!-- Sandbox Result -->
      <template v-if="result">
        <section class="ttpr-recall-card">
          <div
            v-if="displayedAppliedParams"
            class="ttpr-sandbox-applied-params"
          >
            <span class="ttpr-sandbox-applied-title">{{ t('recall.sandboxAppliedTitle') }}</span>
            <div class="ttpr-sandbox-applied-pills ttpr-mono">
              <span class="ttpr-pill">
                {{ t('recall.sandboxAppliedTopK', { n: displayedAppliedParams.topK }) }}
              </span>
              <span class="ttpr-pill">
                {{ t('recall.sandboxAppliedExclude', { n: displayedAppliedParams.excludeRecentLines }) }}
              </span>
              <span class="ttpr-pill">
                {{ t('recall.sandboxAppliedContext', { n: displayedAppliedParams.contextLines }) }}
              </span>
              <span class="ttpr-pill ttpr-pill-accent">
                {{ t('recall.sandboxAppliedMaxHits', { n: displayedAppliedParams.maxTotalHits }) }}
              </span>
              <span class="ttpr-pill">
                {{ appliedRerankLabel }}
              </span>
              <span v-if="displayedAppliedParams.filePath" class="ttpr-pill">
                {{ t('recall.sandboxAppliedFilePath', { path: displayedAppliedParams.filePath }) }}
              </span>
            </div>
          </div>

          <div class="ttpr-recall-block-title-row">
            <span class="ttpr-recall-block-title">{{ t('recall.traceTimings') }}</span>
            <span class="ttpr-recall-cache-stat ttpr-mono">
              {{
                t('recall.traceCacheStats', {
                  hits: result.trace.cacheHits,
                  embedded: result.trace.embeddedCount,
                })
              }}
            </span>
          </div>

          <div class="ttpr-recall-timing-bar" aria-hidden="true">
            <div
              v-for="seg in timingSegments"
              :key="seg.key"
              class="ttpr-recall-timing-seg"
              :class="`is-${seg.key}`"
              :style="{ width: `${seg.pct}%` }"
            />
          </div>

          <div class="ttpr-recall-timing-legend ttpr-mono">
            <span v-for="seg in timingSegments" :key="seg.key" class="ttpr-recall-timing-item">
              <span class="ttpr-recall-timing-dot" :class="`is-${seg.key}`" />
              <span>{{ seg.label }} {{ Math.round(seg.ms) }}ms</span>
            </span>
            <span class="ttpr-recall-timing-item is-total">
              {{ t('recall.timingTotal') }} {{ Math.round(result.trace.timings.totalMs) }}ms
            </span>
          </div>

          <ul v-if="result.reasons.length > 0" class="ttpr-recall-reason-list">
            <li v-for="(reason, idx) in result.reasons" :key="idx" class="ttpr-recall-reason-item">
              <Icon name="alert" :size="13" />
              <span>{{ formatRecallReason(reason, t) }}</span>
            </li>
          </ul>
        </section>

        <!-- Hit Cards -->
        <section class="ttpr-recall-card">
          <div class="ttpr-recall-block-title">
            {{ t('recall.traceHits', { n: result.hits.length }) }}
          </div>

          <div v-if="result.hits.length === 0" class="ttpr-recall-empty-inline">
            {{ t('recall.sandboxNoHits') }}
          </div>

          <div v-else class="ttpr-recall-hit-list">
            <RecallHitCard
              v-for="hit in result.hits"
              :key="`${result.traceId}-${hit.lineNo}-${hit.ordinal}`"
              :hit="hit"
            />
          </div>
        </section>

        <!-- Formatted Model Output Preview -->
        <section class="ttpr-recall-card">
          <div class="ttpr-recall-block-title-row">
            <span class="ttpr-recall-block-title">{{ t('recall.sandboxRenderedTitle') }}</span>
            <button
              type="button"
              class="ttpr-chip-btn"
              :disabled="!result.renderedText"
              @click="onCopyOutput"
            >
              <Icon :name="copiedOutput ? 'check' : 'copy'" :size="12" />
              <span>{{ copiedOutput ? t('reader.copied') : t('recall.sandboxCopyOutput') }}</span>
            </button>
          </div>
          <div class="ttpr-recall-field-hint ttpr-sandbox-rendered-hint">
            {{ t('recall.sandboxRenderedHint') }}
          </div>

          <pre class="ttpr-recall-preview-pre ttpr-mono">{{ result.renderedText }}</pre>
        </section>
      </template>
    </div>
  </div>
</template>
