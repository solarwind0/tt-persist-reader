<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from '../../i18n';
import type { MessageKey } from '../../i18n/types';
import type { RecallTrace, RecallTraceKind } from '../../recall/contracts';
import Icon from '../Icon.vue';
import { formatRecallReason } from './reason-labels';

const props = withDefaults(
  defineProps<{
    traces: readonly RecallTrace[];
    selectedId: string | null;
    filter: 'all' | RecallTraceKind;
    traceScope?: 'current-chat' | 'all';
    currentChatId?: string | null;
  }>(),
  {
    traceScope: 'current-chat',
    currentChatId: null,
  },
);

const emit = defineEmits<{
  select: [id: string];
  'update:filter': [kind: 'all' | RecallTraceKind];
  'update:trace-scope': [scope: 'current-chat' | 'all'];
  clear: [];
}>();

const { t } = useI18n();

const filterKinds: Array<'all' | RecallTraceKind> = ['all', 'window', 'push', 'pull', 'sandbox'];

const counts = computed<Record<'all' | RecallTraceKind, number>>(() => {
  const c: Record<'all' | RecallTraceKind, number> = {
    all: props.traces.length,
    window: 0,
    push: 0,
    pull: 0,
    sandbox: 0,
  };
  for (const tr of props.traces) {
    c[tr.kind] += 1;
  }
  return c;
});

const visibleTraces = computed(() => {
  const list =
    props.filter === 'all'
      ? [...props.traces]
      : props.traces.filter((tr) => tr.kind === props.filter);
  return list.sort((a, b) => b.at - a.at);
});

const clearButtonLabel = computed(() =>
  props.traceScope === 'current-chat'
    ? t('recall.tracesClearCurrentChat')
    : t('recall.tracesClearAll'),
);

function formatTime(ts: number): string {
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '--:--:--';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function previewText(trace: RecallTrace): string {
  if (trace.queries.length > 0) {
    const first = trace.queries[0].replace(/\s+/g, ' ').trim();
    const extra = trace.queries.length > 1 ? ` (+${trace.queries.length - 1})` : '';
    return `${first.slice(0, 72)}${first.length > 72 ? '…' : ''}${extra}`;
  }
  if (trace.windowRange) {
    return `${trace.windowRange.from}–${trace.windowRange.to} (${trace.windowRange.returnedLines}/${trace.windowRange.totalLines})`;
  }
  if (trace.reasons.length > 0) {
    return formatRecallReason(trace.reasons[0], t);
  }
  return '—';
}

function filterLabel(kind: 'all' | RecallTraceKind): string {
  if (kind === 'all') return t('recall.filterAll');
  return t(`recall.kind.${kind}` as MessageKey);
}
</script>

<template>
  <aside class="ttpr-recall-trace-list-pane">
    <div class="ttpr-recall-trace-toolbar">
      <div class="ttpr-recall-trace-scope-row">
        <div class="ttpr-pill-group ttpr-recall-trace-scope-group" role="group">
          <button
            type="button"
            class="ttpr-pill-opt ttpr-recall-trace-scope-btn"
            data-trace-scope="current-chat"
            :class="{ 'is-active': traceScope === 'current-chat' }"
            :aria-pressed="traceScope === 'current-chat'"
            @click="emit('update:trace-scope', 'current-chat')"
          >
            {{ t('recall.traceScopeCurrentChat') }}
          </button>
          <button
            type="button"
            class="ttpr-pill-opt ttpr-recall-trace-scope-btn"
            data-trace-scope="all"
            :class="{ 'is-active': traceScope === 'all' }"
            :aria-pressed="traceScope === 'all'"
            @click="emit('update:trace-scope', 'all')"
          >
            {{ t('recall.traceScopeAllChats') }}
          </button>
        </div>

        <button
          type="button"
          class="ttpr-chip-btn ttpr-recall-clear-traces-btn"
          :disabled="traces.length === 0"
          @click="emit('clear')"
        >
          <Icon name="trash" :size="12" />
          <span>{{ clearButtonLabel }}</span>
        </button>
      </div>

      <div class="ttpr-recall-filter-chips" role="tablist">
        <button
          v-for="kind in filterKinds"
          :key="kind"
          type="button"
          class="ttpr-chip-btn ttpr-recall-filter-chip"
          :class="{ 'is-active': filter === kind }"
          :data-filter="kind"
          @click="emit('update:filter', kind)"
        >
          <span>{{ filterLabel(kind) }}</span>
          <span class="ttpr-chip-count">{{ counts[kind] }}</span>
        </button>
      </div>
    </div>

    <div class="ttpr-recall-trace-scroll">
      <div v-if="visibleTraces.length === 0" class="ttpr-empty-small">
        {{ t('recall.tracesEmpty') }}
      </div>

      <button
        v-for="trace in visibleTraces"
        :key="trace.id"
        type="button"
        class="ttpr-recall-trace-row"
        :class="{ 'is-selected': trace.id === selectedId }"
        @click="emit('select', trace.id)"
      >
        <div class="ttpr-recall-trace-row-top">
          <div class="ttpr-recall-trace-badges">
            <span class="ttpr-pill ttpr-recall-kind-badge" :class="`is-${trace.kind}`">
              {{ t(`recall.kind.${trace.kind}` as MessageKey) }}
            </span>
            <span class="ttpr-pill ttpr-recall-status-badge" :class="`is-${trace.status}`">
              {{ t(`recall.status.${trace.status}` as MessageKey) }}
            </span>
          </div>
          <span class="ttpr-recall-trace-time ttpr-mono">{{ formatTime(trace.at) }}</span>
        </div>

        <div class="ttpr-recall-trace-preview">{{ previewText(trace) }}</div>

        <div class="ttpr-recall-trace-row-foot ttpr-mono">
          <span>
            {{
              trace.kind === 'window' && trace.windowRange
                ? t('recall.traceWindowLinesCount', { n: trace.windowRange.returnedLines })
                : t('recall.traceHitsCount', { n: trace.hits.length })
            }}
          </span>
          <span>{{ Math.round(trace.timings.totalMs) }} ms</span>
        </div>
      </button>
    </div>
  </aside>
</template>
