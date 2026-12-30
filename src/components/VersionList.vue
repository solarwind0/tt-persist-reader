<script setup lang="ts">
import { ref, watch } from 'vue';
import { findParentVersion, shortId, type FloorEntry, type SwipeVersion } from '../core/versions';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
}>();

const { t } = useI18n();
const expandedFloors = ref<Set<string>>(new Set());
const loadingParentId = ref<string | null>(null);

function floorKey(floor: FloorEntry): string {
  return floor.activeVersion?.runId ?? floor.swipes[0]?.runId ?? String(floor.messageIndex);
}

function isFloorExpanded(floor: FloorEntry): boolean {
  return expandedFloors.value.has(floorKey(floor));
}

function toggleFloorSwipes(floor: FloorEntry): void {
  const key = floorKey(floor);
  const next = new Set(expandedFloors.value);
  if (next.has(key)) {
    next.delete(key);
  } else {
    next.add(key);
  }
  expandedFloors.value = next;
}

watch(
  () => props.controller.chatEpoch?.value,
  () => {
    expandedFloors.value = new Set();
    loadingParentId.value = null;
  },
);

function isSelected(version: SwipeVersion | null): boolean {
  if (!version) return false;
  if (props.controller.viewMode.value === 'diff') {
    return (
      props.controller.compareTargetId.value === version.id ||
      props.controller.compareBaseId.value === version.id
    );
  }
  return props.controller.selectedVersionId.value === version.id;
}

function getCompareRole(version: SwipeVersion): 'base' | 'target' | null {
  if (props.controller.viewMode.value !== 'diff') return null;
  if (props.controller.compareTargetId.value === version.id) return 'target';
  if (props.controller.compareBaseId.value === version.id) return 'base';
  return null;
}

function isParentLoaded(version: SwipeVersion): boolean {
  return findParentVersion(version, props.controller.floors.value) !== null;
}

function onSelectVersion(version: SwipeVersion): void {
  props.controller.mobileTab.value = props.controller.viewMode.value === 'diff' ? 'content' : 'files';
  void props.controller.selectVersion(version.id);
}

async function onCompareParent(version: SwipeVersion): Promise<void> {
  if (loadingParentId.value === version.id) return;

  if (isParentLoaded(version)) {
    props.controller.mobileTab.value = 'content';
    await props.controller.compareWithParent(version.id);
    return;
  }

  if (typeof props.controller.loadParentVersion === 'function') {
    loadingParentId.value = version.id;
    try {
      const res = await props.controller.loadParentVersion(version.id);
      if (res.kind === 'found') {
        props.controller.mobileTab.value = 'content';
        await props.controller.compareWithParent(version.id);
      } else if (res.kind === 'not_loaded') {
        props.controller.showToast(t('versions.parentNotLoaded'));
      } else if (res.kind === 'unavailable') {
        props.controller.showToast(t('versions.parentUnavailable'));
      } else if (res.kind === 'root') {
        props.controller.showToast(t('versions.noParent'));
      }
    } finally {
      if (loadingParentId.value === version.id) {
        loadingParentId.value = null;
      }
    }
    return;
  }

  props.controller.mobileTab.value = 'content';
  await props.controller.compareWithParent(version.id);
}

async function onLoadSelectedParent(): Promise<void> {
  const token = props.controller.selectedVersionId.value ?? '__selected__';
  if (loadingParentId.value) return;
  loadingParentId.value = token;
  try {
    const res = await props.controller.loadParentVersion();
    if (res.kind === 'found') {
      if (props.controller.viewMode.value === 'diff') {
        await props.controller.compareWithParent();
      }
    } else if (res.kind === 'not_loaded') {
      props.controller.showToast(t('versions.parentNotLoaded'));
    } else if (res.kind === 'unavailable') {
      props.controller.showToast(t('versions.parentUnavailable'));
    }
  } finally {
    if (loadingParentId.value === token) {
      loadingParentId.value = null;
    }
  }
}

function primaryVersion(floor: FloorEntry): SwipeVersion | null {
  return floor.activeVersion ?? floor.swipes[0] ?? null;
}
</script>

