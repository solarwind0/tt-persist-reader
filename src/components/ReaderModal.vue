<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { shortId } from '../core/versions';
import { READER_THEMES, type SettingsStore } from '../host/settings-store';
import { useI18n } from '../i18n';
import type { MessageKey } from '../i18n/types';
import type { ReaderController } from '../state/reader-controller';
import AppearancePopover from './AppearancePopover.vue';
import DiffViewer from './DiffViewer.vue';
import FileTree from './FileTree.vue';
import Icon from './Icon.vue';
import MarkdownReader from './MarkdownReader.vue';
import VersionList from './VersionList.vue';

const props = defineProps<{
  controller: ReaderController;
  settings: SettingsStore;
}>();

const { t } = useI18n();
const showAppearance = ref(false);
const showMetaInfo = ref(false);
const appearanceWrapEl = ref<HTMLElement | null>(null);
const metaWrapEl = ref<HTMLElement | null>(null);

const activeVersion = computed(() => props.controller.selectedVersion.value);

const activeThemeObj = computed(
  () => READER_THEMES.find((x) => x.id === props.settings.state.theme) ?? READER_THEMES[0],
);

const activeThemeLabel = computed(() =>
  t(`appearance.theme.${activeThemeObj.value.id}` as MessageKey),
);

const shortSelectedPath = computed(() => {
  const p = props.controller.selectedFilePath.value;
  if (!p) return '';
  return p.startsWith('persist/') ? p.slice('persist/'.length) : p;
});

function toggleFocusMode() {
  void props.settings.update({ focusMode: !props.settings.state.focusMode });
}

function onKeyDown(e: KeyboardEvent) {
  if (!props.controller.isOpen.value) return;
  if (e.key === 'Escape') {
    if (showAppearance.value) {
      showAppearance.value = false;
    } else if (showMetaInfo.value) {
      showMetaInfo.value = false;
    } else {
      props.controller.close();
    }
  }
}

function onDocumentPointerDown(e: MouseEvent) {
  const target = e.target as Node | null;
  if (showAppearance.value && appearanceWrapEl.value && target && !appearanceWrapEl.value.contains(target)) {
    showAppearance.value = false;
  }
  if (showMetaInfo.value && metaWrapEl.value && target && !metaWrapEl.value.contains(target)) {
    showMetaInfo.value = false;
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
  document.addEventListener('pointerdown', onDocumentPointerDown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown);
  document.removeEventListener('pointerdown', onDocumentPointerDown);
});
</script>

