<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '../../i18n';
import type { RecallHit } from '../../recall/contracts';
import Icon from '../Icon.vue';

const props = withDefaults(
  defineProps<{
    hit: RecallHit;
    defaultExpanded?: boolean;
  }>(),
  { defaultExpanded: false },
);

const { t } = useI18n();
const expanded = ref(props.defaultExpanded);

function toggleExpanded() {
  expanded.value = !expanded.value;
}

function fmt(val: number, digits = 3): string {
  return Number.isFinite(val) ? val.toFixed(digits) : '—';
}
</script>

<template>
  <article class="ttpr-recall-hit" :class="{ 'is-expanded': expanded }">
    <div class="ttpr-recall-hit-head">
      <div class="ttpr-recall-hit-loc">
        <span class="ttpr-pill ttpr-mono ttpr-recall-hit-line">L{{ hit.lineNo }}</span>
        <span class="ttpr-pill ttpr-mono ttpr-recall-hit-ord">#{{ hit.ordinal }}</span>
        <span
          v-for="qIdx in hit.matchedQueries"
          :key="qIdx"
          class="ttpr-pill ttpr-pill-accent ttpr-mono ttpr-recall-q-tag"
        >
          Q{{ qIdx + 1 }}
        </span>
      </div>

      <button
        type="button"
        class="ttpr-chip-btn ttpr-recall-hit-toggle"
        :aria-expanded="expanded"
        @click="toggleExpanded"
      >
        <Icon :name="expanded ? 'chevron-down' : 'chevron-right'" :size="12" />
        <span>{{ expanded ? t('recall.hitCollapse') : t('recall.hitExpand') }}</span>
      </button>
    </div>

    <div v-if="hit.scores.length > 0" class="ttpr-recall-score-rows">
      <div
        v-for="(score, idx) in hit.scores"
        :key="`${score.queryIndex}-${idx}`"
        class="ttpr-recall-score-row"
      >
        <span class="ttpr-recall-score-q ttpr-mono">Q{{ score.queryIndex + 1 }}</span>

        <span v-if="score.cosine !== undefined" class="ttpr-recall-score-pill is-vec ttpr-mono">
          vec {{ fmt(score.cosine, 3) }}<template v-if="score.vectorRank !== undefined"> (#{{ score.vectorRank }})</template>
        </span>

        <span v-if="score.bm25 !== undefined" class="ttpr-recall-score-pill is-bm25 ttpr-mono">
          bm25 {{ fmt(score.bm25, 2) }}<template v-if="score.bm25Rank !== undefined"> (#{{ score.bm25Rank }})</template>
        </span>

        <span class="ttpr-recall-score-pill is-rrf ttpr-mono">
          rrf {{ fmt(score.rrf, 4) }}
        </span>

        <span v-if="score.rerank !== undefined" class="ttpr-recall-score-pill is-rerank ttpr-mono">
          rerank {{ fmt(score.rerank, 3) }}
        </span>

        <span v-if="score.rerankFallback" class="ttpr-recall-score-pill is-fallback">
          {{ t('recall.hitFallback') }}
        </span>
      </div>
    </div>

    <button
      v-if="!expanded"
      type="button"
      class="ttpr-recall-hit-collapsed-hint"
      @click="toggleExpanded"
    >
      {{ t('recall.hitHiddenHint') }}
    </button>

    <div v-if="expanded" class="ttpr-recall-hit-body">
      <div v-if="hit.contextBefore.length > 0" class="ttpr-recall-hit-ctx">
        <div class="ttpr-recall-hit-ctx-label">{{ t('recall.hitContextBefore') }}</div>
        <p v-for="(line, i) in hit.contextBefore" :key="`b-${i}`" class="ttpr-recall-hit-ctx-line">
          {{ line }}
        </p>
      </div>

      <p class="ttpr-recall-hit-text">{{ hit.text }}</p>

      <div v-if="hit.contextAfter.length > 0" class="ttpr-recall-hit-ctx">
        <div class="ttpr-recall-hit-ctx-label">{{ t('recall.hitContextAfter') }}</div>
        <p v-for="(line, i) in hit.contextAfter" :key="`a-${i}`" class="ttpr-recall-hit-ctx-line">
          {{ line }}
        </p>
      </div>
    </div>
  </article>
</template>
