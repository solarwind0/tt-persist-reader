<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from '../../i18n';
import type { RecallUiPort } from '../../recall/contracts';
import Icon from '../Icon.vue';
import RecallHitCard from './RecallHitCard.vue';

const props = defineProps<{
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();

const queriesRaw = ref('');
const topK = ref<number>(props.recallUi.settings.pull.topK);
const excludeRecentLines = ref<number>(props.recallUi.settings.pull.excludeRecentLines);
const contextLines = ref<number>(props.recallUi.settings.pull.contextLines);
const filePathOverride = ref<string>('');
const rerankEnabled = ref<boolean>(props.recallUi.settings.rerank.enabled);
const rerankThreshold = ref<string | number>(
  props.recallUi.settings.rerank.threshold === null
    ? ''
    : String(props.recallUi.settings.rerank.threshold),
);

const validationError = ref<string | null>(null);
const copiedOutput = ref(false);

const parsedQueries = computed(() =>
  queriesRaw.value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .slice(0, 6),
);

const result = computed(() => props.recallUi.sandboxResult.value);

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

function parseThreshold(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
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

  const safeTopK = Number.isFinite(topK.value) ? Math.max(1, Math.min(20, Math.floor(topK.value))) : 5;
  const safeExclude = Number.isFinite(excludeRecentLines.value)
    ? Math.max(0, Math.floor(excludeRecentLines.value))
    : 0;
  const safeCtx = Number.isFinite(contextLines.value)
    ? Math.max(0, Math.min(3, Math.floor(contextLines.value)))
    : 0;
  const trimmedPath = filePathOverride.value.trim();

  await props.recallUi.runSandboxSearch({
    queries,
    topK: safeTopK,
    excludeRecentLines: safeExclude,
    contextLines: safeCtx,
    rerankEnabled: rerankEnabled.value,
    rerankThreshold: parseThreshold(rerankThreshold.value),
    ...(trimmedPath ? { filePath: trimmedPath } : {}),
  });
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
          <span class="ttpr-pill ttpr-mono">
            {{ t('recall.sandboxQueryCount', { n: parsedQueries.length }) }}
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
        </label>

        <div class="ttpr-recall-num-grid ttpr-recall-sandbox-overrides">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxTopK') }}</span>
            <input
              v-model.number="topK"
              type="number"
              min="1"
              max="20"
              class="ttpr-input ttpr-mono ttpr-sandbox-topk"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxExcludeRecent') }}</span>
            <input
              v-model.number="excludeRecentLines"
              type="number"
              min="0"
              max="500"
              class="ttpr-input ttpr-mono ttpr-sandbox-exclude"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxContextLines') }}</span>
            <input
              v-model.number="contextLines"
              type="number"
              min="0"
              max="3"
              class="ttpr-input ttpr-mono ttpr-sandbox-context"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxRerankThreshold') }}</span>
            <input
              v-model="rerankThreshold"
              type="number"
              step="0.05"
              min="0"
              max="1"
              class="ttpr-input ttpr-mono ttpr-sandbox-threshold"
              :placeholder="t('recall.thresholdPlaceholder')"
            />
          </label>

          <label class="ttpr-recall-field is-span2">
            <span class="ttpr-recall-field-label">{{ t('recall.sandboxFilePath') }}</span>
            <input
              v-model="filePathOverride"
              type="text"
              class="ttpr-input ttpr-mono"
              :placeholder="t('recall.sandboxFilePathPlaceholder')"
              autocomplete="off"
              spellcheck="false"
            />
          </label>
        </div>

        <label class="ttpr-recall-check">
          <input
            v-model="rerankEnabled"
            type="checkbox"
            class="ttpr-sandbox-rerank-toggle"
          />
          <span>{{ t('recall.sandboxRerankToggle') }}</span>
        </label>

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
              <span>{{ reason }}</span>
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
              :key="`${hit.lineNo}-${hit.ordinal}`"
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

          <pre class="ttpr-recall-preview-pre ttpr-mono">{{ result.renderedText }}</pre>
        </section>
      </template>
    </div>
  </div>
</template>
