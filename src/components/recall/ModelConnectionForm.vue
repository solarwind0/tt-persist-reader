<script setup lang="ts">
import { computed, inject, onUnmounted, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import {
  KNOWN_EMBEDDING_MODEL_PROFILES,
  RECALL_LIMITS,
  type ModelServiceKind,
  type ModelTestResult,
  type RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';
import { RECALL_DRAFT_REGISTRY_KEY } from './draft-flush';
import { formatRecallReason, KNOWN_RECALL_REASON_KEYS } from './reason-labels';
import ToggleSwitch from './ToggleSwitch.vue';

const props = defineProps<{
  service: ModelServiceKind;
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();
const draftRegistry = inject(RECALL_DRAFT_REGISTRY_KEY, null);

const NOVEL_RECALL_QUERY_INSTRUCTION =
  'Given a story scene or clue query, retrieve relevant past plot summaries, character relationships, and foreshadowing';

const isEmbedding = computed(() => props.service === 'embedding');
const queryInstructionId = computed(() => `ttpr-recall-query-instruction-${props.service}`);
const credential = computed(() =>
  isEmbedding.value
    ? props.recallUi.embeddingCredential.value
    : props.recallUi.rerankCredential.value,
);

const endpointPlaceholder = computed(() =>
  isEmbedding.value
    ? 'https://dashscope.aliyuncs.com/compatible-mode/v1'
    : 'https://api.siliconflow.cn/v1',
);

const modelPlaceholder = computed(() =>
  isEmbedding.value ? 'qwen3.7-text-embedding-flash' : 'BAAI/bge-reranker-v2-m3',
);

// Non-sensitive local drafts synced with settings so testModel & draft-flush use live typed values
const draftEndpoint = ref(
  isEmbedding.value
    ? props.recallUi.settings.embedding.endpoint
    : props.recallUi.settings.rerank.endpoint,
);
const draftModel = ref(
  isEmbedding.value
    ? props.recallUi.settings.embedding.model
    : props.recallUi.settings.rerank.model,
);
const draftDimensions = ref<string | number>(
  props.recallUi.settings.embedding.dimensions === null
    ? ''
    : String(props.recallUi.settings.embedding.dimensions),
);
const draftBatchSize = ref<number | string>(props.recallUi.settings.embedding.batchSize);
const draftQueryInstruction = ref<string>(
  props.recallUi.settings.embedding.queryInstruction ?? '',
);
const draftThreshold = ref<string | number>(
  props.recallUi.settings.rerank.threshold === null
    ? ''
    : String(props.recallUi.settings.rerank.threshold),
);
const draftConcurrency = ref<2 | 3>(props.recallUi.settings.rerank.concurrency);
const draftUseProxy = ref<boolean>(
  isEmbedding.value
    ? props.recallUi.settings.embedding.useProxy
    : props.recallUi.settings.rerank.useProxy,
);
const draftRerankEnabled = ref<boolean>(props.recallUi.settings.rerank.enabled);

watch(
  () => props.recallUi.settings.embedding,
  (emb) => {
    if (!isEmbedding.value) return;
    draftEndpoint.value = emb.endpoint;
    draftModel.value = emb.model;
    draftDimensions.value = emb.dimensions === null ? '' : String(emb.dimensions);
    draftBatchSize.value = emb.batchSize;
    draftUseProxy.value = emb.useProxy;
    draftQueryInstruction.value = emb.queryInstruction ?? '';
  },
  { deep: true },
);

watch(
  () => props.recallUi.settings.rerank,
  (rr) => {
    if (isEmbedding.value) return;
    draftEndpoint.value = rr.endpoint;
    draftModel.value = rr.model;
    draftThreshold.value = rr.threshold === null ? '' : String(rr.threshold);
    draftConcurrency.value = rr.concurrency;
    draftUseProxy.value = rr.useProxy;
    draftRerankEnabled.value = rr.enabled;
  },
  { deep: true },
);

// Isolated uncontrolled API key input: raw key is NEVER stored in Vue state and NEVER auto-saved
const keyInputRef = ref<HTMLInputElement | null>(null);
const hasDraftKey = ref(false);
const keyBusy = ref(false);
const keyNotice = ref<string | null>(null);
const keyNoticeIsError = ref(false);

const testing = ref(false);
const testResult = ref<ModelTestResult | null>(null);
let suppressTestInvalidation = false;

// Invalidate stale connection test result immediately on any config or credential edit (N21)
watch(
  [
    draftEndpoint,
    draftModel,
    draftDimensions,
    draftBatchSize,
    draftQueryInstruction,
    draftThreshold,
    draftConcurrency,
    draftUseProxy,
    draftRerankEnabled,
    () => credential.value.configured,
    () => credential.value.maskedPreview,
    () => credential.value.storage,
  ],
  () => {
    if (!suppressTestInvalidation) {
      testResult.value = null;
    }
  },
  { flush: 'sync' },
);

const testErrorDetail = computed<string | null>(() => {
  const res = testResult.value;
  if (!res || res.ok) return null;
  if (res.errorCode && KNOWN_RECALL_REASON_KEYS[res.errorCode.trim()]) {
    const localized = formatRecallReason(res.errorCode, t);
    if (
      res.errorMessage &&
      res.errorMessage.trim() &&
      res.errorMessage.trim() !== res.errorCode.trim()
    ) {
      return `${localized} (${res.errorMessage})`;
    }
    return localized;
  }
  return res.errorMessage ?? null;
});

const isCredBusy = computed(() => keyBusy.value || props.recallUi.credentialBusy.value);
const credentialHasError = computed(() => Boolean(credential.value.error));

const credentialPillClass = computed(() => {
  if (credentialHasError.value) return 'is-error';
  return credential.value.configured ? 'is-configured' : 'is-unconfigured';
});

const credentialStatusText = computed(() => {
  if (credentialHasError.value) {
    return t('recall.apiKeyStatusError');
  }
  if (!credential.value.configured) {
    return t('recall.apiKeyUnconfigured');
  }
  if (credential.value.maskedPreview) {
    return t('recall.apiKeyConfigured', { preview: credential.value.maskedPreview });
  }
  return t('recall.apiKeyConfiguredNoPreview');
});

function countCodePoints(text: string): number {
  return Array.from(text).length;
}

function sliceCodePoints(text: string, maxCodePoints: number): string {
  const chars = Array.from(text);
  if (chars.length <= maxCodePoints) return text;
  return chars.slice(0, maxCodePoints).join('');
}

function parseOptionalInt(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.floor(num);
}

function parseOptionalThreshold(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return Math.max(
    RECALL_LIMITS.rerankThreshold.min,
    Math.min(RECALL_LIMITS.rerankThreshold.max, num),
  );
}

function resolveBatchSize(): number {
  const raw = draftBatchSize.value;
  if (raw === '' || raw === null || raw === undefined) {
    return props.recallUi.settings.embedding.batchSize;
  }
  const num = Number(raw);
  if (!Number.isFinite(num)) {
    return props.recallUi.settings.embedding.batchSize;
  }
  return Math.max(
    RECALL_LIMITS.embeddingBatchSize.min,
    Math.min(RECALL_LIMITS.embeddingBatchSize.max, Math.floor(num)),
  );
}

const queryInstructionCodePoints = computed(() => countCodePoints(draftQueryInstruction.value));
const isQueryInstructionOverLimit = computed(
  () => queryInstructionCodePoints.value > RECALL_LIMITS.queryInstructionMaxCodePoints,
);

const matchedEmbeddingProfile = computed(() => {
  if (!isEmbedding.value) return null;
  const normalized = draftModel.value.trim().toLowerCase();
  if (!normalized) return null;
  return KNOWN_EMBEDDING_MODEL_PROFILES.find((p) => normalized.includes(p.match)) ?? null;
});

const dimensionsGuardrailWarning = computed<string | null>(() => {
  const profile = matchedEmbeddingProfile.value;
  if (!profile) return null;
  const dim = parseOptionalInt(draftDimensions.value);
  if (dim === null) return null;
  if (profile.allowedDimensions.includes(dim)) return null;
  return t('recall.dimensionsGuardrailWarn', {
    model: profile.label,
    allowed: profile.allowedDimensions.join('/'),
    current: dim,
  });
});

const batchSizeGuardrailWarning = computed<string | null>(() => {
  const profile = matchedEmbeddingProfile.value;
  if (!profile) return null;
  const batch = parseOptionalInt(draftBatchSize.value);
  if (batch === null || batch <= profile.maxBatchSize) return null;
  return t('recall.batchSizeGuardrailWarn', {
    model: profile.label,
    max: profile.maxBatchSize,
    current: batch,
  });
});

function commitConfig(options?: { onlyIfDirty?: boolean }): Promise<void> | void {
  const onlyIfDirty = options?.onlyIfDirty ?? false;

  if (isEmbedding.value) {
    const cur = props.recallUi.settings.embedding;
    const nextEndpoint = draftEndpoint.value.trim();
    const nextModel = draftModel.value.trim();
    const rawDimensions = parseOptionalInt(draftDimensions.value);
    const nextDimensions =
      rawDimensions === null
        ? null
        : Math.max(
            RECALL_LIMITS.embeddingDimensions.min,
            Math.min(RECALL_LIMITS.embeddingDimensions.max, rawDimensions),
          );
    const nextBatch = resolveBatchSize();
    const nextQueryInstruction = sliceCodePoints(
      draftQueryInstruction.value.trim(),
      RECALL_LIMITS.queryInstructionMaxCodePoints,
    );
    const nextUseProxy = draftUseProxy.value;

    draftEndpoint.value = nextEndpoint;
    draftModel.value = nextModel;
    draftDimensions.value = nextDimensions === null ? '' : String(nextDimensions);
    draftBatchSize.value = nextBatch;
    draftQueryInstruction.value = nextQueryInstruction;

    const changed =
      nextEndpoint !== cur.endpoint ||
      nextModel !== cur.model ||
      nextDimensions !== cur.dimensions ||
      nextBatch !== cur.batchSize ||
      nextUseProxy !== cur.useProxy ||
      nextQueryInstruction !== (cur.queryInstruction ?? '');

    if (onlyIfDirty && !changed) return;

    return props.recallUi.updateSettings({
      embedding: {
        ...cur,
        endpoint: nextEndpoint,
        model: nextModel,
        dimensions: nextDimensions,
        batchSize: nextBatch,
        useProxy: nextUseProxy,
        queryInstruction: nextQueryInstruction,
      },
    });
  }

  const cur = props.recallUi.settings.rerank;
  const nextEnabled = draftRerankEnabled.value;
  const nextEndpoint = draftEndpoint.value.trim();
  const nextModel = draftModel.value.trim();
  const nextThreshold = parseOptionalThreshold(draftThreshold.value);
  const nextConcurrency: 2 | 3 = draftConcurrency.value === 3 ? 3 : 2;
  const nextUseProxy = draftUseProxy.value;

  draftEndpoint.value = nextEndpoint;
  draftModel.value = nextModel;
  draftThreshold.value = nextThreshold === null ? '' : String(nextThreshold);
  draftConcurrency.value = nextConcurrency;

  const changed =
    nextEnabled !== cur.enabled ||
    nextEndpoint !== cur.endpoint ||
    nextModel !== cur.model ||
    nextThreshold !== cur.threshold ||
    nextConcurrency !== cur.concurrency ||
    nextUseProxy !== cur.useProxy;

  if (onlyIfDirty && !changed) return;

  return props.recallUi.updateSettings({
    rerank: {
      ...cur,
      enabled: nextEnabled,
      endpoint: nextEndpoint,
      model: nextModel,
      threshold: nextThreshold,
      concurrency: nextConcurrency,
      useProxy: nextUseProxy,
    },
  });
}

// Flushes only valid non-secret drafts; API key input is NEVER auto-saved.
function flushDrafts(): Promise<void> | void {
  return commitConfig({ onlyIfDirty: true });
}

const unregisterDraftFlusher = draftRegistry?.register(flushDrafts);
onUnmounted(() => {
  unregisterDraftFlusher?.();
});

defineExpose({ flushDrafts });

function onFieldCommit() {
  void commitConfig();
}

function applyNovelQueryInstructionPreset() {
  draftQueryInstruction.value = NOVEL_RECALL_QUERY_INSTRUCTION;
  void commitConfig();
}

function onRerankToggle(e: Event) {
  draftRerankEnabled.value = (e.target as HTMLInputElement).checked;
  void commitConfig();
}

function onProxyToggle(e: Event) {
  draftUseProxy.value = (e.target as HTMLInputElement).checked;
  void commitConfig();
}

function onConcurrencyChange(e: Event) {
  const val = Number((e.target as HTMLSelectElement).value);
  draftConcurrency.value = val === 3 ? 3 : 2;
  void commitConfig();
}

function onKeyInput() {
  hasDraftKey.value = Boolean(keyInputRef.value?.value.trim());
  keyNotice.value = null;
  testResult.value = null;
}

async function onSaveKey() {
  const input = keyInputRef.value;
  const raw = input?.value.trim() ?? '';
  if (!raw || isCredBusy.value) return;

  // Clear DOM input immediately so raw secret never lingers
  if (input) {
    input.value = '';
  }
  hasDraftKey.value = false;
  keyBusy.value = true;
  keyNotice.value = null;
  keyNoticeIsError.value = false;
  testResult.value = null;

  try {
    await props.recallUi.saveCredential(props.service, raw);
    if (!credential.value.error && !props.recallUi.credentialError.value) {
      keyNotice.value = t('recall.apiKeySavedHint');
    }
  } catch (err) {
    keyNoticeIsError.value = true;
    keyNotice.value = err instanceof Error ? err.message : String(err);
  } finally {
    keyBusy.value = false;
  }
}

async function onClearKey() {
  if (isCredBusy.value) return;
  if (keyInputRef.value) {
    keyInputRef.value.value = '';
  }
  hasDraftKey.value = false;
  keyBusy.value = true;
  keyNotice.value = null;
  keyNoticeIsError.value = false;
  testResult.value = null;

  try {
    await props.recallUi.clearCredential(props.service);
    if (!credential.value.error && !props.recallUi.credentialError.value) {
      keyNotice.value = t('recall.apiKeyClearedHint');
    }
  } catch (err) {
    keyNoticeIsError.value = true;
    keyNotice.value = err instanceof Error ? err.message : String(err);
  } finally {
    keyBusy.value = false;
  }
}

async function onTestConnection() {
  if (testing.value) return;
  testing.value = true;
  testResult.value = null;
  const started = Date.now();
  const ephemeralApiKey = keyInputRef.value?.value.trim() || undefined;

  try {
    // Flush valid non-secret drafts first (never touches API key input)
    suppressTestInvalidation = true;
    try {
      const pendingFlush = draftRegistry ? draftRegistry.flushAll() : flushDrafts();
      if (pendingFlush) {
        await pendingFlush;
      }
    } finally {
      suppressTestInvalidation = false;
    }

    const rawDimensions = parseOptionalInt(draftDimensions.value);
    const effectiveDimensions =
      rawDimensions === null
        ? null
        : Math.max(
            RECALL_LIMITS.embeddingDimensions.min,
            Math.min(RECALL_LIMITS.embeddingDimensions.max, rawDimensions),
          );
    const effectiveBatchSize = resolveBatchSize();
    const effectiveQueryInstruction = sliceCodePoints(
      draftQueryInstruction.value.trim(),
      RECALL_LIMITS.queryInstructionMaxCodePoints,
    );

    const override = {
      endpoint: draftEndpoint.value.trim(),
      model: draftModel.value.trim(),
      ...(isEmbedding.value
        ? {
            dimensions: effectiveDimensions,
            batchSize: effectiveBatchSize,
            queryInstruction: effectiveQueryInstruction,
          }
        : {}),
      useProxy: draftUseProxy.value,
      ...(ephemeralApiKey ? { ephemeralApiKey } : {}),
    };
    testResult.value = await props.recallUi.testModel(props.service, override);
  } catch (err) {
    testResult.value = {
      ok: false,
      service: props.service,
      latencyMs: Math.max(0, Date.now() - started),
      resolvedUrl: '',
      errorMessage: err instanceof Error ? err.message : String(err),
    };
  } finally {
    testing.value = false;
  }
}

function formatScores(scores: number[]): string {
  return scores.map((s) => (Number.isFinite(s) ? s.toFixed(3) : '—')).join(', ');
}
</script>

<template>
  <section class="ttpr-recall-card ttpr-recall-model-card" :data-service="service">
    <div class="ttpr-recall-card-head ttpr-recall-model-head">
      <div class="ttpr-recall-card-title-wrap">
        <Icon name="plug" :size="15" class="ttpr-recall-card-icon" />
        <h3 class="ttpr-recall-card-title">
          {{ isEmbedding ? t('recall.embeddingTitle') : t('recall.rerankTitle') }}
        </h3>
        <span
          v-if="!isEmbedding"
          class="ttpr-pill ttpr-recall-cred-pill"
          :class="credentialPillClass"
        >
          <Icon :name="credentialHasError ? 'alert' : 'key'" :size="11" />
          <span>{{ credentialStatusText }}</span>
        </span>
      </div>

      <span
        v-if="isEmbedding"
        class="ttpr-pill ttpr-recall-cred-pill"
        :class="credentialPillClass"
      >
        <Icon :name="credentialHasError ? 'alert' : 'key'" :size="11" />
        <span>{{ credentialStatusText }}</span>
      </span>

      <ToggleSwitch
        v-else
        size="md"
        label-position="left"
        class="ttpr-recall-rerank-toggle"
        :checked="draftRerankEnabled"
        :label="t('recall.rerankEnableShort')"
        :aria-label="t('recall.rerankEnable')"
        input-class="ttpr-recall-rerank-toggle-input"
        @change="onRerankToggle"
      />
    </div>

    <div class="ttpr-recall-form-grid">
      <label class="ttpr-recall-field is-full">
        <span class="ttpr-recall-field-label">{{ t('recall.endpointLabel') }}</span>
        <input
          v-model="draftEndpoint"
          type="text"
          :data-model-field="`${service}-endpoint`"
          class="ttpr-input ttpr-mono"
          :placeholder="endpointPlaceholder"
          autocomplete="off"
          spellcheck="false"
          @change="onFieldCommit"
        />
        <span class="ttpr-recall-field-hint">{{ t('recall.endpointHint') }}</span>
      </label>

      <label class="ttpr-recall-field is-full">
        <span class="ttpr-recall-field-label">{{ t('recall.modelLabel') }}</span>
        <input
          v-model="draftModel"
          type="text"
          :data-model-field="`${service}-model`"
          class="ttpr-input ttpr-mono"
          :placeholder="modelPlaceholder"
          autocomplete="off"
          spellcheck="false"
          @change="onFieldCommit"
        />
      </label>

      <template v-if="isEmbedding">
        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.dimensionsLabel') }}</span>
          <input
            v-model="draftDimensions"
            type="number"
            :min="RECALL_LIMITS.embeddingDimensions.min"
            :max="RECALL_LIMITS.embeddingDimensions.max"
            data-embedding-field="dimensions"
            class="ttpr-input ttpr-mono"
            :placeholder="t('recall.dimensionsPlaceholder')"
            @change="onFieldCommit"
          />
          <span class="ttpr-recall-field-hint">{{ t('recall.dimensionsHint') }}</span>
          <span
            v-if="dimensionsGuardrailWarning"
            class="ttpr-recall-guardrail-warn ttpr-recall-dim-warn"
            role="note"
          >
            <Icon name="alert" :size="12" />
            <span>{{ dimensionsGuardrailWarning }}</span>
          </span>
        </label>

        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.batchSizeLabel') }}</span>
          <input
            v-model.number="draftBatchSize"
            type="number"
            :min="RECALL_LIMITS.embeddingBatchSize.min"
            :max="RECALL_LIMITS.embeddingBatchSize.max"
            data-embedding-field="batchSize"
            class="ttpr-input ttpr-mono"
            @change="onFieldCommit"
          />
          <span
            v-if="batchSizeGuardrailWarning"
            class="ttpr-recall-guardrail-warn ttpr-recall-batch-warn"
            role="note"
          >
            <Icon name="alert" :size="12" />
            <span>{{ batchSizeGuardrailWarning }}</span>
          </span>
        </label>

        <div class="ttpr-recall-field is-full">
          <div class="ttpr-recall-label-row">
            <label :for="queryInstructionId" class="ttpr-recall-field-label">
              {{ t('recall.queryInstructionLabel') }}
            </label>
            <div class="ttpr-recall-label-tools">
              <span
                class="ttpr-recall-char-count ttpr-mono"
                :class="{ 'is-over': isQueryInstructionOverLimit }"
              >
                {{
                  t('recall.queryInstructionCount', {
                    count: queryInstructionCodePoints,
                    max: RECALL_LIMITS.queryInstructionMaxCodePoints,
                  })
                }}
              </span>
              <button
                type="button"
                class="ttpr-chip-btn ttpr-recall-preset-btn"
                @click="applyNovelQueryInstructionPreset"
              >
                {{ t('recall.queryInstructionPresetBtn') }}
              </button>
            </div>
          </div>
          <textarea
            :id="queryInstructionId"
            v-model="draftQueryInstruction"
            rows="2"
            data-embedding-field="queryInstruction"
            class="ttpr-input ttpr-recall-instruction-textarea"
            :placeholder="t('recall.queryInstructionPlaceholder')"
            spellcheck="false"
            @change="onFieldCommit"
          />
          <span
            v-if="isQueryInstructionOverLimit"
            class="ttpr-recall-guardrail-warn ttpr-recall-instruction-over-warn"
            role="note"
          >
            <Icon name="alert" :size="12" />
            <span>
              {{
                t('recall.queryInstructionOverLimit', {
                  max: RECALL_LIMITS.queryInstructionMaxCodePoints,
                })
              }}
            </span>
          </span>
          <span class="ttpr-recall-field-hint">{{ t('recall.queryInstructionHint') }}</span>
        </div>
      </template>

      <template v-else>
        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.thresholdLabel') }}</span>
          <input
            v-model="draftThreshold"
            type="number"
            step="0.05"
            :min="RECALL_LIMITS.rerankThreshold.min"
            :max="RECALL_LIMITS.rerankThreshold.max"
            data-rerank-field="threshold"
            class="ttpr-input ttpr-mono"
            :placeholder="t('recall.thresholdPlaceholder')"
            @change="onFieldCommit"
          />
        </label>

        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.concurrencyLabel') }}</span>
          <select
            class="ttpr-select ttpr-mono"
            :value="draftConcurrency"
            @change="onConcurrencyChange"
          >
            <option :value="2">2</option>
            <option :value="3">3</option>
          </select>
        </label>

        <div class="ttpr-recall-field is-full">
          <div class="ttpr-recall-helper-callout">
            <Icon name="info" :size="13" />
            <span>{{ t('recall.rerankHelperCallout') }}</span>
          </div>
        </div>
      </template>
    </div>

    <div class="ttpr-recall-model-footer">
      <div class="ttpr-recall-switch-row">
        <ToggleSwitch
          size="md"
          label-position="left"
          class="ttpr-switch-row-full"
          :checked="draftUseProxy"
          :label="t('recall.useProxy')"
          :input-class="`ttpr-recall-proxy-toggle-${service}`"
          @change="onProxyToggle"
        />
      </div>

      <!-- Isolated API Key Vault (2-row layout prevents placeholder clipping) -->
      <div class="ttpr-recall-key-box">
        <div class="ttpr-recall-key-head">
          <span class="ttpr-recall-field-label">{{ t('recall.apiKeyLabel') }}</span>
        </div>
        <input
          ref="keyInputRef"
          type="password"
          class="ttpr-input ttpr-mono ttpr-recall-key-input"
          :placeholder="t('recall.apiKeyPlaceholder')"
          :disabled="isCredBusy"
          autocomplete="off"
          spellcheck="false"
          @input="onKeyInput"
          @keydown.enter.prevent="onSaveKey"
        />
        <div class="ttpr-recall-key-actions">
          <button
            type="button"
            class="ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn"
            :disabled="!credential.configured || isCredBusy"
            @click="onClearKey"
          >
            {{ t('recall.apiKeyClear') }}
          </button>
          <button
            type="button"
            class="ttpr-btn ttpr-recall-btn-primary ttpr-recall-save-key-btn"
            :disabled="!hasDraftKey || isCredBusy"
            @click="onSaveKey"
          >
            {{ isCredBusy ? t('recall.apiKeySaving') : t('recall.apiKeySave') }}
          </button>
        </div>
        <div
          v-if="credential.error"
          class="ttpr-recall-cred-error"
          role="alert"
        >
          <Icon name="alert" :size="13" />
          <span>{{ credential.error }}</span>
        </div>
        <div
          v-if="keyNotice"
          class="ttpr-recall-key-notice"
          :class="{ 'is-error': keyNoticeIsError }"
        >
          {{ keyNotice }}
        </div>
      </div>

      <div class="ttpr-recall-card-actions">
        <button
          type="button"
          class="ttpr-btn ttpr-btn-block ttpr-recall-test-btn"
          :disabled="testing"
          @click="onTestConnection"
        >
          <Icon name="plug" :size="13" />
          <span>{{ testing ? t('recall.testing') : t('recall.testConnection') }}</span>
        </button>
      </div>

      <div
        v-if="testResult"
        class="ttpr-recall-test-result"
        :class="testResult.ok ? 'is-ok' : 'is-err'"
        role="status"
      >
        <div class="ttpr-recall-test-head">
          <strong>
            {{
              testResult.ok
                ? t('recall.testOk', { ms: Math.round(testResult.latencyMs) })
                : t('recall.testFailed', { ms: Math.round(testResult.latencyMs) })
            }}
          </strong>
          <span
            v-if="!testResult.ok && testResult.errorCode"
            class="ttpr-pill ttpr-mono ttpr-recall-test-error-code"
          >
            {{ t('recall.testErrorCode', { code: testResult.errorCode }) }}
          </span>
          <span v-if="testResult.ok && testResult.dimensions !== undefined" class="ttpr-mono">
            {{ t('recall.testDimensions', { dim: testResult.dimensions }) }}
          </span>
          <span
            v-if="testResult.testedWithInstruction"
            class="ttpr-pill ttpr-pill-accent ttpr-recall-test-instruction-badge"
          >
            {{ t('recall.testWithInstruction') }}
          </span>
          <span
            v-if="testResult.ok && testResult.sampleScores && testResult.sampleScores.length > 0"
            class="ttpr-mono"
          >
            {{ t('recall.testScores', { scores: formatScores(testResult.sampleScores) }) }}
          </span>
        </div>
        <div v-if="testResult.resolvedUrl" class="ttpr-recall-test-url ttpr-mono">
          {{ t('recall.testResolvedUrl', { url: testResult.resolvedUrl }) }}
        </div>
        <div v-if="!testResult.ok && testErrorDetail" class="ttpr-recall-test-err">
          {{ testErrorDetail }}
        </div>
      </div>
    </div>
  </section>
</template>
