<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import type { MessageKey } from '../../i18n/types';
import type {
  CredentialStorageMode,
  PushQueryMode,
  RecallPathMode,
  RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';
import ModelConnectionForm from './ModelConnectionForm.vue';
import RecallIndexPanel from './RecallIndexPanel.vue';

const props = defineProps<{
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();

const manualPathDraft = ref(props.recallUi.settings.manualPath);
watch(
  () => props.recallUi.settings.manualPath,
  (val) => {
    manualPathDraft.value = val;
  },
);

const macroEngineLabel = computed(() => {
  const mode = props.recallUi.macroEngineMode.value;
  if (mode === 'new') return t('recall.panelMacroNew');
  if (mode === 'legacy') return t('recall.panelMacroLegacy');
  return t('recall.panelMacroUnknown');
});

const detectedPathSummary = computed(() => {
  const s = props.recallUi.indexStats.value;
  if (!s?.resolvedPath) return null;
  const source = s.pathSource
    ? t(`recall.pathSource.${s.pathSource}` as MessageKey)
    : '—';
  return t('recall.detectedPathPreview', {
    path: s.resolvedPath,
    source,
  });
});

function readInt(e: Event, min: number, max?: number): number | null {
  const rawStr = (e.target as HTMLInputElement).value.trim();
  if (!rawStr) return null;
  const raw = Number(rawStr);
  if (!Number.isFinite(raw)) return null;
  let val = Math.floor(raw);
  if (val < min) val = min;
  if (max !== undefined && val > max) val = max;
  return val;
}

async function commitIntInput(
  e: Event,
  min: number,
  max: number,
  readCurrent: () => number,
  save: (val: number) => Promise<void>,
) {
  const input = e.target as HTMLInputElement;
  const val = readInt(e, min, max);
  if (val === null) {
    input.value = String(readCurrent());
    return;
  }
  input.value = String(val);
  try {
    await save(val);
  } finally {
    input.value = String(readCurrent());
  }
}

function onToggleMaster(e: Event) {
  const enabled = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({ enabled });
}

function setPathMode(mode: RecallPathMode) {
  void props.recallUi.updateSettings({ pathMode: mode });
}

function commitManualPath() {
  void props.recallUi.updateSettings({ manualPath: manualPathDraft.value.trim() });
}

function setCredentialStorage(mode: CredentialStorageMode) {
  void props.recallUi.updateSettings({ credentialStorage: mode });
}

function onToggleWindow(e: Event) {
  const enabled = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({
    window: { ...props.recallUi.settings.window, enabled },
  });
}

function onWindowFrom(e: Event) {
  void commitIntInput(
    e,
    1,
    500,
    () => props.recallUi.settings.window.from,
    (val) =>
      props.recallUi.updateSettings({
        window: { ...props.recallUi.settings.window, from: val },
      }),
  );
}

function onWindowTo(e: Event) {
  void commitIntInput(
    e,
    1,
    500,
    () => props.recallUi.settings.window.to,
    (val) =>
      props.recallUi.updateSettings({
        window: { ...props.recallUi.settings.window, to: val },
      }),
  );
}

function onTogglePush(e: Event) {
  const enabled = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({
    push: { ...props.recallUi.settings.push, enabled },
  });
}

function onPushQueryMode(e: Event) {
  const queryMode = (e.target as HTMLSelectElement).value as PushQueryMode;
  void props.recallUi.updateSettings({
    push: { ...props.recallUi.settings.push, queryMode },
  });
}

function onPushNumber(
  e: Event,
  field: 'tailLines' | 'userMaxChars' | 'excludeRecentLines' | 'timeoutMs' | 'topK' | 'contextLines' | 'maxChars',
  min: number,
  max: number,
) {
  void commitIntInput(
    e,
    min,
    max,
    () => props.recallUi.settings.push[field],
    (val) =>
      props.recallUi.updateSettings({
        push: { ...props.recallUi.settings.push, [field]: val },
      }),
  );
}

function onTogglePull(e: Event) {
  const enabled = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({
    pull: { ...props.recallUi.settings.pull, enabled },
  });
}

function onPullAllowCustomPath(e: Event) {
  const allowCustomFilePath = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({
    pull: { ...props.recallUi.settings.pull, allowCustomFilePath },
  });
}

function onPullNumber(
  e: Event,
  field: 'topK' | 'excludeRecentLines' | 'contextLines' | 'maxTotalHits' | 'maxTotalChars',
  min: number,
  max: number,
) {
  void commitIntInput(
    e,
    min,
    max,
    () => props.recallUi.settings.pull[field],
    (val) =>
      props.recallUi.updateSettings({
        pull: { ...props.recallUi.settings.pull, [field]: val },
      }),
  );
}
</script>

<template>
  <div class="ttpr-recall-settings-scroll">
    <div class="ttpr-recall-settings-inner">
      <!-- Master Switch & Engine Status -->
      <section class="ttpr-recall-card ttpr-recall-master-card">
        <div class="ttpr-recall-master-row">
          <label class="ttpr-recall-check ttpr-recall-master-check">
            <input
              type="checkbox"
              :checked="recallUi.settings.enabled"
              @change="onToggleMaster"
            />
            <span class="ttpr-recall-master-title">{{ t('recall.masterEnable') }}</span>
          </label>

          <div class="ttpr-recall-status-pills">
            <span
              class="ttpr-pill"
              :class="recallUi.settings.enabled ? 'ttpr-pill-target' : ''"
            >
              {{ recallUi.settings.enabled ? t('recall.statusOn') : t('recall.statusOff') }}
            </span>
            <span
              class="ttpr-pill"
              :class="recallUi.toolRegistered.value ? 'ttpr-pill-accent' : ''"
            >
              {{
                t('recall.toolStatusBadge', {
                  status: recallUi.toolRegistered.value
                    ? t('recall.panelToolReady')
                    : t('recall.panelToolOff'),
                })
              }}
            </span>
            <span class="ttpr-pill">
              {{ t('recall.macroEngineBadge', { mode: macroEngineLabel }) }}
            </span>
          </div>
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.masterDesc') }}</p>

        <div
          v-if="recallUi.macroEngineMode.value === 'legacy'"
          class="ttpr-inline-hint is-warning ttpr-recall-notice"
        >
          <Icon name="alert" :size="14" />
          <span>{{ t('recall.legacyMacroNotice') }}</span>
        </div>
      </section>

      <!-- Model Connections (Embedding + Rerank) -->
      <div class="ttpr-recall-models-grid">
        <ModelConnectionForm service="embedding" :recall-ui="recallUi" />
        <ModelConnectionForm service="rerank" :recall-ui="recallUi" />
      </div>

      <!-- Current Chat Vector Index Panel -->
      <RecallIndexPanel :recall-ui="recallUi" />

      <!-- Summary Path & Credential Storage -->
      <section class="ttpr-recall-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="shield" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.sourceSection') }}</h3>
          </div>
        </div>

        <div class="ttpr-recall-two-col">
          <!-- Summary Path Selector -->
          <div class="ttpr-recall-subsection">
            <div class="ttpr-recall-field-label">{{ t('recall.pathMode') }}</div>
            <div class="ttpr-pill-group">
              <button
                type="button"
                class="ttpr-pill-opt"
                :class="{ 'is-active': recallUi.settings.pathMode === 'auto' }"
                @click="setPathMode('auto')"
              >
                {{ t('recall.pathAuto') }}
              </button>
              <button
                type="button"
                class="ttpr-pill-opt"
                :class="{ 'is-active': recallUi.settings.pathMode === 'manual' }"
                @click="setPathMode('manual')"
              >
                {{ t('recall.pathManual') }}
              </button>
            </div>

            <div
              v-if="recallUi.settings.pathMode === 'auto'"
              class="ttpr-recall-detected-box"
            >
              <span v-if="detectedPathSummary" class="ttpr-mono">
                {{ detectedPathSummary }}
              </span>
              <span v-else class="ttpr-dim">
                {{ t('recall.detectedPathNone') }}
              </span>
            </div>

            <label v-else class="ttpr-recall-field">
              <span class="ttpr-recall-field-label">{{ t('recall.manualPathLabel') }}</span>
              <input
                v-model="manualPathDraft"
                type="text"
                class="ttpr-input ttpr-mono"
                :placeholder="t('recall.manualPathPlaceholder')"
                autocomplete="off"
                spellcheck="false"
                @change="commitManualPath"
              />
            </label>
          </div>

          <!-- Credential Storage Selector -->
          <div class="ttpr-recall-subsection">
            <div class="ttpr-recall-field-label">{{ t('recall.credStorageLabel') }}</div>
            <div class="ttpr-pill-group">
              <button
                type="button"
                class="ttpr-pill-opt"
                :class="{ 'is-active': recallUi.settings.credentialStorage === 'extension-store' }"
                @click="setCredentialStorage('extension-store')"
              >
                {{ t('recall.credStorageStore') }}
              </button>
              <button
                type="button"
                class="ttpr-pill-opt"
                :class="{ 'is-active': recallUi.settings.credentialStorage === 'session' }"
                @click="setCredentialStorage('session')"
              >
                {{ t('recall.credStorageSession') }}
              </button>
            </div>
            <div class="ttpr-recall-field-hint">{{ t('recall.credStorageHint') }}</div>
          </div>
        </div>
      </section>

      <!-- Window Macro {{persist_summaries}} -->
      <section class="ttpr-recall-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="layers" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.windowSection') }}</h3>
          </div>
          <label class="ttpr-recall-check">
            <input
              type="checkbox"
              :checked="recallUi.settings.window.enabled"
              @change="onToggleWindow"
            />
            <span>{{ t('recall.windowEnable') }}</span>
          </label>
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.windowDesc') }}</p>

        <div class="ttpr-recall-num-grid">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.windowFrom') }}</span>
            <input
              type="number"
              min="1"
              max="500"
              data-window-field="from"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.window.from"
              @change="onWindowFrom"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.windowTo') }}</span>
            <input
              type="number"
              min="1"
              max="500"
              data-window-field="to"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.window.to"
              @change="onWindowTo"
            />
          </label>
        </div>
      </section>

      <!-- Push Recall {{persist_recall}} -->
      <section class="ttpr-recall-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="sparkles" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.pushSection') }}</h3>
          </div>
          <label class="ttpr-recall-check">
            <input
              type="checkbox"
              :checked="recallUi.settings.push.enabled"
              @change="onTogglePush"
            />
            <span>{{ t('recall.pushEnable') }}</span>
          </label>
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.pushDesc') }}</p>

        <div class="ttpr-recall-num-grid">
          <label class="ttpr-recall-field is-span2">
            <span class="ttpr-recall-field-label">{{ t('recall.pushQueryMode') }}</span>
            <select
              class="ttpr-select"
              :value="recallUi.settings.push.queryMode"
              @change="onPushQueryMode"
            >
              <option value="combined">{{ t('recall.pushQueryMode.combined') }}</option>
              <option value="tail">{{ t('recall.pushQueryMode.tail') }}</option>
              <option value="user">{{ t('recall.pushQueryMode.user') }}</option>
            </select>
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushTailLines') }}</span>
            <input
              type="number"
              min="1"
              max="50"
              data-push-field="tailLines"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.tailLines"
              @change="onPushNumber($event, 'tailLines', 1, 50)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushUserMaxChars') }}</span>
            <input
              type="number"
              min="50"
              max="4000"
              data-push-field="userMaxChars"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.userMaxChars"
              @change="onPushNumber($event, 'userMaxChars', 50, 4000)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushExcludeRecent') }}</span>
            <input
              type="number"
              min="0"
              max="500"
              data-push-field="excludeRecentLines"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.excludeRecentLines"
              @change="onPushNumber($event, 'excludeRecentLines', 0, 500)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushTimeoutMs') }}</span>
            <input
              type="number"
              min="500"
              max="60000"
              step="100"
              data-push-field="timeoutMs"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.timeoutMs"
              @change="onPushNumber($event, 'timeoutMs', 500, 60000)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushTopK') }}</span>
            <input
              type="number"
              min="1"
              max="20"
              data-push-field="topK"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.topK"
              @change="onPushNumber($event, 'topK', 1, 20)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushContextLines') }}</span>
            <input
              type="number"
              min="0"
              max="3"
              data-push-field="contextLines"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.contextLines"
              @change="onPushNumber($event, 'contextLines', 0, 3)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushMaxChars') }}</span>
            <input
              type="number"
              min="100"
              max="20000"
              step="100"
              data-push-field="maxChars"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.push.maxChars"
              @change="onPushNumber($event, 'maxChars', 100, 20000)"
            />
          </label>
        </div>

        <div class="ttpr-recall-field-hint">{{ t('recall.pushBudgetHint') }}</div>
      </section>

      <!-- Pull Tool search_summaries -->
      <section class="ttpr-recall-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="terminal" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.pullSection') }}</h3>
          </div>
          <label class="ttpr-recall-check">
            <input
              type="checkbox"
              :checked="recallUi.settings.pull.enabled"
              @change="onTogglePull"
            />
            <span>{{ t('recall.pullEnable') }}</span>
          </label>
        </div>

        <div class="ttpr-inline-hint ttpr-recall-notice">
          <Icon name="info" :size="14" />
          <span>{{ t('recall.pullProfileHint') }}</span>
        </div>

        <div class="ttpr-recall-num-grid">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullTopK') }}</span>
            <input
              type="number"
              min="1"
              max="10"
              data-pull-field="topK"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.pull.topK"
              @change="onPullNumber($event, 'topK', 1, 10)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullExcludeRecent') }}</span>
            <input
              type="number"
              min="0"
              max="500"
              data-pull-field="excludeRecentLines"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.pull.excludeRecentLines"
              @change="onPullNumber($event, 'excludeRecentLines', 0, 500)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullContextLines') }}</span>
            <input
              type="number"
              min="0"
              max="3"
              data-pull-field="contextLines"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.pull.contextLines"
              @change="onPullNumber($event, 'contextLines', 0, 3)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullMaxTotalHits') }}</span>
            <input
              type="number"
              min="1"
              max="50"
              data-pull-field="maxTotalHits"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.pull.maxTotalHits"
              @change="onPullNumber($event, 'maxTotalHits', 1, 50)"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullMaxTotalChars') }}</span>
            <input
              type="number"
              min="200"
              max="40000"
              step="200"
              data-pull-field="maxTotalChars"
              class="ttpr-input ttpr-mono"
              :value="recallUi.settings.pull.maxTotalChars"
              @change="onPullNumber($event, 'maxTotalChars', 200, 40000)"
            />
          </label>
        </div>

        <div class="ttpr-recall-field-hint">{{ t('recall.pullBudgetHint') }}</div>

        <label class="ttpr-recall-check">
          <input
            type="checkbox"
            :checked="recallUi.settings.pull.allowCustomFilePath"
            @change="onPullAllowCustomPath"
          />
          <span>{{ t('recall.pullAllowCustomPath') }}</span>
        </label>
      </section>
    </div>
  </div>
</template>
