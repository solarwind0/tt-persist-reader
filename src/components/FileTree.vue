<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import FileTreeNode from './FileTreeNode.vue';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
}>();

const { t } = useI18n();
const manualInput = ref('');
const manualError = ref(false);

async function submitManualPath() {
  manualError.value = false;
  const raw = manualInput.value.trim();
  if (!raw) return;
  const normalized = raw.startsWith('persist/') ? raw : `persist/${raw.replace(/^\/+/, '')}`;
  const ok = await props.controller.openManualPath(normalized);
  if (!ok) {
    manualError.value = true;
    return;
  }
  manualInput.value = '';
}
</script>

<template>
  <aside class="ttpr-pane ttpr-files-pane">
    <div class="ttpr-pane-header">
      <span class="ttpr-pane-title">
        <Icon name="folder" :size="13" />
        <span>{{ t('files.title') }}</span>
      </span>
      <label class="ttpr-filter-toggle">
        <input
          type="checkbox"
          :checked="controller.onlyChangedFiles.value"
          @change="controller.setOnlyChangedFiles(($event.target as HTMLInputElement).checked)"
        />
        <span>
          {{
            controller.viewMode.value === 'diff'
              ? t('files.diffOnly')
              : t('files.changedOnly')
          }}
        </span>
      </label>
    </div>

    <div class="ttpr-pane-scroll">
      <div v-if="controller.manifestLoading.value" class="ttpr-empty-small">
        {{ t('app.loading') }}
      </div>

      <template v-else>
        <div
          v-if="controller.currentManifest.value?.mayBeIncomplete && controller.viewMode.value !== 'diff'"
          class="ttpr-inline-hint"
        >
          {{ t('files.prunedWarning') }}
        </div>

        <div v-if="controller.fileTree.value.length > 0" class="ttpr-tree-root">
          <FileTreeNode
            v-for="node in controller.fileTree.value"
            :key="node.path"
            :node="node"
            :depth="0"
            :selected-path="controller.selectedFilePath.value"
            @select="controller.selectFile($event)"
          />
        </div>

        <div v-else class="ttpr-empty-small">
          {{ controller.onlyChangedFiles.value ? t('files.emptyFiltered') : t('files.empty') }}
        </div>
      </template>
    </div>

    <form class="ttpr-manual-form" @submit.prevent="submitManualPath">
      <div class="ttpr-manual-row">
        <input
          v-model="manualInput"
          type="text"
          class="ttpr-input"
          :placeholder="t('files.manualPlaceholder')"
          autocomplete="off"
          spellcheck="false"
        />
        <button type="submit" class="ttpr-chip-btn">
          {{ t('files.manualOpen') }}
        </button>
      </div>
      <div v-if="manualError" class="ttpr-error-text">{{ t('files.manualInvalid') }}</div>
    </form>
  </aside>
</template>
