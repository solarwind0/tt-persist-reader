<script setup lang="ts">
import { computed, inject, ref } from 'vue';
import {
  READER_THEMES,
  type DiffLayoutMode,
  type FontPairingMode,
  type MarkdownRendererMode,
  type ReaderThemeId,
  type SettingsStore,
} from '../host/settings-store';
import { useI18n } from '../i18n';
import type { MessageKey } from '../i18n/types';
import { RECALL_UI_KEY } from '../recall/contracts';
import type { ReaderController } from '../state/reader-controller';
import ToggleSwitch from './recall/ToggleSwitch.vue';

const props = defineProps<{
  controller: ReaderController;
  settings: SettingsStore;
}>();

const { t } = useI18n();
const recallUi = inject(RECALL_UI_KEY, null);
const expanded = ref(false);
const retryingRecallSave = ref(false);

const recallIndexSummary = computed(() => {
  const stats = recallUi?.indexStats.value;
  if (!stats) return t('recall.panelIndexEmpty');
  return t('recall.panelIndexSummary', {
    indexed: stats.indexedUnique,
    total: stats.uniqueEntries,
  });
});

function onToggleRecallEnabled(e: Event) {
  if (!recallUi) return;
  const checked = (e.target as HTMLInputElement).checked;
  void recallUi.updateSettings({ enabled: checked });
}

function onOpenRecallConsole() {
  if (!recallUi) return;
  void recallUi.openConsole();
}

async function onRetryRecallSave() {
  if (!recallUi || retryingRecallSave.value) return;
  retryingRecallSave.value = true;
  try {
    await recallUi.retrySaveSettings();
  } finally {
    retryingRecallSave.value = false;
  }
}

function themeName(id: ReaderThemeId): string {
  return t(`appearance.theme.${id}` as MessageKey);
}

function onToggleBubble(e: Event) {
  const checked = (e.target as HTMLInputElement).checked;
  void props.settings.update({ showFloatingBubble: checked });
}

function onThemeChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value as ReaderThemeId;
  void props.settings.update({ theme: val });
}

function onFontPairingChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value as FontPairingMode;
  void props.settings.update({ fontPairing: val });
}

function onRendererChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value as MarkdownRendererMode;
  void props.settings.update({ markdownRenderer: val });
}

function onDiffLayoutChange(e: Event) {
  const val = (e.target as HTMLSelectElement).value as DiffLayoutMode;
  props.controller.setDiffLayout(val);
}

function onFloorLimitChange(e: Event) {
  const val = Number((e.target as HTMLInputElement).value);
  if (!Number.isFinite(val)) return;
  void props.settings.update({ defaultFloorLimit: val });
  if (props.controller.isOpen.value || props.controller.floors.value.length > 0) {
    void props.controller.refresh({ resetWindow: true });
  }
}
</script>

