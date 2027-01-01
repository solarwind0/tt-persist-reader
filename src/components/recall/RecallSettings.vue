<script setup lang="ts">
import { computed, inject, onUnmounted, reactive, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import type { MessageKey } from '../../i18n/types';
import {
  RECALL_LIMITS,
  type CredentialStorageMode,
  type PushQueryMode,
  type RecallPathMode,
  type RecallSettings,
  type RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';
import { RECALL_DRAFT_REGISTRY_KEY } from './draft-flush';
import ModelConnectionForm from './ModelConnectionForm.vue';
import RecallIndexPanel from './RecallIndexPanel.vue';
import ToggleSwitch from './ToggleSwitch.vue';

const props = defineProps<{
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();
const draftRegistry = inject(RECALL_DRAFT_REGISTRY_KEY, null);

const settingsRootRef = ref<HTMLElement | null>(null);
const manualPathInputRef = ref<HTMLInputElement | null>(null);

const manualPathDraft = ref(props.recallUi.settings.manualPath);
watch(
  () => props.recallUi.settings.manualPath,
  (val) => {
    manualPathDraft.value = val;
  },
);

// Per-field edit versioning + active draft tracking so stale async saves never clobber newer edits (N05)
const numericEditVersions = new Map<string, number>();
const numericDrafts = reactive<Record<string, string>>({});

function bumpFieldVersion(fieldKey: string): number {
  const next = (numericEditVersions.get(fieldKey) ?? 0) + 1;
  numericEditVersions.set(fieldKey, next);
  return next;
}

function getFieldVersion(fieldKey: string): number {
  return numericEditVersions.get(fieldKey) ?? 0;
}

function numericDisplayValue(fieldKey: string, savedValue: number): string | number {
  return fieldKey in numericDrafts ? numericDrafts[fieldKey] : savedValue;
}

function onNumericInput(e: Event, fieldKey: string) {
  bumpFieldVersion(fieldKey);
  numericDrafts[fieldKey] = (e.target as HTMLInputElement).value;
}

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

type WindowField = 'from' | 'to';
type PushField =
  | 'tailLines'
  | 'userMaxChars'
  | 'excludeRecentLines'
  | 'timeoutMs'
  | 'topK'
  | 'contextLines'
  | 'maxChars';
type PullField =
  | 'topK'
  | 'excludeRecentLines'
  | 'contextLines'
  | 'maxTotalHits'
  | 'maxTotalChars';

const WINDOW_FIELD_BOUNDS: readonly [WindowField, { readonly min: number; readonly max: number }][] = [
  ['from', RECALL_LIMITS.windowFrom],
  ['to', RECALL_LIMITS.windowTo],
];

const PUSH_FIELD_BOUNDS: readonly [PushField, { readonly min: number; readonly max: number }][] = [
  ['tailLines', RECALL_LIMITS.pushTailLines],
  ['userMaxChars', RECALL_LIMITS.pushUserMaxChars],
  ['excludeRecentLines', RECALL_LIMITS.excludeRecentLines],
  ['timeoutMs', RECALL_LIMITS.pushTimeoutMs],
  ['topK', RECALL_LIMITS.pushTopK],
  ['contextLines', RECALL_LIMITS.contextLines],
  ['maxChars', RECALL_LIMITS.pushMaxChars],
];

const PULL_FIELD_BOUNDS: readonly [PullField, { readonly min: number; readonly max: number }][] = [
  ['topK', RECALL_LIMITS.pullTopK],
  ['excludeRecentLines', RECALL_LIMITS.excludeRecentLines],
  ['contextLines', RECALL_LIMITS.contextLines],
  ['maxTotalHits', RECALL_LIMITS.maxTotalHits],
  ['maxTotalChars', RECALL_LIMITS.pullMaxTotalChars],
];

function parseClampedInt(rawStr: string, min: number, max?: number): number | null {
  const trimmed = rawStr.trim();
  if (!trimmed) return null;
  const raw = Number(trimmed);
  if (!Number.isFinite(raw)) return null;
  let val = Math.floor(raw);
  if (val < min) val = min;
  if (max !== undefined && val > max) val = max;
  return val;
}

function readInt(e: Event, min: number, max?: number): number | null {
  return parseClampedInt((e.target as HTMLInputElement).value, min, max);
}

async function commitIntInput(
  e: Event,
  fieldKey: string,
  min: number,
  max: number,
  readCurrent: () => number,
  save: (val: number) => Promise<void>,
) {
  const input = e.target as HTMLInputElement;
  const commitVersion = bumpFieldVersion(fieldKey);
  const val = readInt(e, min, max);
  if (val === null) {
    delete numericDrafts[fieldKey];
    input.value = String(readCurrent());
    return;
  }
  numericDrafts[fieldKey] = String(val);
  input.value = String(val);
  try {
    await save(val);
  } finally {
    if (getFieldVersion(fieldKey) === commitVersion) {
      delete numericDrafts[fieldKey];
      input.value = String(readCurrent());
    }
  }
}

function flushOwnDrafts(): Promise<void> | void {
  const patch: Partial<RecallSettings> = {};
  const flushedFields: Array<{
    key: string;
    version: number;
    input: HTMLInputElement;
    readCurrent: () => number;
  }> = [];

  const rawManualPath = manualPathInputRef.value
    ? manualPathInputRef.value.value
    : manualPathDraft.value;
  const trimmedManualPath = rawManualPath.trim();
  if (trimmedManualPath !== props.recallUi.settings.manualPath) {
    manualPathDraft.value = trimmedManualPath;
    if (manualPathInputRef.value) {
      manualPathInputRef.value.value = trimmedManualPath;
    }
    patch.manualPath = trimmedManualPath;
  }

  const root = settingsRootRef.value;
  if (root) {
    const nextWindow = { ...props.recallUi.settings.window };
    let windowDirty = false;
    for (const [field, bounds] of WINDOW_FIELD_BOUNDS) {
      const input = root.querySelector<HTMLInputElement>(`input[data-window-field="${field}"]`);
      if (!input) continue;
      const fieldKey = `window.${field}`;
      const parsed = parseClampedInt(input.value, bounds.min, bounds.max);
      if (parsed === null) {
        delete numericDrafts[fieldKey];
        input.value = String(nextWindow[field]);
      } else {
        input.value = String(parsed);
        if (parsed !== nextWindow[field]) {
          nextWindow[field] = parsed;
          windowDirty = true;
          const version = bumpFieldVersion(fieldKey);
          numericDrafts[fieldKey] = String(parsed);
          flushedFields.push({
            key: fieldKey,
            version,
            input,
            readCurrent: () => props.recallUi.settings.window[field],
          });
        } else {
          delete numericDrafts[fieldKey];
        }
      }
    }
    if (windowDirty) patch.window = nextWindow;

    const nextPush = { ...props.recallUi.settings.push };
    let pushDirty = false;
    for (const [field, bounds] of PUSH_FIELD_BOUNDS) {
      const input = root.querySelector<HTMLInputElement>(`input[data-push-field="${field}"]`);
      if (!input) continue;
      const fieldKey = `push.${field}`;
      const parsed = parseClampedInt(input.value, bounds.min, bounds.max);
      if (parsed === null) {
        delete numericDrafts[fieldKey];
        input.value = String(nextPush[field]);
      } else {
        input.value = String(parsed);
        if (parsed !== nextPush[field]) {
          nextPush[field] = parsed;
          pushDirty = true;
          const version = bumpFieldVersion(fieldKey);
          numericDrafts[fieldKey] = String(parsed);
          flushedFields.push({
            key: fieldKey,
            version,
            input,
            readCurrent: () => props.recallUi.settings.push[field],
          });
        } else {
          delete numericDrafts[fieldKey];
        }
      }
    }
    if (pushDirty) patch.push = nextPush;

    const nextPull = { ...props.recallUi.settings.pull };
    let pullDirty = false;
    for (const [field, bounds] of PULL_FIELD_BOUNDS) {
      const input = root.querySelector<HTMLInputElement>(`input[data-pull-field="${field}"]`);
      if (!input) continue;
      const fieldKey = `pull.${field}`;
      const parsed = parseClampedInt(input.value, bounds.min, bounds.max);
      if (parsed === null) {
        delete numericDrafts[fieldKey];
        input.value = String(nextPull[field]);
      } else {
        input.value = String(parsed);
        if (parsed !== nextPull[field]) {
          nextPull[field] = parsed;
          pullDirty = true;
          const version = bumpFieldVersion(fieldKey);
          numericDrafts[fieldKey] = String(parsed);
          flushedFields.push({
            key: fieldKey,
            version,
            input,
            readCurrent: () => props.recallUi.settings.pull[field],
          });
        } else {
          delete numericDrafts[fieldKey];
        }
      }
    }
    if (pullDirty) patch.pull = nextPull;
  }

  if (Object.keys(patch).length > 0) {
    return props.recallUi.updateSettings(patch).finally(() => {
      for (const item of flushedFields) {
        if (getFieldVersion(item.key) === item.version) {
          delete numericDrafts[item.key];
          item.input.value = String(item.readCurrent());
        }
      }
    });
  }
}

const unregisterDraftFlusher = draftRegistry?.register(flushOwnDrafts);
onUnmounted(() => {
  unregisterDraftFlusher?.();
});

defineExpose({ flushDrafts: flushOwnDrafts });

function onToggleMaster(e: Event) {
  const enabled = (e.target as HTMLInputElement).checked;
  void props.recallUi.updateSettings({ enabled });
}

function setPathMode(mode: RecallPathMode) {
  void props.recallUi.updateSettings({ pathMode: mode });
}

function commitManualPath() {
  const trimmed = manualPathDraft.value.trim();
  manualPathDraft.value = trimmed;
  void props.recallUi.updateSettings({ manualPath: trimmed });
}

function setCredentialStorage(mode: CredentialStorageMode) {
  if (props.recallUi.credentialBusy.value) return;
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
    'window.from',
    RECALL_LIMITS.windowFrom.min,
    RECALL_LIMITS.windowFrom.max,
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
    'window.to',
    RECALL_LIMITS.windowTo.min,
    RECALL_LIMITS.windowTo.max,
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
  field: PushField,
  min: number,
  max: number,
) {
  void commitIntInput(
    e,
    `push.${field}`,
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
  field: PullField,
  min: number,
  max: number,
) {
  void commitIntInput(
    e,
    `pull.${field}`,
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
  <div ref="settingsRootRef" class="ttpr-recall-settings-scroll">
    <div class="ttpr-recall-settings-inner">
      <!-- Hero Master Switch & Engine Status -->
      <section class="ttpr-recall-card ttpr-recall-master-card">
        <div class="ttpr-recall-master-row">
          <ToggleSwitch
            size="lg"
            :checked="recallUi.settings.enabled"
            input-class="ttpr-recall-master-toggle-input"
            class="ttpr-recall-master-switch"
            @change="onToggleMaster"
          >
            <span class="ttpr-recall-master-copy">
              <span class="ttpr-recall-master-title">{{ t('recall.masterEnable') }}</span>
              <span class="ttpr-recall-card-desc">{{ t('recall.masterDesc') }}</span>
            </span>
          </ToggleSwitch>

          <div class="ttpr-recall-status-pills">
            <span
              class="ttpr-pill ttpr-recall-status-pill"
              :class="recallUi.settings.enabled ? 'ttpr-pill-target' : ''"
            >
              <span
                class="ttpr-status-dot"
                :class="{ 'is-live': recallUi.settings.enabled }"
                aria-hidden="true"
              />
              <span>{{ recallUi.settings.enabled ? t('recall.statusOn') : t('recall.statusOff') }}</span>
            </span>
            <span
              class="ttpr-pill"
              :class="
                recallUi.toolRegistered.value
                  ? 'ttpr-recall-neutral-pill'
                  : recallUi.settings.enabled
                    ? 'ttpr-pill-base'
                    : 'ttpr-recall-neutral-pill'
              "
            >
              {{
                t('recall.toolStatusBadge', {
                  status: recallUi.toolRegistered.value
                    ? t('recall.panelToolReady')
                    : t('recall.panelToolOff'),
                })
              }}
            </span>
            <span class="ttpr-pill ttpr-recall-neutral-pill">
              {{ t('recall.macroEngineBadge', { mode: macroEngineLabel }) }}
            </span>
          </div>
        </div>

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
                ref="manualPathInputRef"
                v-model="manualPathDraft"
                type="text"
                data-recall-field="manualPath"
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
                class="ttpr-pill-opt ttpr-recall-cred-storage-btn"
                data-cred-storage="extension-store"
                :class="{ 'is-active': recallUi.settings.credentialStorage === 'extension-store' }"
                :disabled="recallUi.credentialBusy.value"
                @click="setCredentialStorage('extension-store')"
              >
                {{ t('recall.credStorageStore') }}
              </button>
              <button
                type="button"
                class="ttpr-pill-opt ttpr-recall-cred-storage-btn"
                data-cred-storage="session"
                :class="{ 'is-active': recallUi.settings.credentialStorage === 'session' }"
                :disabled="recallUi.credentialBusy.value"
                @click="setCredentialStorage('session')"
              >
                {{ t('recall.credStorageSession') }}
              </button>
            </div>
            <div
              v-if="recallUi.credentialBusy.value"
              class="ttpr-recall-field-hint ttpr-recall-cred-busy-hint"
              role="status"
            >
              {{ t('recall.credBusyHint') }}
            </div>
            <div
              v-if="recallUi.credentialError.value"
              class="ttpr-recall-cred-error ttpr-recall-storage-cred-error"
              role="alert"
            >
              <Icon name="alert" :size="13" />
              <span>
                {{ t('recall.credErrorBanner', { message: recallUi.credentialError.value }) }}
              </span>
            </div>
            <div class="ttpr-recall-field-hint">{{ t('recall.credStorageHint') }}</div>
          </div>
        </div>
      </section>

      <!-- Window Macro {{persist_summaries}} -->
      <section class="ttpr-recall-card ttpr-recall-strategy-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="layers" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.windowSection') }}</h3>
            <code class="ttpr-recall-code-pill ttpr-mono">&#123;&#123;persist_summaries&#125;&#125;</code>
          </div>
          <ToggleSwitch
            size="md"
            label-position="left"
            :checked="recallUi.settings.window.enabled"
            :label="t('recall.windowEnable')"
            input-class="ttpr-recall-window-toggle"
            @change="onToggleWindow"
          />
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.windowDesc') }}</p>

        <div class="ttpr-recall-strategy-grid is-window">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.windowFrom') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.windowFrom.min"
              :max="RECALL_LIMITS.windowFrom.max"
              data-window-field="from"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('window.from', recallUi.settings.window.from)"
              @input="onNumericInput($event, 'window.from')"
              @change="onWindowFrom"
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.windowTo') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.windowTo.min"
              :max="RECALL_LIMITS.windowTo.max"
              data-window-field="to"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('window.to', recallUi.settings.window.to)"
              @input="onNumericInput($event, 'window.to')"
              @change="onWindowTo"
            />
          </label>
        </div>
      </section>

      <!-- Push Recall {{persist_recall}} -->
      <section class="ttpr-recall-card ttpr-recall-strategy-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="sparkles" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.pushSection') }}</h3>
            <code class="ttpr-recall-code-pill ttpr-mono">&#123;&#123;persist_recall&#125;&#125;</code>
          </div>
          <ToggleSwitch
            size="md"
            label-position="left"
            :checked="recallUi.settings.push.enabled"
            :label="t('recall.pushEnable')"
            input-class="ttpr-recall-push-toggle"
            @change="onTogglePush"
          />
        </div>

        <p class="ttpr-recall-card-desc">{{ t('recall.pushDesc') }}</p>

        <div class="ttpr-recall-strategy-grid is-push">
          <label class="ttpr-recall-field">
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
              :min="RECALL_LIMITS.pushTailLines.min"
              :max="RECALL_LIMITS.pushTailLines.max"
              data-push-field="tailLines"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.tailLines', recallUi.settings.push.tailLines)"
              @input="onNumericInput($event, 'push.tailLines')"
              @change="
                onPushNumber(
                  $event,
                  'tailLines',
                  RECALL_LIMITS.pushTailLines.min,
                  RECALL_LIMITS.pushTailLines.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushUserMaxChars') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pushUserMaxChars.min"
              :max="RECALL_LIMITS.pushUserMaxChars.max"
              data-push-field="userMaxChars"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.userMaxChars', recallUi.settings.push.userMaxChars)"
              @input="onNumericInput($event, 'push.userMaxChars')"
              @change="
                onPushNumber(
                  $event,
                  'userMaxChars',
                  RECALL_LIMITS.pushUserMaxChars.min,
                  RECALL_LIMITS.pushUserMaxChars.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushExcludeRecent') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.excludeRecentLines.min"
              :max="RECALL_LIMITS.excludeRecentLines.max"
              data-push-field="excludeRecentLines"
              class="ttpr-input ttpr-mono"
              :value="
                numericDisplayValue(
                  'push.excludeRecentLines',
                  recallUi.settings.push.excludeRecentLines,
                )
              "
              @input="onNumericInput($event, 'push.excludeRecentLines')"
              @change="
                onPushNumber(
                  $event,
                  'excludeRecentLines',
                  RECALL_LIMITS.excludeRecentLines.min,
                  RECALL_LIMITS.excludeRecentLines.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushTimeoutMs') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pushTimeoutMs.min"
              :max="RECALL_LIMITS.pushTimeoutMs.max"
              step="100"
              data-push-field="timeoutMs"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.timeoutMs', recallUi.settings.push.timeoutMs)"
              @input="onNumericInput($event, 'push.timeoutMs')"
              @change="
                onPushNumber(
                  $event,
                  'timeoutMs',
                  RECALL_LIMITS.pushTimeoutMs.min,
                  RECALL_LIMITS.pushTimeoutMs.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushTopK') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pushTopK.min"
              :max="RECALL_LIMITS.pushTopK.max"
              data-push-field="topK"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.topK', recallUi.settings.push.topK)"
              @input="onNumericInput($event, 'push.topK')"
              @change="
                onPushNumber(
                  $event,
                  'topK',
                  RECALL_LIMITS.pushTopK.min,
                  RECALL_LIMITS.pushTopK.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushContextLines') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.contextLines.min"
              :max="RECALL_LIMITS.contextLines.max"
              data-push-field="contextLines"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.contextLines', recallUi.settings.push.contextLines)"
              @input="onNumericInput($event, 'push.contextLines')"
              @change="
                onPushNumber(
                  $event,
                  'contextLines',
                  RECALL_LIMITS.contextLines.min,
                  RECALL_LIMITS.contextLines.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pushMaxChars') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pushMaxChars.min"
              :max="RECALL_LIMITS.pushMaxChars.max"
              step="100"
              data-push-field="maxChars"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('push.maxChars', recallUi.settings.push.maxChars)"
              @input="onNumericInput($event, 'push.maxChars')"
              @change="
                onPushNumber(
                  $event,
                  'maxChars',
                  RECALL_LIMITS.pushMaxChars.min,
                  RECALL_LIMITS.pushMaxChars.max,
                )
              "
            />
          </label>
        </div>

        <div class="ttpr-recall-field-hint">{{ t('recall.pushBudgetHint') }}</div>
      </section>

      <!-- Pull Tool search_summaries -->
      <section class="ttpr-recall-card ttpr-recall-strategy-card">
        <div class="ttpr-recall-card-head">
          <div class="ttpr-recall-card-title-wrap">
            <Icon name="terminal" :size="15" class="ttpr-recall-card-icon" />
            <h3 class="ttpr-recall-card-title">{{ t('recall.pullSection') }}</h3>
            <code class="ttpr-recall-code-pill ttpr-mono">search_summaries</code>
          </div>
          <ToggleSwitch
            size="md"
            label-position="left"
            :checked="recallUi.settings.pull.enabled"
            :label="t('recall.pullEnable')"
            input-class="ttpr-recall-pull-toggle"
            @change="onTogglePull"
          />
        </div>

        <div class="ttpr-inline-hint ttpr-recall-notice">
          <Icon name="info" :size="14" />
          <span>{{ t('recall.pullProfileHint') }}</span>
        </div>

        <div class="ttpr-recall-strategy-grid is-pull">
          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullTopK') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pullTopK.min"
              :max="RECALL_LIMITS.pullTopK.max"
              data-pull-field="topK"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('pull.topK', recallUi.settings.pull.topK)"
              @input="onNumericInput($event, 'pull.topK')"
              @change="
                onPullNumber(
                  $event,
                  'topK',
                  RECALL_LIMITS.pullTopK.min,
                  RECALL_LIMITS.pullTopK.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullExcludeRecent') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.excludeRecentLines.min"
              :max="RECALL_LIMITS.excludeRecentLines.max"
              data-pull-field="excludeRecentLines"
              class="ttpr-input ttpr-mono"
              :value="
                numericDisplayValue(
                  'pull.excludeRecentLines',
                  recallUi.settings.pull.excludeRecentLines,
                )
              "
              @input="onNumericInput($event, 'pull.excludeRecentLines')"
              @change="
                onPullNumber(
                  $event,
                  'excludeRecentLines',
                  RECALL_LIMITS.excludeRecentLines.min,
                  RECALL_LIMITS.excludeRecentLines.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullContextLines') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.contextLines.min"
              :max="RECALL_LIMITS.contextLines.max"
              data-pull-field="contextLines"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('pull.contextLines', recallUi.settings.pull.contextLines)"
              @input="onNumericInput($event, 'pull.contextLines')"
              @change="
                onPullNumber(
                  $event,
                  'contextLines',
                  RECALL_LIMITS.contextLines.min,
                  RECALL_LIMITS.contextLines.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullMaxTotalHits') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.maxTotalHits.min"
              :max="RECALL_LIMITS.maxTotalHits.max"
              data-pull-field="maxTotalHits"
              class="ttpr-input ttpr-mono"
              :value="numericDisplayValue('pull.maxTotalHits', recallUi.settings.pull.maxTotalHits)"
              @input="onNumericInput($event, 'pull.maxTotalHits')"
              @change="
                onPullNumber(
                  $event,
                  'maxTotalHits',
                  RECALL_LIMITS.maxTotalHits.min,
                  RECALL_LIMITS.maxTotalHits.max,
                )
              "
            />
          </label>

          <label class="ttpr-recall-field">
            <span class="ttpr-recall-field-label">{{ t('recall.pullMaxTotalChars') }}</span>
            <input
              type="number"
              :min="RECALL_LIMITS.pullMaxTotalChars.min"
              :max="RECALL_LIMITS.pullMaxTotalChars.max"
              step="200"
              data-pull-field="maxTotalChars"
              class="ttpr-input ttpr-mono"
              :value="
                numericDisplayValue('pull.maxTotalChars', recallUi.settings.pull.maxTotalChars)
              "
              @input="onNumericInput($event, 'pull.maxTotalChars')"
              @change="
                onPullNumber(
                  $event,
                  'maxTotalChars',
                  RECALL_LIMITS.pullMaxTotalChars.min,
                  RECALL_LIMITS.pullMaxTotalChars.max,
                )
              "
            />
          </label>
        </div>

        <div class="ttpr-recall-field-hint">{{ t('recall.pullBudgetHint') }}</div>

        <div class="ttpr-recall-switch-row">
          <ToggleSwitch
            size="md"
            label-position="left"
            class="ttpr-switch-row-full"
            :checked="recallUi.settings.pull.allowCustomFilePath"
            :label="t('recall.pullAllowCustomPath')"
            input-class="ttpr-recall-custom-path-toggle"
            @change="onPullAllowCustomPath"
          />
        </div>
      </section>
    </div>
  </div>
</template>
