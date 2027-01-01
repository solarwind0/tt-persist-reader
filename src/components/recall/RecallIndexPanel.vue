<script setup lang="ts">
import { computed, inject, ref } from 'vue';
import { useI18n } from '../../i18n';
import type { MessageKey } from '../../i18n/types';
import type { RecallUiPort } from '../../recall/contracts';
import Icon from '../Icon.vue';
import { RECALL_DRAFT_REGISTRY_KEY } from './draft-flush';

const props = defineProps<{
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();
const draftRegistry = inject(RECALL_DRAFT_REGISTRY_KEY, null);

const confirmingClearAll = ref(false);
const clearing = ref(false);

const stats = computed(() => props.recallUi.indexStats.value);
const progress = computed(() => props.recallUi.rebuildProgress.value);

const isRebuilding = computed(() =>
  progress.value.phase === 'scanning' ||
  progress.value.phase === 'embedding' ||
  progress.value.phase === 'saving',
);

const coveragePercent = computed(() => {
  const s = stats.value;
  if (!s || s.uniqueEntries <= 0) return 0;
  return Math.min(100, Math.round((s.indexedUnique / s.uniqueEntries) * 100));
});

const rebuildPercent = computed(() => {
  const p = progress.value;
  if (p.phase === 'done') return 100;
  if (p.totalUnique <= 0) return 0;
  return Math.min(100, Math.round((p.completedUnique / p.totalUnique) * 100));
});

const rebuildPhaseText = computed(() => {
  const p = progress.value;
  if (p.phase === 'embedding') {
    return t('recall.rebuildPhase.embedding', {
      current: p.currentBatch,
      total: Math.max(1, p.totalBatches),
    });
  }
  if (p.phase === 'done') {
    return t('recall.rebuildPhase.done', {
      cached: p.cachedUnique,
      added: p.newlyEmbedded,
    });
  }
  return t(`recall.rebuildPhase.${p.phase}` as MessageKey);
});

const pathSourceLabel = computed(() => {
  const src = stats.value?.pathSource;
  if (!src) return null;
  return t(`recall.pathSource.${src}` as MessageKey);
});

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function onStartRebuild(force = false) {
  if (isRebuilding.value || clearing.value) return;
  const pendingFlush = draftRegistry?.flushAll();
  if (pendingFlush) {
    await pendingFlush;
  }
  if (force) {
    await props.recallUi.startRebuild({ force: true });
  } else {
    await props.recallUi.startRebuild();
  }
}

async function onClearScope(scope: 'old-models' | 'current-chat' | 'all') {
  if (clearing.value || isRebuilding.value) return;
  clearing.value = true;
  try {
    await props.recallUi.clearVectorCache(scope);
    if (scope === 'all') {
      confirmingClearAll.value = false;
    }
  } finally {
    clearing.value = false;
  }
}
</script>

<template>
  <section class="ttpr-recall-card ttpr-recall-index-card">
    <div class="ttpr-recall-card-head">
      <div class="ttpr-recall-card-title-wrap">
        <Icon name="database" :size="15" class="ttpr-recall-card-icon" />
        <h3 class="ttpr-recall-card-title">{{ t('recall.indexTitle') }}</h3>
        <span
          v-if="stats"
          class="ttpr-pill ttpr-mono"
          :class="coveragePercent === 100 ? 'ttpr-pill-target' : 'ttpr-pill-accent'"
        >
          {{ coveragePercent }}%
        </span>
      </div>

      <button
        type="button"
        class="ttpr-chip-btn ttpr-recall-refresh-stats-btn"
        :disabled="recallUi.indexStatsLoading.value"
        @click="recallUi.refreshIndexStats()"
      >
        <Icon name="refresh" :size="12" />
        <span>{{ t('recall.indexRefresh') }}</span>
      </button>
    </div>

    <div v-if="recallUi.indexStatsLoading.value && !stats" class="ttpr-recall-empty-inline">
      {{ t('recall.indexLoading') }}
    </div>

    <div v-else-if="!stats" class="ttpr-recall-empty-inline">
      {{ t('recall.indexNoStats') }}
    </div>

    <template v-else>
      <div class="ttpr-recall-index-meta">
        <div class="ttpr-recall-meta-item">
          <span class="ttpr-recall-meta-label">{{ t('recall.indexPath') }}</span>
          <span class="ttpr-recall-meta-val ttpr-mono">
            <span class="ttpr-recall-meta-path">{{ stats.resolvedPath ?? '—' }}</span>
            <span v-if="pathSourceLabel" class="ttpr-pill ttpr-recall-source-pill">{{ pathSourceLabel }}</span>
          </span>
        </div>

        <div class="ttpr-recall-meta-item">
          <span class="ttpr-recall-meta-label">{{ t('recall.indexBaseFloor') }}</span>
          <span class="ttpr-recall-meta-val">
            {{
              stats.baseMessageIndex !== null
                ? t('versions.floor', { n: stats.baseMessageIndex })
                : '—'
            }}
          </span>
        </div>

        <div class="ttpr-recall-meta-item">
          <span class="ttpr-recall-meta-label">{{ t('recall.indexModel') }}</span>
          <span class="ttpr-recall-meta-val ttpr-mono">
            {{ stats.modelFingerprint || '—' }}
          </span>
        </div>

        <div class="ttpr-recall-meta-item">
          <span class="ttpr-recall-meta-label">{{ t('recall.indexDimensions') }}</span>
          <span class="ttpr-recall-meta-val ttpr-mono">
            {{ stats.actualDimensions !== null ? `${stats.actualDimensions}d` : '—' }}
          </span>
        </div>
      </div>

      <!-- Coverage Bar -->
      <div class="ttpr-recall-coverage">
        <div class="ttpr-recall-coverage-head">
          <span>{{ t('recall.indexCoverage') }}</span>
          <span class="ttpr-mono">
            {{ stats.indexedUnique }} / {{ stats.uniqueEntries }} ({{ coveragePercent }}%)
          </span>
        </div>
        <div class="ttpr-recall-progress-track" role="progressbar" :aria-valuenow="coveragePercent" aria-valuemin="0" aria-valuemax="100">
          <div class="ttpr-recall-progress-fill" :style="{ width: `${coveragePercent}%` }" />
        </div>
      </div>

      <!-- Stats Grid -->
      <div class="ttpr-recall-stat-grid">
        <div class="ttpr-recall-stat-box">
          <span class="ttpr-recall-stat-label">{{ t('recall.indexLines') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">{{ stats.totalLogicalLines }}</strong>
        </div>

        <div class="ttpr-recall-stat-box">
          <span class="ttpr-recall-stat-label">{{ t('recall.indexUnique') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">{{ stats.uniqueEntries }}</strong>
        </div>

        <div class="ttpr-recall-stat-box" :class="{ 'is-warn': stats.pendingUnique > 0 }">
          <span class="ttpr-recall-stat-label">{{ t('recall.indexPending') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">{{ stats.pendingUnique }}</strong>
        </div>

        <div class="ttpr-recall-stat-box">
          <span class="ttpr-recall-stat-label">{{ t('recall.indexOtherBranch') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">{{ stats.otherBranchEntries }}</strong>
        </div>

        <div
          class="ttpr-recall-stat-box ttpr-recall-old-model-box"
          :class="{ 'is-warn': stats.oldModelEntries > 0 || stats.oldModelBuckets > 0 }"
        >
          <span class="ttpr-recall-stat-label">{{ t('recall.indexOldModel') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">
            {{
              t('recall.indexOldModelDetail', {
                entries: stats.oldModelEntries,
                buckets: stats.oldModelBuckets,
              })
            }}
          </strong>
        </div>

        <div class="ttpr-recall-stat-box">
          <span class="ttpr-recall-stat-label">{{ t('recall.indexSize') }}</span>
          <strong class="ttpr-recall-stat-num ttpr-mono">{{ formatBytes(stats.estimatedBytes) }}</strong>
        </div>
      </div>
    </template>

    <!-- Live Rebuild Progress -->
    <div
      v-if="progress.phase !== 'idle'"
      class="ttpr-recall-rebuild-box"
      :class="`is-${progress.phase}`"
      role="status"
    >
      <div class="ttpr-recall-rebuild-head">
        <span>{{ rebuildPhaseText }}</span>
        <span v-if="progress.totalUnique > 0" class="ttpr-mono">
          {{
            t('recall.rebuildProgressCount', {
              completed: progress.completedUnique,
              total: progress.totalUnique,
            })
          }}
        </span>
      </div>
      <div
        v-if="isRebuilding || progress.phase === 'done'"
        class="ttpr-recall-progress-track"
      >
        <div
          class="ttpr-recall-progress-fill"
          :style="{ width: `${rebuildPercent}%` }"
        />
      </div>
      <div v-if="progress.message" class="ttpr-recall-rebuild-msg">
        {{ progress.message }}
      </div>
    </div>

    <!-- Actions -->
    <div class="ttpr-recall-index-actions">
      <button
        type="button"
        class="ttpr-btn ttpr-recall-btn-primary ttpr-recall-rebuild-btn"
        :disabled="isRebuilding || clearing"
        @click="onStartRebuild(false)"
      >
        <Icon name="play" :size="12" />
        <span>{{ t('recall.indexRebuild') }}</span>
      </button>

      <button
        type="button"
        class="ttpr-btn ttpr-recall-btn-warn ttpr-recall-force-rebuild-btn"
        :disabled="isRebuilding || clearing"
        @click="onStartRebuild(true)"
      >
        <Icon name="refresh" :size="12" />
        <span>{{ t('recall.indexForceRebuild') }}</span>
      </button>

      <button
        v-if="isRebuilding"
        type="button"
        class="ttpr-btn ttpr-recall-btn-warn ttpr-recall-cancel-rebuild-btn"
        @click="recallUi.cancelRebuild()"
      >
        <Icon name="stop" :size="12" />
        <span>{{ t('recall.indexCancel') }}</span>
      </button>

      <button
        type="button"
        class="ttpr-btn ttpr-recall-clear-old-btn"
        :disabled="isRebuilding || clearing"
        @click="onClearScope('old-models')"
      >
        <Icon name="trash" :size="12" />
        <span>{{ t('recall.indexClearOld') }}</span>
      </button>

      <button
        type="button"
        class="ttpr-btn ttpr-recall-clear-chat-btn"
        :disabled="isRebuilding || clearing"
        @click="onClearScope('current-chat')"
      >
        <Icon name="trash" :size="12" />
        <span>{{ t('recall.indexClearChat') }}</span>
      </button>

      <button
        v-if="!confirmingClearAll"
        type="button"
        class="ttpr-btn ttpr-recall-btn-danger ttpr-recall-clear-all-btn"
        :disabled="isRebuilding || clearing"
        @click="confirmingClearAll = true"
      >
        <Icon name="trash" :size="12" />
        <span>{{ t('recall.indexClearAll') }}</span>
      </button>
    </div>

    <div class="ttpr-recall-field-hint ttpr-recall-force-rebuild-hint">
      {{ t('recall.indexForceRebuildHint') }}
    </div>

    <!-- Inline Confirm Bar for Clear All -->
    <div v-if="confirmingClearAll" class="ttpr-recall-confirm-bar" role="alert">
      <div class="ttpr-recall-confirm-text">
        <Icon name="alert" :size="14" />
        <span>{{ t('recall.indexConfirmClearAll') }}</span>
      </div>
      <div class="ttpr-recall-confirm-actions">
        <button
          type="button"
          class="ttpr-btn ttpr-recall-btn-danger ttpr-recall-confirm-clear-all-btn"
          :disabled="clearing"
          @click="onClearScope('all')"
        >
          {{ t('recall.indexConfirmYes') }}
        </button>
        <button
          type="button"
          class="ttpr-btn ttpr-btn-ghost"
          :disabled="clearing"
          @click="confirmingClearAll = false"
        >
          {{ t('recall.indexConfirmNo') }}
        </button>
      </div>
    </div>
  </section>
</template>
