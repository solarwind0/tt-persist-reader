<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import FileTreeNode from './FileTreeNode.vue';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
}>();

const { t } = useI18n();
const manualInput = ref('');
const manualError = ref<string | null>(null);

const workspaceNotice = computed<string | null>(() => {
  const avail = props.controller.workspaceAvailability?.value;
  if (avail === 'unavailable') return t('files.workspaceUnavailable');
  if (avail === 'suspected_slim') return t('files.workspaceSuspectedSlim');
  return null;
});

async function submitManualPath() {
  manualError.value = null;
  const raw = manualInput.value.trim();
  if (!raw) return;

  const res = await props.controller.openManualPath(raw);
  if (res.kind === 'opened') {
    manualInput.value = '';
    return;
  }
  if (res.kind === 'cancelled') {
    return;
  }
  if (res.kind === 'invalid') {
    manualError.value = t('files.manualInvalid');
    return;
  }
  if (res.kind === 'missing') {
    props.controller.showToast(t('reader.fileNotFound', { path: raw }));
  } else if (res.kind === 'directory') {
    props.controller.showToast(t('reader.directoryError', { path: raw }));
  } else if (res.kind === 'unavailable') {
    props.controller.showToast(t('reader.fileUnavailable', { path: raw }));
  } else if (res.kind === 'error') {
    props.controller.showToast(t('reader.readError', { message: res.message }));
  }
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
          v-if="workspaceNotice"
          class="ttpr-inline-hint is-warning ttpr-workspace-notice"
        >
          {{ workspaceNotice }}
        </div>

        <div
          v-if="controller.currentManifest.value?.mayBeIncomplete && controller.viewMode.value !== 'diff'"
          class="ttpr-inline-hint"
        >
          {{ t('files.manifestIncomplete') }}
        </div>

        <div v-if="controller.fileTree.value.length > 0" class="ttpr-tree-root">
          <FileTreeNode
            v-for="node in controller.fileTree.value"
            :key="`${node.kind}:${node.path}`"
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
          @input="manualError = null"
        />
        <button type="submit" class="ttpr-chip-btn">
          {{ t('files.manualOpen') }}
        </button>
      </div>
      <div v-if="manualError" class="ttpr-error-text">{{ manualError }}</div>
    </form>
  </aside>
</template>
