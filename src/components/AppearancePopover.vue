<script setup lang="ts">
import { computed } from 'vue';
import {
  READER_THEMES,
  type FontPairingMode,
  type MarkdownRendererMode,
  type ReaderThemeId,
  type ReadingWidthMode,
  type SettingsStore,
} from '../host/settings-store';
import { useI18n } from '../i18n';
import type { MessageKey } from '../i18n/types';
import Icon from './Icon.vue';

const props = defineProps<{
  settings: SettingsStore;
}>();

const emit = defineEmits<{
  close: [];
}>();

const { t } = useI18n();

const fontPairings: FontPairingMode[] = ['theme', 'editorial', 'serif', 'sans', 'system', 'host'];
const widthModes: ReadingWidthMode[] = ['narrow', 'comfortable', 'wide'];

const effectiveFontHint = computed(() => {
  const mode = props.settings.state.fontPairing;
  if (mode !== 'theme') {
    return t(`appearance.fontHint.${mode}` as MessageKey);
  }
  const theme = props.settings.state.theme;
  if (theme === 'parchment') return t('appearance.fontHint.serif');
  if (theme === 'notion' || theme === 'obsidian') return t('appearance.fontHint.sans');
  return t('appearance.fontHint.editorial');
});

function themeName(id: ReaderThemeId): string {
  return t(`appearance.theme.${id}` as MessageKey);
}

function themeDesc(id: ReaderThemeId): string {
  return t(`appearance.theme.${id}.desc` as MessageKey);
}

function fontLabel(mode: FontPairingMode): string {
  return t(`appearance.font.${mode}` as MessageKey);
}

function widthLabel(mode: ReadingWidthMode): string {
  return t(`appearance.width.${mode}` as MessageKey);
}

function selectTheme(id: ReaderThemeId) {
  void props.settings.update({ theme: id });
}

function selectFont(mode: FontPairingMode) {
  void props.settings.update({ fontPairing: mode });
}

function selectWidth(mode: ReadingWidthMode) {
  void props.settings.update({ readingWidth: mode });
}

function adjustFontSize(delta: number) {
  void props.settings.update({ fontSize: props.settings.state.fontSize + delta });
}

function selectRenderer(mode: MarkdownRendererMode) {
  void props.settings.update({ markdownRenderer: mode });
}
</script>

<template>
  <div class="ttpr-popover ttpr-appearance-popover" role="dialog" :aria-label="t('appearance.title')">
    <div class="ttpr-popover-head">
      <span class="ttpr-popover-title">{{ t('appearance.title') }}</span>
      <button type="button" class="ttpr-ghost-icon-btn" :aria-label="t('app.close')" @click="emit('close')">
        <Icon name="close" :size="14" />
      </button>
    </div>

    <div class="ttpr-popover-section">
      <div class="ttpr-popover-label">{{ t('appearance.themes') }}</div>
      <div class="ttpr-theme-grid">
        <button
          v-for="theme in READER_THEMES"
          :key="theme.id"
          type="button"
          class="ttpr-theme-option"
          :class="{ 'is-active': settings.state.theme === theme.id }"
          @click="selectTheme(theme.id)"
        >
          <span
            class="ttpr-swatch"
            :style="{ background: theme.swatches.canvas, borderColor: theme.swatches.ink + '24' }"
            aria-hidden="true"
          >
            <span class="ttpr-swatch-rail" :style="{ background: theme.swatches.sidebar }" />
            <span class="ttpr-swatch-lines">
              <span class="ttpr-swatch-bar is-title" :style="{ background: theme.swatches.ink }" />
              <span class="ttpr-swatch-bar" :style="{ background: theme.swatches.ink + '55' }" />
              <span class="ttpr-swatch-accent" :style="{ background: theme.swatches.accent }" />
            </span>
          </span>
          <span class="ttpr-theme-text">
            <span class="ttpr-theme-name">{{ themeName(theme.id) }}</span>
            <span class="ttpr-theme-desc">{{ themeDesc(theme.id) }}</span>
          </span>
          <Icon
            v-if="settings.state.theme === theme.id"
            name="check"
            :size="14"
            class="ttpr-theme-check"
          />
        </button>
      </div>
    </div>

    <div class="ttpr-popover-section">
      <div class="ttpr-popover-label-row">
        <span class="ttpr-popover-label">{{ t('appearance.fontPairing') }}</span>
        <span class="ttpr-popover-subhint">{{ effectiveFontHint }}</span>
      </div>
      <div class="ttpr-pill-group is-wrap">
        <button
          v-for="mode in fontPairings"
          :key="mode"
          type="button"
          class="ttpr-pill-opt"
          :class="{ 'is-active': settings.state.fontPairing === mode }"
          @click="selectFont(mode)"
        >
          {{ fontLabel(mode) }}
        </button>
      </div>
    </div>

    <div class="ttpr-popover-row">
      <div class="ttpr-popover-half">
        <div class="ttpr-popover-label">{{ t('appearance.fontSize') }}</div>
        <div class="ttpr-stepper">
          <button
            type="button"
            class="ttpr-step-btn"
            :disabled="settings.state.fontSize <= 13"
            @click="adjustFontSize(-1)"
          >
            A−
          </button>
          <span class="ttpr-step-val">{{ settings.state.fontSize }}px</span>
          <button
            type="button"
            class="ttpr-step-btn"
            :disabled="settings.state.fontSize >= 22"
            @click="adjustFontSize(1)"
          >
            A+
          </button>
        </div>
      </div>

      <div class="ttpr-popover-half">
        <div class="ttpr-popover-label">{{ t('appearance.width') }}</div>
        <div class="ttpr-pill-group">
          <button
            v-for="w in widthModes"
            :key="w"
            type="button"
            class="ttpr-pill-opt"
            :class="{ 'is-active': settings.state.readingWidth === w }"
            @click="selectWidth(w)"
          >
            {{ widthLabel(w) }}
          </button>
        </div>
      </div>
    </div>

    <div class="ttpr-popover-section ttpr-popover-footer-sec">
      <div class="ttpr-popover-label">{{ t('settings.renderer') }}</div>
      <div class="ttpr-pill-group">
        <button
          type="button"
          class="ttpr-pill-opt"
          :class="{ 'is-active': settings.state.markdownRenderer === 'gfm' }"
          @click="selectRenderer('gfm')"
        >
          {{ t('reader.rendererGfm') }}
        </button>
        <button
          type="button"
          class="ttpr-pill-opt"
          :class="{ 'is-active': settings.state.markdownRenderer === 'legacy' }"
          @click="selectRenderer('legacy')"
        >
          {{ t('reader.rendererLegacy') }}
        </button>
      </div>
    </div>
  </div>
</template>
