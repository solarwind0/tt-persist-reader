<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useI18n } from '../../i18n';
import type {
  ModelServiceKind,
  ModelTestResult,
  RecallUiPort,
} from '../../recall/contracts';
import Icon from '../Icon.vue';

const props = defineProps<{
  service: ModelServiceKind;
  recallUi: RecallUiPort;
}>();

const { t } = useI18n();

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

// Non-sensitive local drafts synced with settings so testModel uses live typed values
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
const draftBatchSize = ref<number>(props.recallUi.settings.embedding.batchSize);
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

// Isolated uncontrolled API key input: raw key is NEVER stored in Vue state
const keyInputRef = ref<HTMLInputElement | null>(null);
const hasDraftKey = ref(false);
const keyBusy = ref(false);
const keyNotice = ref<string | null>(null);
const keyNoticeIsError = ref(false);

const testing = ref(false);
const testResult = ref<ModelTestResult | null>(null);

const credentialStatusText = computed(() => {
  if (!credential.value.configured) {
    return t('recall.apiKeyUnconfigured');
  }
  if (credential.value.maskedPreview) {
    return t('recall.apiKeyConfigured', { preview: credential.value.maskedPreview });
  }
  return t('recall.apiKeyConfiguredNoPreview');
});

function parseOptionalInt(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.floor(num);
}

function parseOptionalFloat(raw: string | number | null | undefined): number | null {
  if (raw === null || raw === undefined) return null;
  const trimmed = String(raw).trim();
  if (!trimmed) return null;
  const num = Number(trimmed);
  if (!Number.isFinite(num)) return null;
  return num;
}

function commitConfig() {
  if (isEmbedding.value) {
    const rawDimensions = parseOptionalInt(draftDimensions.value);
    const dimensions = rawDimensions === null ? null : Math.min(65536, rawDimensions);
    draftDimensions.value = dimensions === null ? '' : String(dimensions);
    const batch = Number.isFinite(draftBatchSize.value)
      ? Math.max(1, Math.min(128, Math.floor(draftBatchSize.value)))
      : props.recallUi.settings.embedding.batchSize;
    draftBatchSize.value = batch;
    const queryInstruction = draftQueryInstruction.value.trim().slice(0, 500);
    draftQueryInstruction.value = queryInstruction;
    void props.recallUi.updateSettings({
      embedding: {
        ...props.recallUi.settings.embedding,
        endpoint: draftEndpoint.value.trim(),
        model: draftModel.value.trim(),
        dimensions,
        batchSize: batch,
        useProxy: draftUseProxy.value,
        queryInstruction,
      },
    });
  } else {
    void props.recallUi.updateSettings({
      rerank: {
        ...props.recallUi.settings.rerank,
        enabled: draftRerankEnabled.value,
        endpoint: draftEndpoint.value.trim(),
        model: draftModel.value.trim(),
        threshold: parseOptionalFloat(draftThreshold.value),
        concurrency: draftConcurrency.value === 3 ? 3 : 2,
        useProxy: draftUseProxy.value,
      },
    });
  }
}

function applyNovelQueryInstructionPreset() {
  draftQueryInstruction.value = NOVEL_RECALL_QUERY_INSTRUCTION;
  commitConfig();
}

function onRerankToggle(e: Event) {
  draftRerankEnabled.value = (e.target as HTMLInputElement).checked;
  commitConfig();
}

function onProxyToggle(e: Event) {
  draftUseProxy.value = (e.target as HTMLInputElement).checked;
  commitConfig();
}

function onConcurrencyChange(e: Event) {
  const val = Number((e.target as HTMLSelectElement).value);
  draftConcurrency.value = val === 3 ? 3 : 2;
  commitConfig();
}

function onKeyInput() {
  hasDraftKey.value = Boolean(keyInputRef.value?.value.trim());
  keyNotice.value = null;
}

async function onSaveKey() {
  const input = keyInputRef.value;
  const raw = input?.value.trim() ?? '';
  if (!raw || keyBusy.value) return;

  // Clear DOM input immediately so raw secret never lingers
  if (input) {
    input.value = '';
  }
  hasDraftKey.value = false;
  keyBusy.value = true;
  keyNotice.value = null;
  keyNoticeIsError.value = false;

  try {
    await props.recallUi.saveCredential(props.service, raw);
    keyNotice.value = t('recall.apiKeySavedHint');
  } catch (err) {
    keyNoticeIsError.value = true;
    keyNotice.value = err instanceof Error ? err.message : String(err);
  } finally {
    keyBusy.value = false;
  }
}

