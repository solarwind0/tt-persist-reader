<script setup lang="ts">
import { computed } from 'vue';
import FloatingBubble from './components/FloatingBubble.vue';
import ReaderModal from './components/ReaderModal.vue';
import type { SettingsStore } from './host/settings-store';
import type { HostClient } from './host/types';
import type { ReaderController } from './state/reader-controller';

const props = defineProps<{
  controller: ReaderController;
  settings: SettingsStore;
  host: HostClient;
}>();

const themeStyle = computed(() => ({
  '--ttpr-reading-size': `${props.settings.state.fontSize}px`,
}));
</script>

<template>
  <div
    class="ttpr-theme-scope"
    :data-ttpr-theme="settings.state.theme"
    :data-ttpr-font="settings.state.fontPairing"
    :data-ttpr-width="settings.state.readingWidth"
    :style="themeStyle"
  >
    <FloatingBubble :controller="controller" :settings="settings" :host="host" />
    <ReaderModal :controller="controller" :settings="settings" />
  </div>
</template>
