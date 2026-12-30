<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import {
  buildSplitRows,
  expandCollapsedSegment,
  type DiffRow,
  type SplitDiffRow,
} from '../core/diff';
import { shortId, type SwipeVersion } from '../core/versions';
import type { DiffLayoutMode } from '../host/settings-store';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
}>();

const { t } = useI18n();
const NARROW_DIFF_BREAKPOINT = 860;

const expandedFoldIds = ref<Set<string>>(new Set());
const isNarrowViewport = ref(
  typeof window !== 'undefined' ? window.innerWidth <= NARROW_DIFF_BREAKPOINT : false,
);

const diffState = computed(() => props.controller.diffState.value);
const result = computed(() => diffState.value.result);
const effectiveLayout = computed<DiffLayoutMode>(() =>
  isNarrowViewport.value ? 'unified' : props.controller.diffLayout.value,
);

const hasUnknownPresence = computed(
  () => diffState.value.basePresence === 'unknown' || diffState.value.targetPresence === 'unknown',
);

const isAddedOnly = computed(() => {
  if (hasUnknownPresence.value) return false;
  if (diffState.value.basePresence === 'absent' && diffState.value.targetPresence === 'present') {
    return true;
  }
  return !diffState.value.baseFile && Boolean(diffState.value.targetFile);
});

const isDeletedOnly = computed(() => {
  if (hasUnknownPresence.value) return false;
  if (diffState.value.basePresence === 'present' && diffState.value.targetPresence === 'absent') {
    return true;
  }
  return Boolean(diffState.value.baseFile) && !diffState.value.targetFile;
});

const trailingNewlineNotice = computed<string | null>(() => {
  const res = result.value;
  if (!res?.trailingNewlineChanged) return null;
  if (res.newEndsWithNewline && !res.oldEndsWithNewline) {
    return t('diff.trailingNewlineAdded');
  }
  if (!res.newEndsWithNewline && res.oldEndsWithNewline) {
    return t('diff.trailingNewlineRemoved');
  }
  return null;
});

const showDiffStats = computed(() => {
  if (diffState.value.status !== 'ready' || !result.value || result.value.tooLarge) return false;
  return !result.value.identical || result.value.addedCount > 0 || result.value.removedCount > 0;
});

type DisplayDiffSegment =
  | {
      kind: 'collapsed';
      id: string;
      hiddenCount: number;
    }
  | {
      kind: 'rows';
      id: string;
      rows: readonly DiffRow[];
      splitRows: readonly SplitDiffRow[];
    };

const displaySegments = computed<DisplayDiffSegment[]>(() => {
  const res = result.value;
  if (!res || res.tooLarge) return [];
  const expanded = expandedFoldIds.value;
  const needSplit = effectiveLayout.value === 'split';
  return res.segments.map((seg) => {
    if (seg.kind === 'collapsed' && !expanded.has(seg.id)) {
      return {
        kind: 'collapsed',
        id: seg.id,
        hiddenCount: seg.hiddenCount,
      };
    }
    const rows = seg.kind === 'hunk' ? seg.rows : expandCollapsedSegment(seg);
    return {
      kind: 'rows',
      id: seg.id,
      rows,
      splitRows: needSplit ? buildSplitRows(rows) : [],
    };
  });
});

watch(
  () =>
    `${props.controller.compareBaseId.value}::${props.controller.compareTargetId.value}::${props.controller.selectedFilePath.value}`,
  () => {
    expandedFoldIds.value = new Set();
  },
);

function onWindowResize() {
  isNarrowViewport.value = window.innerWidth <= NARROW_DIFF_BREAKPOINT;
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    onWindowResize();
    window.addEventListener('resize', onWindowResize);
  }
});

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', onWindowResize);
  }
});

function formatVersionOption(v: SwipeVersion): string {
  const floor = t('versions.floor', { n: v.messageIndex });
  const swipe = t('versions.swipe', { n: v.swipeIndex });
  return `${floor} · ${swipe} (${shortId(v.stateId, 6)})`;
}

function onBaseChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value || null;
  void props.controller.setComparePair(val, props.controller.compareTargetId.value);
}

function onTargetChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value || null;
  void props.controller.setComparePair(props.controller.compareBaseId.value, val);
}

function expandFold(id: string) {
  const next = new Set(expandedFoldIds.value);
  next.add(id);
  expandedFoldIds.value = next;
}

function expandAllFolds() {
  if (!result.value) return;
  const next = new Set(expandedFoldIds.value);
  for (const seg of result.value.segments) {
    if (seg.kind === 'collapsed') {
      next.add(seg.id);
    }
  }
  expandedFoldIds.value = next;
}

const hasCollapsedFolds = computed(() => {
  if (!result.value) return false;
  return result.value.segments.some(
    (s) => s.kind === 'collapsed' && !expandedFoldIds.value.has(s.id),
  );
});

function rowMarker(kind: DiffRow['kind']): string {
  if (kind === 'added') return '+';
  if (kind === 'removed') return '-';
  return ' ';
}
</script>