<template>
  <div
    v-if="controller.isOpen.value"
    class="ttpr-backdrop"
    role="dialog"
    aria-modal="true"
    :aria-label="t('app.title')"
    @click.self="controller.close()"
  >
    <div class="ttpr-modal">
      <!-- Calm Editorial Masthead -->
      <header class="ttpr-header">
        <div class="ttpr-header-left">
          <button
            v-if="controller.floors.value.length > 0"
            type="button"
            class="ttpr-ghost-icon-btn ttpr-focus-toggle"
            :class="{ 'is-active': settings.state.focusMode }"
            :title="settings.state.focusMode ? t('appearance.focusExit') : t('appearance.focusEnter')"
            @click="toggleFocusMode"
          >
            <Icon name="panel-left" :size="16" />
          </button>

          <span class="ttpr-brand-mark" aria-hidden="true">
            <Icon name="book" :size="16" />
          </span>

          <div class="ttpr-breadcrumb">
            <span class="ttpr-brand-name">{{ t('app.title') }}</span>
            <template v-if="activeVersion">
              <span class="ttpr-crumb-sep">/</span>
              <span class="ttpr-crumb-floor">
                {{ t('versions.floor', { n: activeVersion.messageIndex }) }}
              </span>
              <template v-if="shortSelectedPath">
                <span class="ttpr-crumb-sep">/</span>
                <span class="ttpr-crumb-file" :title="controller.selectedFilePath.value ?? ''">
                  {{ shortSelectedPath }}
                </span>
              </template>
            </template>
          </div>

          <!-- Compact Snapshot Metadata Popover -->
          <div v-if="activeVersion" ref="metaWrapEl" class="ttpr-popover-anchor">
            <button
              type="button"
              class="ttpr-meta-trigger"
              :class="{ 'is-active': showMetaInfo }"
              :title="t('appearance.metaDetails')"
              @click="showMetaInfo = !showMetaInfo"
            >
              <Icon name="info" :size="13" />
              <span class="ttpr-mono">{{ shortId(activeVersion.stateId, 7) }}</span>
            </button>

            <div v-if="showMetaInfo" class="ttpr-popover ttpr-meta-popover">
              <div class="ttpr-popover-title">{{ t('appearance.metaDetails') }}</div>
              <dl class="ttpr-meta-dl">
                <dt>{{ t('versions.floor', { n: activeVersion.messageIndex }) }}</dt>
                <dd>{{ t('versions.swipe', { n: activeVersion.swipeIndex }) }}</dd>
                <dt>{{ t('meta.stateId') }}</dt>
                <dd class="ttpr-mono">{{ activeVersion.stateId }}</dd>
                <dt>{{ t('meta.baseId') }}</dt>
                <dd class="ttpr-mono">{{ activeVersion.baseStateId ?? t('meta.rootState') }}</dd>
                <dt>{{ t('meta.runId') }}</dt>
                <dd class="ttpr-mono">{{ activeVersion.runId }}</dd>
                <dt>{{ t('meta.changeCount') }}</dt>
                <dd>{{ activeVersion.changeCount }}</dd>
              </dl>
            </div>
          </div>
        </div>

        <!-- Center Mode Segmented Control -->
        <div class="ttpr-header-center">
          <div class="ttpr-segmented">
            <button
              type="button"
              class="ttpr-seg-btn"
              :class="{ 'is-active': controller.viewMode.value === 'rendered' }"
              @click="controller.setViewMode('rendered')"
            >
              <Icon name="eye" :size="13" />
              <span>{{ t('reader.modeRendered') }}</span>
            </button>
            <button
              type="button"
              class="ttpr-seg-btn"
              :class="{ 'is-active': controller.viewMode.value === 'raw' }"
              @click="controller.setViewMode('raw')"
            >
              <Icon name="code" :size="13" />
              <span>{{ t('reader.modeRaw') }}</span>
            </button>
            <button
              type="button"
              class="ttpr-seg-btn"
              :class="{ 'is-active': controller.viewMode.value === 'diff' }"
              @click="controller.setViewMode('diff')"
            >
              <Icon name="diff" :size="13" />
              <span>{{ t('reader.modeDiff') }}</span>
            </button>
          </div>
        </div>

        <!-- Right Controls: Appearance Popover, Refresh, Close -->
        <div class="ttpr-header-right">
          <div ref="appearanceWrapEl" class="ttpr-popover-anchor">
            <button
              type="button"
              class="ttpr-appearance-btn"
              :class="{ 'is-active': showAppearance }"
              :title="t('appearance.title')"
              @click="showAppearance = !showAppearance"
            >
              <span
                class="ttpr-theme-dot"
                :style="{
                  background: activeThemeObj.swatches.canvas,
                  borderColor: activeThemeObj.swatches.accent,
                }"
              />
              <span class="ttpr-appearance-label">{{ activeThemeLabel }}</span>
              <Icon name="chevron-down" :size="12" />
            </button>

            <AppearancePopover
              v-if="showAppearance"
              :settings="settings"
              @close="showAppearance = false"
            />
          </div>

          <button
            type="button"
            class="ttpr-ghost-icon-btn"
            :class="{ 'is-spinning': controller.loading.value }"
            :title="t('app.refresh')"
            :disabled="controller.loading.value"
            @click="controller.refresh()"
          >
            <Icon name="refresh" :size="15" />
          </button>

          <button
            type="button"
            class="ttpr-ghost-icon-btn"
            :title="t('app.close')"
            @click="controller.close()"
          >
            <Icon name="close" :size="16" />
          </button>
        </div>
      </header>

      <!-- Running & New Version Status Banners -->
      <div v-if="controller.isAgentRunning.value" class="ttpr-banner is-running">
        <span class="ttpr-pulse-dot" />
        <span>{{ t('app.runningBanner') }}</span>
      </div>

      <div v-if="controller.hasNewVersionNotice.value" class="ttpr-banner is-new">
        <span>{{ t('app.newVersionBanner') }}</span>
        <div class="ttpr-banner-actions">
          <button
            type="button"
            class="ttpr-chip-btn is-accent"
            @click="controller.switchToLatestVersion()"
          >
            {{ t('app.switchToLatest') }}
          </button>
          <button
            type="button"
            class="ttpr-chip-btn"
            @click="controller.dismissNewVersionNotice()"
          >
            {{ t('app.dismiss') }}
          </button>
        </div>
      </div>

      <!-- Mobile Tab Switcher -->
      <nav v-if="controller.floors.value.length > 0" class="ttpr-mobile-tabs">
        <button
          type="button"
          class="ttpr-mobile-tab"
          :class="{ 'is-active': controller.mobileTab.value === 'versions' }"
          @click="controller.mobileTab.value = 'versions'"
        >
          {{ t('mobile.tabVersions') }} ({{ controller.floors.value.length }})
        </button>
        <button
          type="button"
          class="ttpr-mobile-tab"
          :class="{ 'is-active': controller.mobileTab.value === 'files' }"
          @click="controller.mobileTab.value = 'files'"
        >
          {{ t('mobile.tabFiles') }}
        </button>
        <button
          type="button"
          class="ttpr-mobile-tab"
          :class="{ 'is-active': controller.mobileTab.value === 'content' }"
          @click="controller.mobileTab.value = 'content'"
        >
          {{ t('mobile.tabContent') }}
        </button>
      </nav>

      <!-- Main Body -->
      <div class="ttpr-body">
        <div v-if="!controller.hostAvailable.value" class="ttpr-empty-state">
          {{ t('app.noHost') }}
        </div>

        <div v-else-if="!controller.hasChat.value && !controller.loading.value" class="ttpr-empty-state">
          {{ t('app.noChat') }}
        </div>

        <div v-else-if="controller.loading.value && controller.floors.value.length === 0" class="ttpr-empty-state">
          {{ t('app.loading') }}
        </div>

        <div v-else-if="controller.globalError.value && controller.floors.value.length === 0" class="ttpr-empty-state ttpr-error-text">
          {{ controller.globalError.value }}
        </div>

        <div v-else-if="controller.floors.value.length === 0" class="ttpr-empty-state">
          <Icon name="book" :size="28" class="ttpr-empty-icon" />
          <p class="ttpr-empty-title">{{ t('app.emptyVersions') }}</p>
          <p class="ttpr-dim ttpr-empty-sub">{{ t('app.emptyVersionsHint') }}</p>
        </div>

        <div
          v-else
          class="ttpr-workspace"
          :class="{ 'is-focus': settings.state.focusMode }"
          :data-mobile-tab="controller.mobileTab.value"
        >
          <VersionList :controller="controller" />
          <FileTree :controller="controller" />
          <main class="ttpr-content-pane">
            <DiffViewer v-if="controller.viewMode.value === 'diff'" :controller="controller" />
            <MarkdownReader v-else :controller="controller" :settings="settings" />
          </main>
        </div>
      </div>

      <!-- Quiet Status Footer -->
      <footer class="ttpr-footer">
        <span class="ttpr-dim">{{ t('app.pruneHint') }}</span>
        <span v-if="controller.toastMessage.value" class="ttpr-toast">
          {{ controller.toastMessage.value }}
        </span>
      </footer>
    </div>
  </div>
</template>
