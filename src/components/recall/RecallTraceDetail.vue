<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import type { MessageKey } from '../../i18n/types';
import type { RecallTrace } from '../../recall/contracts';
import Icon from '../Icon.vue';
import RecallHitCard from './RecallHitCard.vue';
import { formatRecallReason } from './reason-labels';

const props = defineProps<{
  trace: RecallTrace | null;
}>();

const { t } = useI18n();
const showPreview = ref(false);

watch(
  () => props.trace?.id,
  () => {
    showPreview.value = false;
  },
);

const timingSegments = computed(() => {
  const tm = props.trace?.timings;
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

function formatDateTime(ts: number): string {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleTimeString([], { hour12: false });
}
</script>

<template>
  <section class="ttpr-recall-trace-detail-pane">
    <div v-if="!trace" class="ttpr-empty-state">
      <Icon name="activity" :size="26" class="ttpr-empty-icon" />
      <p class="ttpr-dim">{{ t('recall.tracesSelectHint') }}</p>
    </div>

    <div v-else class="ttpr-recall-trace-detail-scroll">
      <!-- Detail Header -->
      <header class="ttpr-recall-detail-head">
        <div class="ttpr-recall-trace-badges">
          <span class="ttpr-pill ttpr-recall-kind-badge" :class="`is-${trace.kind}`">
            {{ t(`recall.kind.${trace.kind}` as MessageKey) }}
          </span>
          <span class="ttpr-pill ttpr-recall-status-badge" :class="`is-${trace.status}`">
            {{ t(`recall.status.${trace.status}` as MessageKey) }}
          </span>
          <span class="ttpr-recall-trace-time ttpr-mono">{{ formatDateTime(trace.at) }}</span>
        </div>

        <span class="ttpr-recall-total-ms ttpr-mono">
          <Icon name="clock" :size="13" />
          <span>{{ Math.round(trace.timings.totalMs) }} ms</span>
        </span>
      </header>

      <!-- Metadata -->
      <div class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title">{{ t('recall.traceMeta') }}</div>
        <dl class="ttpr-recall-meta-dl">
          <template v-if="trace.generationType">
            <dt>{{ t('recall.traceGenType') }}</dt>
            <dd class="ttpr-mono">{{ trace.generationType }}</dd>
          </template>
          <template v-if="trace.messageIndex !== undefined">
            <dt>{{ t('recall.traceFloor') }}</dt>
            <dd>{{ t('versions.floor', { n: trace.messageIndex }) }}</dd>
          </template>
          <template v-if="trace.runId">
            <dt>{{ t('recall.traceRunId') }}</dt>
            <dd class="ttpr-mono" :title="trace.runId">{{ trace.runId }}</dd>
          </template>
          <template v-if="trace.sourceRunId">
            <dt>{{ t('recall.traceSourceRunId') }}</dt>
            <dd class="ttpr-mono" :title="trace.sourceRunId">{{ trace.sourceRunId }}</dd>
          </template>
          <template v-if="trace.filePath">
            <dt>{{ t('recall.traceFilePath') }}</dt>
            <dd class="ttpr-mono" :title="trace.filePath">{{ trace.filePath }}</dd>
          </template>
          <template v-if="trace.macroExpanded !== undefined">
            <dt>{{ t('recall.traceMacroExpanded') }}</dt>
            <dd>{{ trace.macroExpanded ? t('recall.traceYes') : t('recall.traceNo') }}</dd>
          </template>
          <template v-if="trace.windowRange">
            <dt>{{ t('recall.traceWindowRange') }}</dt>
            <dd>
              {{
                t('recall.traceWindowValue', {
                  from: trace.windowRange.from,
                  to: trace.windowRange.to,
                  returned: trace.windowRange.returnedLines,
                  total: trace.windowRange.totalLines,
                })
              }}
            </dd>
          </template>
        </dl>
      </div>

      <!-- Timing Breakdown Bar -->
      <div class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title-row">
          <span class="ttpr-recall-block-title">{{ t('recall.traceTimings') }}</span>
          <span class="ttpr-recall-cache-stat ttpr-mono">
            {{
              t('recall.traceCacheStats', {
                hits: trace.cacheHits,
                embedded: trace.embeddedCount,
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
            :title="`${seg.label}: ${Math.round(seg.ms)} ms`"
          />
        </div>

        <div class="ttpr-recall-timing-legend ttpr-mono">
          <span
            v-for="seg in timingSegments"
            :key="seg.key"
            class="ttpr-recall-timing-item"
          >
            <span class="ttpr-recall-timing-dot" :class="`is-${seg.key}`" />
            <span>{{ seg.label }} {{ Math.round(seg.ms) }}ms</span>
          </span>
          <span class="ttpr-recall-timing-item is-total">
            {{ t('recall.timingTotal') }} {{ Math.round(trace.timings.totalMs) }}ms
          </span>
        </div>
      </div>

      <!-- Queries -->
      <div v-if="trace.queries.length > 0" class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title">{{ t('recall.traceQueries') }}</div>
        <ol class="ttpr-recall-query-list">
          <li v-for="(q, idx) in trace.queries" :key="idx" class="ttpr-recall-query-item">
            <span class="ttpr-pill ttpr-pill-accent ttpr-mono">Q{{ idx + 1 }}</span>
            <span class="ttpr-recall-query-text">{{ q }}</span>
          </li>
        </ol>
      </div>

      <!-- Reasons / Fallback Notices -->
      <div v-if="trace.reasons.length > 0" class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title">{{ t('recall.traceReasons') }}</div>
        <ul class="ttpr-recall-reason-list">
          <li v-for="(reason, idx) in trace.reasons" :key="idx" class="ttpr-recall-reason-item">
            <Icon name="alert" :size="13" />
            <span>{{ formatRecallReason(reason, t) }}</span>
          </li>
        </ul>
      </div>

      <!-- Matched Hits -->
      <div v-if="trace.hits.length > 0" class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title">
          {{ t('recall.traceHits', { n: trace.hits.length }) }}
        </div>
        <div class="ttpr-recall-hit-list">
          <RecallHitCard
            v-for="hit in trace.hits"
            :key="`${trace.id}-${hit.lineNo}-${hit.ordinal}`"
            :hit="hit"
          />
        </div>
      </div>

      <!-- Collapsible Rendered Preview -->
      <div v-if="trace.renderedPreview" class="ttpr-recall-detail-block">
        <div class="ttpr-recall-block-title-row">
          <span class="ttpr-recall-block-title">{{ t('recall.tracePreview') }}</span>
          <button
            type="button"
            class="ttpr-chip-btn"
            @click="showPreview = !showPreview"
          >
            {{ showPreview ? t('recall.tracePreviewCollapse') : t('recall.tracePreviewExpand') }}
          </button>
        </div>
        <pre v-if="showPreview" class="ttpr-recall-preview-pre ttpr-mono">{{ trace.renderedPreview }}</pre>
      </div>
    </div>
  </section>
</template>