<template>
  <div class="ttpr-settings-card inline-drawer" :data-ttpr-theme="settings.state.theme">
    <div
      class="inline-drawer-toggle inline-drawer-header ttpr-settings-header"
      role="button"
      tabindex="0"
      @click="expanded = !expanded"
      @keydown.enter.prevent="expanded = !expanded"
    >
      <b>{{ t('settings.title') }}</b>
      <div
        class="inline-drawer-icon fa-solid interactable"
        :class="expanded ? 'fa-circle-chevron-up up' : 'fa-circle-chevron-down down'"
      />
    </div>

    <div v-show="expanded" class="inline-drawer-content ttpr-settings-body">
      <div class="ttpr-setting-row">
        <button
          type="button"
          class="menu_button ttpr-settings-open-btn"
          @click="controller.open()"
        >
          {{ t('settings.openReader') }}
        </button>
      </div>

      <div class="ttpr-setting-field">
        <label>{{ t('appearance.themes') }}</label>
        <select
          class="text_pole"
          :value="settings.state.theme"
          @change="onThemeChange"
        >
          <option v-for="th in READER_THEMES" :key="th.id" :value="th.id">
            {{ themeName(th.id) }}
          </option>
        </select>
      </div>

      <div class="ttpr-setting-field">
        <label>{{ t('appearance.fontPairing') }}</label>
        <select
          class="text_pole"
          :value="settings.state.fontPairing"
          @change="onFontPairingChange"
        >
          <option value="theme">{{ t('appearance.font.theme') }}</option>
          <option value="editorial">{{ t('appearance.font.editorial') }}</option>
          <option value="serif">{{ t('appearance.font.serif') }}</option>
          <option value="sans">{{ t('appearance.font.sans') }}</option>
          <option value="system">{{ t('appearance.font.system') }}</option>
          <option value="host">{{ t('appearance.font.host') }}</option>
        </select>
      </div>

      <div class="ttpr-setting-switch-row">
        <ToggleSwitch
          size="md"
          :checked="settings.state.showFloatingBubble"
          :label="t('settings.showBubble')"
          @change="onToggleBubble"
        />
      </div>
      <div class="ttpr-setting-hint">{{ t('settings.showBubbleHint') }}</div>

      <div class="ttpr-setting-row">
        <button
          type="button"
          class="menu_button ttpr-settings-secondary-btn"
          @click="settings.resetBubblePosition()"
        >
          {{ t('settings.resetBubblePos') }}
        </button>
      </div>

      <div class="ttpr-setting-field">
        <label>{{ t('settings.renderer') }}</label>
        <select
          class="text_pole"
          :value="settings.state.markdownRenderer"
          @change="onRendererChange"
        >
          <option value="gfm">{{ t('settings.rendererGfm') }}</option>
          <option value="legacy">{{ t('settings.rendererLegacy') }}</option>
        </select>
        <div class="ttpr-setting-hint">{{ t('settings.rendererHint') }}</div>
      </div>

      <div class="ttpr-setting-field">
        <label>{{ t('settings.defaultDiffLayout') }}</label>
        <select
          class="text_pole"
          :value="settings.state.defaultDiffLayout"
          @change="onDiffLayoutChange"
        >
          <option value="unified">{{ t('diff.unified') }}</option>
          <option value="split">{{ t('diff.split') }}</option>
        </select>
      </div>

      <div class="ttpr-setting-field">
        <label>{{ t('settings.defaultFloors') }}</label>
        <input
          type="number"
          class="text_pole"
          min="5"
          max="50"
          :value="settings.state.defaultFloorLimit"
          @change="onFloorLimitChange"
        />
      </div>

      <div v-if="recallUi" class="ttpr-recall-settings-section">
        <div class="ttpr-recall-panel-head">
          <strong class="ttpr-recall-panel-title">{{ t('recall.panelTitle') }}</strong>
          <span
            class="ttpr-recall-panel-badge"
            :class="recallUi.toolRegistered.value ? 'is-ready' : 'is-off'"
          >
            {{
              recallUi.toolRegistered.value
                ? t('recall.panelToolReady')
                : t('recall.panelToolOff')
            }}
          </span>
        </div>

        <div class="ttpr-setting-switch-row is-hero">
          <ToggleSwitch
            size="lg"
            :checked="recallUi.settings.enabled"
            input-class="ttpr-recall-master-toggle"
            :label="t('recall.panelEnable')"
            @change="onToggleRecallEnabled"
          />
        </div>

        <div class="ttpr-setting-hint ttpr-recall-panel-coverage">
          {{ recallIndexSummary }}
        </div>

        <div
          v-if="recallUi.settingsSaveError.value"
          class="ttpr-setting-hint ttpr-recall-panel-error"
          role="alert"
        >
          <span>
            {{ t('recall.settingsSaveError', { message: recallUi.settingsSaveError.value }) }}
          </span>
          <button
            type="button"
            class="menu_button ttpr-recall-panel-retry-btn"
            :disabled="retryingRecallSave"
            @click="onRetryRecallSave"
          >
            {{
              retryingRecallSave
                ? t('recall.settingsRetryingSave')
                : t('recall.settingsRetrySave')
            }}
          </button>
        </div>

        <div class="ttpr-setting-row">
          <button
            type="button"
            class="menu_button ttpr-settings-open-btn ttpr-settings-recall-btn"
            @click="onOpenRecallConsole"
          >
            {{ t('recall.openConsole') }}
          </button>
        </div>

        <div class="ttpr-setting-hint">{{ t('recall.panelHint') }}</div>
      </div>

      <div class="ttpr-setting-hint ttpr-setting-storage-note">
        {{ t('settings.storageHint') }}
      </div>
    </div>
  </div>
</template>