<template>
  <section class="ttpr-diff-shell">
    <!-- Version Pair Picker & Controls -->
    <div class="ttpr-diff-bar">
      <div class="ttpr-diff-selectors">
        <label class="ttpr-diff-select-wrap">
          <span class="ttpr-dim">{{ t('diff.baseLabel') }}</span>
          <select
            class="ttpr-select"
            :value="controller.compareBaseId.value ?? ''"
            @change="onBaseChange"
          >
            <option value="">—</option>
            <option
              v-for="v in controller.allVersions.value"
              :key="`base-${v.id}`"
              :value="v.id"
            >
              {{ formatVersionOption(v) }}
            </option>
          </select>
        </label>

        <button
          type="button"
          class="ttpr-chip-btn"
          :title="t('diff.swap')"
          @click="controller.swapCompareVersions()"
        >
          <Icon name="swap" :size="12" />
          <span>{{ t('diff.swap') }}</span>
        </button>

        <label class="ttpr-diff-select-wrap">
          <span class="ttpr-dim">{{ t('diff.targetLabel') }}</span>
          <select
            class="ttpr-select"
            :value="controller.compareTargetId.value ?? ''"
            @change="onTargetChange"
          >
            <option value="">—</option>
            <option
              v-for="v in controller.allVersions.value"
              :key="`target-${v.id}`"
              :value="v.id"
            >
              {{ formatVersionOption(v) }}
            </option>
          </select>
        </label>
      </div>

      <div class="ttpr-diff-actions">
        <span
          v-if="showDiffStats && result"
          class="ttpr-diff-stat-group"
        >
          <span class="ttpr-stat-add">{{ t('diff.addedLines', { n: result.addedCount }) }}</span>
          <span class="ttpr-stat-del">{{ t('diff.removedLines', { n: result.removedCount }) }}</span>
        </span>

        <div class="ttpr-segmented">
          <button
            type="button"
            class="ttpr-seg-btn"
            :class="{ 'is-active': effectiveLayout === 'unified' }"
            @click="controller.setDiffLayout('unified')"
          >
            {{ t('diff.unified') }}
          </button>
          <button
            v-if="!isNarrowViewport"
            type="button"
            class="ttpr-seg-btn ttpr-split-toggle"
            :class="{ 'is-active': effectiveLayout === 'split' }"
            @click="controller.setDiffLayout('split')"
          >
            {{ t('diff.split') }}
          </button>
        </div>

        <button
          type="button"
          class="ttpr-chip-btn"
          @click="controller.exitCompareMode()"
        >
          {{ t('diff.backToRead') }}
        </button>
      </div>
    </div>

    <!-- File Header Bar inside Diff -->
    <div v-if="controller.selectedFilePath.value" class="ttpr-diff-file-bar">
      <span class="ttpr-mono">{{ controller.selectedFilePath.value }}</span>
      <div class="ttpr-diff-file-right">
        <span
          v-if="result && result.skippedCommonLines > 50 && !result.identical"
          class="ttpr-dim ttpr-small-text"
        >
          {{ t('diff.fastPathHint', { n: result.skippedCommonLines }) }}
        </span>
        <button
          v-if="hasCollapsedFolds"
          type="button"
          class="ttpr-chip-btn"
          @click="expandAllFolds"
        >
          {{ t('diff.expandAllHidden') }}
        </button>
      </div>
    </div>

    <!-- Diff Body -->
    <div class="ttpr-diff-scroll">
      <div v-if="diffState.status === 'idle'" class="ttpr-empty-state">
        {{ t('diff.selectFile') }}
      </div>

      <div v-else-if="diffState.status === 'need_pair'" class="ttpr-empty-state">
        {{ t('diff.selectTwoVersions') }}
      </div>

      <div v-else-if="diffState.status === 'loading'" class="ttpr-empty-state">
        {{ t('app.loading') }}
      </div>

      <div v-else-if="diffState.status === 'unavailable'" class="ttpr-empty-state">
        {{ t('diff.contentUnavailable') }}
      </div>

      <div v-else-if="diffState.status === 'both_missing'" class="ttpr-empty-state">
        {{ t('diff.bothMissing') }}
      </div>

      <div v-else-if="diffState.status === 'error'" class="ttpr-empty-state ttpr-error-text">
        {{ t('reader.readError', { message: diffState.errorMessage ?? '' }) }}
      </div>

      <template v-else-if="diffState.status === 'ready' && result">
        <div v-if="hasUnknownPresence" class="ttpr-inline-banner is-warning">
          {{ t('diff.unknownPresence') }}
        </div>
        <div v-else-if="isAddedOnly" class="ttpr-inline-banner is-added">
          {{ t('diff.fileAddedOnly') }}
        </div>
        <div v-else-if="isDeletedOnly" class="ttpr-inline-banner is-deleted">
          {{ t('diff.fileDeletedOnly') }}
        </div>

        <div v-if="result.lineEndingOnlyChanged" class="ttpr-inline-banner is-info">
          {{ t('diff.lineEndingOnly') }}
        </div>
        <div v-if="trailingNewlineNotice" class="ttpr-inline-banner is-info">
          {{ trailingNewlineNotice }}
        </div>

        <div v-if="result.tooLarge" class="ttpr-empty-state">
          <p>
            {{
              t('diff.tooLargeNotice', {
                lines: result.middleLines,
                kb: Math.max(1, Math.round(result.middleChars / 1024)),
              })
            }}
          </p>
          <button
            type="button"
            class="ttpr-btn"
            @click="controller.forceComputeDiff()"
          >
            {{ t('diff.diffForce') }}
          </button>
        </div>

        <!-- Existence change / metadata-only diff with 0 line hunks must NOT display diff.identical -->
        <template
          v-else-if="
            (isAddedOnly ||
              isDeletedOnly ||
              (hasUnknownPresence && (!diffState.baseFile || !diffState.targetFile)) ||
              result.lineEndingOnlyChanged ||
              Boolean(trailingNewlineNotice)) &&
            displaySegments.length === 0
          "
        />

        <div v-else-if="result.identical" class="ttpr-empty-state">
          {{ t('diff.identical') }}
        </div>

        <!-- Unified Diff View -->
        <div v-else-if="effectiveLayout === 'unified'" class="ttpr-diff-table ttpr-diff-unified">
          <template v-for="seg in displaySegments" :key="seg.id">
            <div v-if="seg.kind === 'collapsed'" class="ttpr-diff-fold">
              <button type="button" class="ttpr-fold-btn" @click="expandFold(seg.id)">
                {{ t('diff.expandHidden', { n: seg.hiddenCount }) }}
              </button>
            </div>

            <div v-else class="ttpr-diff-hunk">
              <div
                v-for="(row, rIdx) in seg.rows"
                :key="`${seg.id}-${rIdx}`"
                class="ttpr-diff-row"
                :class="`is-${row.kind}`"
              >
                <span class="ttpr-ln">{{ row.oldLine ?? '' }}</span>
                <span class="ttpr-ln">{{ row.newLine ?? '' }}</span>
                <span class="ttpr-sign">{{ rowMarker(row.kind) }}</span>
                <span class="ttpr-code-line">
                  <template v-if="row.inlineTokens">
                    <span
                      v-for="(tok, tIdx) in row.inlineTokens"
                      :key="tIdx"
                      :class="tok.kind !== 'same' ? `ttpr-tok-${tok.kind}` : ''"
                    >{{ tok.text }}</span>
                  </template>
                  <template v-else>{{ row.text }}</template>
                </span>
              </div>
            </div>
          </template>
        </div>

        <!-- Split (Side-by-Side) Diff View -->
        <div v-else class="ttpr-diff-table ttpr-diff-split">
          <template v-for="seg in displaySegments" :key="seg.id">
            <div v-if="seg.kind === 'collapsed'" class="ttpr-diff-fold">
              <button type="button" class="ttpr-fold-btn" @click="expandFold(seg.id)">
                {{ t('diff.expandHidden', { n: seg.hiddenCount }) }}
              </button>
            </div>

            <div v-else class="ttpr-diff-hunk">
              <div
                v-for="(pair, rIdx) in seg.splitRows"
                :key="`${seg.id}-sp-${rIdx}`"
                class="ttpr-split-row"
              >
                <div
                  class="ttpr-split-cell"
                  :class="pair.left ? `is-${pair.left.kind}` : 'is-empty'"
                >
                  <span class="ttpr-ln">{{ pair.left?.oldLine ?? '' }}</span>
                  <span class="ttpr-sign">{{ pair.left ? rowMarker(pair.left.kind) : '' }}</span>
                  <span class="ttpr-code-line">
                    <template v-if="pair.left?.inlineTokens">
                      <span
                        v-for="(tok, tIdx) in pair.left.inlineTokens"
                        :key="tIdx"
                        :class="tok.kind !== 'same' ? `ttpr-tok-${tok.kind}` : ''"
                      >{{ tok.text }}</span>
                    </template>
                    <template v-else>{{ pair.left?.text ?? '' }}</template>
                  </span>
                </div>

                <div
                  class="ttpr-split-cell"
                  :class="pair.right ? `is-${pair.right.kind}` : 'is-empty'"
                >
                  <span class="ttpr-ln">{{ pair.right?.newLine ?? '' }}</span>
                  <span class="ttpr-sign">{{ pair.right ? rowMarker(pair.right.kind) : '' }}</span>
                  <span class="ttpr-code-line">
                    <template v-if="pair.right?.inlineTokens">
                      <span
                        v-for="(tok, tIdx) in pair.right.inlineTokens"
                        :key="tIdx"
                        :class="tok.kind !== 'same' ? `ttpr-tok-${tok.kind}` : ''"
                      >{{ tok.text }}</span>
                    </template>
                    <template v-else>{{ pair.right?.text ?? '' }}</template>
                  </span>
                </div>
              </div>
            </div>
          </template>
        </div>
      </template>
    </div>
  </section>
</template>