async function onClearKey() {
  if (keyBusy.value) return;
  if (keyInputRef.value) {
    keyInputRef.value.value = '';
  }
  hasDraftKey.value = false;
  keyBusy.value = true;
  keyNotice.value = null;
  keyNoticeIsError.value = false;

  try {
    await props.recallUi.clearCredential(props.service);
    keyNotice.value = t('recall.apiKeyClearedHint');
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
    const override = {
      endpoint: draftEndpoint.value.trim(),
      model: draftModel.value.trim(),
      ...(isEmbedding.value ? { dimensions: parseOptionalInt(draftDimensions.value) } : {}),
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
    <div class="ttpr-recall-card-head">
      <div class="ttpr-recall-card-title-wrap">
        <Icon name="plug" :size="15" class="ttpr-recall-card-icon" />
        <h3 class="ttpr-recall-card-title">
          {{ isEmbedding ? t('recall.embeddingTitle') : t('recall.rerankTitle') }}
        </h3>
      </div>

      <span
        class="ttpr-pill ttpr-recall-cred-pill"
        :class="credential.configured ? 'is-configured' : 'is-unconfigured'"
      >
        <Icon name="key" :size="11" />
        <span>{{ credentialStatusText }}</span>
      </span>
    </div>

    <label v-if="!isEmbedding" class="ttpr-recall-check ttpr-recall-rerank-toggle">
      <input
        type="checkbox"
        :checked="draftRerankEnabled"
        @change="onRerankToggle"
      />
      <span>{{ t('recall.rerankEnable') }}</span>
    </label>

    <div class="ttpr-recall-form-grid">
      <label class="ttpr-recall-field is-full">
        <span class="ttpr-recall-field-label">{{ t('recall.endpointLabel') }}</span>
        <input
          v-model="draftEndpoint"
          type="text"
          class="ttpr-input ttpr-mono"
          :placeholder="endpointPlaceholder"
          autocomplete="off"
          spellcheck="false"
          @change="commitConfig"
        />
        <span class="ttpr-recall-field-hint">{{ t('recall.endpointHint') }}</span>
      </label>

      <label class="ttpr-recall-field is-full">
        <span class="ttpr-recall-field-label">{{ t('recall.modelLabel') }}</span>
        <input
          v-model="draftModel"
          type="text"
          class="ttpr-input ttpr-mono"
          :placeholder="modelPlaceholder"
          autocomplete="off"
          spellcheck="false"
          @change="commitConfig"
        />
      </label>

      <template v-if="isEmbedding">
        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.dimensionsLabel') }}</span>
          <input
            v-model="draftDimensions"
            type="number"
            min="1"
            max="65536"
            data-embedding-field="dimensions"
            class="ttpr-input ttpr-mono"
            :placeholder="t('recall.dimensionsPlaceholder')"
            @change="commitConfig"
          />
          <span class="ttpr-recall-field-hint">{{ t('recall.dimensionsHint') }}</span>
        </label>

        <label class="ttpr-recall-field">
          <span class="ttpr-recall-field-label">{{ t('recall.batchSizeLabel') }}</span>
          <input
            v-model.number="draftBatchSize"
            type="number"
            min="1"
            max="128"
            data-embedding-field="batchSize"
            class="ttpr-input ttpr-mono"
            @change="commitConfig"
          />
        </label>

        <div class="ttpr-recall-field is-full">
          <div class="ttpr-recall-label-row">
            <label :for="queryInstructionId" class="ttpr-recall-field-label">
              {{ t('recall.queryInstructionLabel') }}
            </label>
            <button
              type="button"
              class="ttpr-chip-btn ttpr-recall-preset-btn"
              @click="applyNovelQueryInstructionPreset"
            >
              {{ t('recall.queryInstructionPresetBtn') }}
            </button>
          </div>
          <textarea
            :id="queryInstructionId"
            v-model="draftQueryInstruction"
            rows="2"
            maxlength="500"
            data-embedding-field="queryInstruction"
            class="ttpr-input ttpr-recall-instruction-textarea"
            :placeholder="t('recall.queryInstructionPlaceholder')"
            spellcheck="false"
            @change="commitConfig"
          />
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
            min="0"
            max="1"
            class="ttpr-input ttpr-mono"
            :placeholder="t('recall.thresholdPlaceholder')"
            @change="commitConfig"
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
      </template>
    </div>

    <label class="ttpr-recall-check">
      <input
        type="checkbox"
        :checked="draftUseProxy"
        @change="onProxyToggle"
      />
      <span>{{ t('recall.useProxy') }}</span>
    </label>

    <!-- Isolated API Key Box -->
    <div class="ttpr-recall-key-box">
      <div class="ttpr-recall-field-label">{{ t('recall.apiKeyLabel') }}</div>
      <div class="ttpr-recall-key-row">
        <input
          ref="keyInputRef"
          type="password"
          class="ttpr-input ttpr-mono ttpr-recall-key-input"
          :placeholder="t('recall.apiKeyPlaceholder')"
          autocomplete="off"
          spellcheck="false"
          @input="onKeyInput"
          @keydown.enter.prevent="onSaveKey"
        />
        <button
          type="button"
          class="ttpr-btn ttpr-recall-save-key-btn"
          :disabled="!hasDraftKey || keyBusy"
          @click="onSaveKey"
        >
          {{ keyBusy ? t('recall.apiKeySaving') : t('recall.apiKeySave') }}
        </button>
        <button
          type="button"
          class="ttpr-btn ttpr-btn-ghost ttpr-recall-clear-key-btn"
          :disabled="!credential.configured || keyBusy"
          @click="onClearKey"
        >
          {{ t('recall.apiKeyClear') }}
        </button>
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
        class="ttpr-btn ttpr-recall-test-btn"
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
        <span v-if="testResult.ok && testResult.dimensions !== undefined" class="ttpr-mono">
          {{ t('recall.testDimensions', { dim: testResult.dimensions }) }}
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
      <div v-if="!testResult.ok && testResult.errorMessage" class="ttpr-recall-test-err">
        {{ testResult.errorMessage }}
      </div>
    </div>
  </section>
</template>