<template>
  <aside class="ttpr-pane ttpr-versions-pane">
    <div class="ttpr-pane-header">
      <span class="ttpr-pane-title">
        <Icon name="layers" :size="13" />
        <span>{{ t('versions.title') }}</span>
      </span>
      <span class="ttpr-pane-count">{{ controller.floors.value.length }}</span>
    </div>

    <div class="ttpr-pane-scroll">
      <div v-if="controller.hasColdSwipesAny.value" class="ttpr-inline-hint">
        {{ t('versions.coldSwipeHint') }}
      </div>

      <div
        v-if="controller.selectedVersion.value && controller.parentResolution?.value.kind === 'not_loaded'"
        class="ttpr-inline-hint ttpr-parent-hint"
      >
        <span>{{ t('versions.parentNotLoaded') }}</span>
        <button
          type="button"
          class="ttpr-chip-btn ttpr-load-parent-btn"
          :disabled="loadingParentId !== null || controller.loadingEarlier.value"
          @click="onLoadSelectedParent"
        >
          {{ loadingParentId !== null ? t('versions.loadingEarlier') : t('versions.loadParent') }}
        </button>
      </div>
      <div
        v-else-if="controller.selectedVersion.value && controller.parentResolution?.value.kind === 'unavailable'"
        class="ttpr-inline-hint is-warning ttpr-parent-hint"
      >
        {{ t('versions.parentUnavailable') }}
      </div>

      <div
        v-for="floor in controller.floors.value"
        :key="floorKey(floor)"
        class="ttpr-floor-group"
      >
        <div
          v-if="primaryVersion(floor)"
          class="ttpr-version-row"
          :class="{
            'is-selected': isSelected(primaryVersion(floor)),
            'is-compare-base': getCompareRole(primaryVersion(floor)!) === 'base',
            'is-compare-target': getCompareRole(primaryVersion(floor)!) === 'target',
          }"
          role="button"
          tabindex="0"
          @click="onSelectVersion(primaryVersion(floor)!)"
          @keydown.enter.self.prevent="onSelectVersion(primaryVersion(floor)!)"
          @keydown.space.self.prevent="onSelectVersion(primaryVersion(floor)!)"
        >
          <div class="ttpr-version-top">
            <span class="ttpr-floor-label">
              {{ t('versions.floor', { n: floor.messageIndex }) }}
            </span>
            <div class="ttpr-version-badges">
              <span
                v-if="primaryVersion(floor)!.id === controller.latestStableVersionId.value"
                class="ttpr-pill ttpr-pill-accent"
              >
                {{ t('versions.latest') }}
              </span>
              <span
                v-if="getCompareRole(primaryVersion(floor)!) === 'base'"
                class="ttpr-pill ttpr-pill-base"
              >
                BASE
              </span>
              <span
                v-else-if="getCompareRole(primaryVersion(floor)!) === 'target'"
                class="ttpr-pill ttpr-pill-target"
              >
                NEW
              </span>
            </div>
          </div>

          <div v-if="floor.previewSnippet" class="ttpr-version-snippet">
            {{ floor.previewSnippet }}
          </div>

          <div class="ttpr-version-foot">
            <span class="ttpr-change-tag" :class="{ 'has-changes': primaryVersion(floor)!.changeCount > 0 }">
              {{
                primaryVersion(floor)!.changeCount > 0
                  ? t('versions.changes', { n: primaryVersion(floor)!.changeCount })
                  : t('versions.noChanges')
              }}
            </span>
            <button
              v-if="primaryVersion(floor)!.baseStateId"
              type="button"
              class="ttpr-compare-quick"
              :title="t('versions.compareParent')"
              :disabled="loadingParentId === primaryVersion(floor)!.id"
              @click.stop="onCompareParent(primaryVersion(floor)!)"
              @keydown.enter.stop
            >
              <Icon name="diff" :size="12" />
              <span>{{ t('reader.modeDiff') }}</span>
            </button>
          </div>
        </div>

        <!-- Expandable multi-swipe switcher -->
        <div v-if="floor.swipes.length > 1" class="ttpr-swipes-wrap">
          <button
            type="button"
            class="ttpr-swipe-toggle"
            @click="toggleFloorSwipes(floor)"
          >
            <Icon :name="isFloorExpanded(floor) ? 'chevron-down' : 'chevron-right'" :size="12" />
            <span>
              {{
                isFloorExpanded(floor)
                  ? t('versions.hideSwipes')
                  : t('versions.moreSwipes', { n: floor.swipes.length })
              }}
            </span>
          </button>

          <div v-if="isFloorExpanded(floor)" class="ttpr-swipe-list">
            <div
              v-for="sw in floor.swipes"
              :key="sw.id"
              class="ttpr-swipe-item"
              :class="{
                'is-selected': isSelected(sw),
                'is-compare-base': getCompareRole(sw) === 'base',
                'is-compare-target': getCompareRole(sw) === 'target',
              }"
              role="button"
              tabindex="0"
              @click="onSelectVersion(sw)"
              @keydown.enter.self.prevent="onSelectVersion(sw)"
              @keydown.space.self.prevent="onSelectVersion(sw)"
            >
              <div class="ttpr-swipe-row">
                <span class="ttpr-mono">{{ t('versions.swipe', { n: sw.swipeIndex }) }}</span>
                <span v-if="sw.isActiveSwipe" class="ttpr-pill">{{ t('versions.activeSwipe') }}</span>
                <span class="ttpr-dim ttpr-mono">{{ shortId(sw.stateId, 6) }}</span>
              </div>
              <div class="ttpr-swipe-row">
                <span class="ttpr-change-tag" :class="{ 'has-changes': sw.changeCount > 0 }">
                  {{
                    sw.changeCount > 0
                      ? t('versions.changes', { n: sw.changeCount })
                      : t('versions.noChanges')
                  }}
                </span>
                <button
                  v-if="sw.baseStateId"
                  type="button"
                  class="ttpr-compare-quick"
                  :disabled="loadingParentId === sw.id"
                  @click.stop="onCompareParent(sw)"
                  @keydown.enter.stop
                >
                  <Icon name="diff" :size="11" />
                  <span>{{ t('reader.modeDiff') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="ttpr-load-more">
        <button
          v-if="controller.hasMoreHistory.value"
          type="button"
          class="ttpr-btn ttpr-btn-block"
          :disabled="controller.loadingEarlier.value"
          @click="controller.loadEarlierFloors()"
        >
          {{ controller.loadingEarlier.value ? t('versions.loadingEarlier') : t('versions.loadEarlier') }}
        </button>
        <div v-else-if="controller.floors.value.length > 0" class="ttpr-dim ttpr-center-note">
          {{ t('versions.allLoaded') }}
        </div>
      </div>
    </div>
  </aside>
</template>
