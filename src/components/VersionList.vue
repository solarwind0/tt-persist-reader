<script setup lang="ts">
import { ref } from 'vue';
import { shortId, type FloorEntry, type SwipeVersion } from '../core/versions';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
}>();

const { t } = useI18n();
const expandedFloors = ref<Set<number>>(new Set());

function isFloorExpanded(messageIndex: number): boolean {
  return expandedFloors.value.has(messageIndex);
}

function toggleFloorSwipes(messageIndex: number): void {
  const next = new Set(expandedFloors.value);
  if (next.has(messageIndex)) {
    next.delete(messageIndex);
  } else {
    next.add(messageIndex);
  }
  expandedFloors.value = next;
}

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

function onSelectVersion(version: SwipeVersion): void {
  void props.controller.selectVersion(version.id);
}

function onCompareParent(version: SwipeVersion): void {
  void props.controller.compareWithParent(version.id);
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
        v-for="floor in controller.floors.value"
        :key="floor.messageIndex"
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
          @keydown.enter.prevent="onSelectVersion(primaryVersion(floor)!)"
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
              @click.stop="onCompareParent(primaryVersion(floor)!)"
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
            @click="toggleFloorSwipes(floor.messageIndex)"
          >
            <Icon :name="isFloorExpanded(floor.messageIndex) ? 'chevron-down' : 'chevron-right'" :size="12" />
            <span>
              {{
                isFloorExpanded(floor.messageIndex)
                  ? t('versions.hideSwipes')
                  : t('versions.moreSwipes', { n: floor.swipes.length })
              }}
            </span>
          </button>

          <div v-if="isFloorExpanded(floor.messageIndex)" class="ttpr-swipe-list">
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
              @keydown.enter.prevent="onSelectVersion(sw)"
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
                  @click.stop="onCompareParent(sw)"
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
