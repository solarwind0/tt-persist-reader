<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ComparisonKind } from '../contracts';
import type { FileTreeNode } from '../core/manifest-replay';
import { isMarkdownPath } from '../core/markdown';
import { useI18n } from '../i18n';
import Icon from './Icon.vue';

const props = defineProps<{
  node: FileTreeNode;
  depth: number;
  selectedPath: string | null;
}>();

const emit = defineEmits<{
  select: [path: string];
}>();

const { t } = useI18n();
const open = ref(true);

const diffKind = computed<ComparisonKind | undefined>(() => props.node.diffKind);

const fileIconName = computed(() =>
  isMarkdownPath(props.node.name) ? 'file-text' : 'file-code',
);

function badgeLabel(kind?: ComparisonKind): string {
  if (kind === 'added') return t('files.badgeAdded');
  if (kind === 'modified') return t('files.badgeModified');
  if (kind === 'deleted') return t('files.badgeDeleted');
  if (kind === 'unknown') return t('files.badgeUnknown');
  return '';
}

function onClick() {
  if (props.node.kind === 'directory') {
    open.value = !open.value;
  } else {
    emit('select', props.node.path);
  }
}
</script>

<template>
  <div class="ttpr-tree-item-wrap">
    <button
      type="button"
      class="ttpr-tree-row"
      :class="{
        'is-dir': node.kind === 'directory',
        'is-file': node.kind === 'file',
        'is-selected': node.kind === 'file' && node.path === selectedPath,
        'is-deleted': node.kind === 'file' && diffKind === 'deleted',
      }"
      :style="{ paddingLeft: `${8 + depth * 15}px` }"
      :title="node.path"
      @click="onClick"
    >
      <span class="ttpr-tree-caret" aria-hidden="true">
        <Icon
          v-if="node.kind === 'directory'"
          :name="open ? 'chevron-down' : 'chevron-right'"
          :size="12"
        />
      </span>
      <Icon
        class="ttpr-tree-icon"
        :name="node.kind === 'directory' ? (open ? 'folder-open' : 'folder') : fileIconName"
        :size="14"
      />
      <span class="ttpr-tree-name">{{ node.name }}</span>
      <span
        v-if="node.kind === 'directory' && node.changedDescendants > 0"
        class="ttpr-dir-count"
      >
        {{ node.changedDescendants }}
      </span>
      <span
        v-else-if="node.kind === 'file' && diffKind && diffKind !== 'unchanged'"
        class="ttpr-file-badge"
        :class="`is-${diffKind}`"
        :title="diffKind === 'unknown' ? t('diff.unknownPresence') : undefined"
      >
        {{ badgeLabel(diffKind) }}
      </span>
    </button>

    <div v-if="node.kind === 'directory' && open && node.children.length > 0" class="ttpr-tree-children">
      <FileTreeNode
        v-for="child in node.children"
        :key="`${child.kind}:${child.path}`"
        :node="child"
        :depth="depth + 1"
        :selected-path="selectedPath"
        @select="emit('select', $event)"
      />
    </div>
  </div>
</template>
