<script setup lang="ts">
import { computed, inject, onMounted, provide, ref } from 'vue';
import { useI18n } from '../../i18n';
import {
  RECALL_UI_KEY,
  type RecallTraceKind,
  type RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';
import { RECALL_DRAFT_REGISTRY_KEY, type DraftFlushFn } from './draft-flush';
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
const retryingSave = ref(false);

const draftFlushers = new Set<DraftFlushFn>();

function flushDrafts(): Promise<void> | null {
  const pending: Promise<void>[] = [];
  for (const fn of Array.from(draftFlushers)) {
    const result = fn();
    if (result && typeof (result as Promise<void>).then === 'function') {
      pending.push(result);
    }
  }
  return pending.length > 0 ? Promise.allSettled(pending).then(() => undefined) : null;
}

provide(RECALL_DRAFT_REGISTRY_KEY, {
  register(fn: DraftFlushFn) {
    draftFlushers.add(fn);
    return () => {
      draftFlushers.delete(fn);
    };
  },
  flushAll: flushDrafts,
});

defineExpose({ flushDrafts });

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

function selectTab(tab: RecallSubTab) {
  if (activeTab.value === tab) return;
  void flushDrafts();
  activeTab.value = tab;
}

function onSelectTrace(id: string) {
  selectedTraceId.value = id;
}

function onSetTraceScope(scope: 'current-chat' | 'all') {
  ui.value?.setTraceScope(scope);
  selectedTraceId.value = null;
}

function onClearTraces() {
  const port = ui.value;
  if (!port) return;
  port.clearTraces(port.traceScope.value);
  selectedTraceId.value = null;
}

async function onRetrySaveSettings() {
  const port = ui.value;
  if (!port || retryingSave.value) return;
  retryingSave.value = true;
  try {
    await port.retrySaveSettings();
  } finally {
    retryingSave.value = false;
  }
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
          @click="selectTab('settings')"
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
          @click="selectTab('traces')"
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
          @click="selectTab('sandbox')"
        >
          <Icon name="search" :size="13" />
          <span>{{ t('recall.tabSandbox') }}</span>
        </button>
      </nav>
    </div>

    <!-- Settings Save Error Banner (P2-1) -->
    <div
      v-if="ui.settingsSaveError.value"
      class="ttpr-banner is-error ttpr-recall-save-error-banner"
      role="alert"
    >
      <span class="ttpr-recall-banner-msg">
        <Icon name="alert" :size="14" />
        <span>{{ t('recall.settingsSaveError', { message: ui.settingsSaveError.value }) }}</span>
      </span>
      <div class="ttpr-banner-actions">
        <button
          type="button"
          class="ttpr-chip-btn ttpr-recall-retry-save-btn"
          :disabled="retryingSave"
          @click="onRetrySaveSettings"
        >
          <Icon name="refresh" :size="12" />
          <span>
            {{ retryingSave ? t('recall.settingsRetryingSave') : t('recall.settingsRetrySave') }}
          </span>
        </button>
      </div>
    </div>

    <!-- Credential Error Banner when away from Settings tab -->
    <div
      v-if="ui.credentialError.value && activeTab !== 'settings'"
      class="ttpr-banner is-error ttpr-recall-cred-error-banner"
      role="alert"
    >
      <span class="ttpr-recall-banner-msg">
        <Icon name="alert" :size="14" />
        <span>{{ t('recall.credErrorBanner', { message: ui.credentialError.value }) }}</span>
      </span>
    </div>

    <!-- Active Sub-Tab Body -->
    <div class="ttpr-recall-content">
      <RecallSettings v-if="activeTab === 'settings'" :recall-ui="ui" />

      <div v-else-if="activeTab === 'traces'" class="ttpr-recall-traces-split">
        <RecallTraceList
          :traces="ui.traces.value"
          :selected-id="selectedTrace?.id ?? null"
          :filter="traceFilter"
          :trace-scope="ui.traceScope.value"
          :current-chat-id="ui.currentChatId.value"
          @select="onSelectTrace"
          @update:filter="traceFilter = $event"
          @update:trace-scope="onSetTraceScope"
          @clear="onClearTraces"
        />
        <RecallTraceDetail :trace="selectedTrace" />
      </div>

      <KeepAlive>
        <RecallSandbox v-if="activeTab === 'sandbox'" :recall-ui="ui" />
      </KeepAlive>
    </div>
  </div>
</template>
