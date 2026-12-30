<script setup lang="ts">
import { computed, inject, onMounted, ref } from 'vue';
import { useI18n } from '../../i18n';
import {
  RECALL_UI_KEY,
  type RecallTraceKind,
  type RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';
import RecallSandbox from './RecallSandbox.vue';
import RecallSettings from './RecallSettings.vue';
import RecallTraceDetail from './RecallTraceDetail.vue';
import RecallTraceList from './RecallTraceList.vue';

type RecallSubTab = 'settings' | 'traces' | 'sandbox';

const props = defineProps<{
  recallUi?: RecallUiPort | null;
}>();

const injectedRecallUi = inject(RECALL_UI_KEY, null);
const ui = computed(() => props.recallUi ?? injectedRecallUi);

const { t } = useI18n();
const activeTab = ref<RecallSubTab>('settings');
const traceFilter = ref<'all' | RecallTraceKind>('all');
const selectedTraceId = ref<string | null>(null);

const filteredSortedTraces = computed(() => {
  const port = ui.value;
  if (!port) return [];
  const all = port.traces.value;
  const list =
    traceFilter.value === 'all'
      ? [...all]
      : all.filter((tr) => tr.kind === traceFilter.value);
  return list.sort((a, b) => b.at - a.at);
});

const selectedTrace = computed(() => {
  const list = filteredSortedTraces.value;
  if (list.length === 0) return null;
  if (selectedTraceId.value) {
    const match = list.find((tr) => tr.id === selectedTraceId.value);
    if (match) return match;
  }
  return list[0];
});

function onSelectTrace(id: string) {
  selectedTraceId.value = id;
}

function onClearTraces() {
  ui.value?.clearTraces();
  selectedTraceId.value = null;
}

onMounted(() => {
  const port = ui.value;
  if (port && port.indexStats.value === null && !port.indexStatsLoading.value) {
    void port.refreshIndexStats();
  }
});
</script>

<template>
  <div v-if="ui" class="ttpr-recall-console">
    <!-- Console Sub-Header & Tabs -->
    <div class="ttpr-recall-topbar">
      <div class="ttpr-recall-topbar-info">
        <h2 class="ttpr-recall-heading">{{ t('recall.title') }}</h2>
        <span class="ttpr-recall-subheading">{{ t('recall.subtitle') }}</span>
      </div>

      <nav class="ttpr-recall-tabs" role="tablist" :aria-label="t('recall.title')">
        <button
          type="button"
          role="tab"
          class="ttpr-recall-tab-btn"
          :class="{ 'is-active': activeTab === 'settings' }"
          :aria-selected="activeTab === 'settings'"
          data-recall-tab="settings"
          @click="activeTab = 'settings'"
        >
          <Icon name="sliders" :size="13" />
          <span>{{ t('recall.tabSettings') }}</span>
        </button>

        <button
          type="button"
          role="tab"
          class="ttpr-recall-tab-btn"
          :class="{ 'is-active': activeTab === 'traces' }"
          :aria-selected="activeTab === 'traces'"
          data-recall-tab="traces"
          @click="activeTab = 'traces'"
        >
          <Icon name="activity" :size="13" />
          <span>{{ t('recall.tabTraces') }}</span>
          <span v-if="ui.traces.value.length > 0" class="ttpr-chip-count">
            {{ ui.traces.value.length }}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          class="ttpr-recall-tab-btn"
          :class="{ 'is-active': activeTab === 'sandbox' }"
          :aria-selected="activeTab === 'sandbox'"
          data-recall-tab="sandbox"
          @click="activeTab = 'sandbox'"
        >
          <Icon name="search" :size="13" />
          <span>{{ t('recall.tabSandbox') }}</span>
        </button>
      </nav>
    </div>

    <!-- Active Sub-Tab Body -->
    <div class="ttpr-recall-content">
      <RecallSettings v-if="activeTab === 'settings'" :recall-ui="ui" />

      <div v-else-if="activeTab === 'traces'" class="ttpr-recall-traces-split">
        <RecallTraceList
          :traces="ui.traces.value"
          :selected-id="selectedTrace?.id ?? null"
          :filter="traceFilter"
          @select="onSelectTrace"
          @update:filter="traceFilter = $event"
          @clear="onClearTraces"
        />
        <RecallTraceDetail :trace="selectedTrace" />
      </div>

      <RecallSandbox v-else :recall-ui="ui" />
    </div>
  </div>
</template>
