<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import type { TocItem } from '../core/markdown';
import type { SettingsStore } from '../host/settings-store';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';
import Icon from './Icon.vue';

const props = defineProps<{
  controller: ReaderController;
  settings: SettingsStore;
}>();

const { t } = useI18n();

const INITIAL_CHUNKS = 3;
const CHUNK_STEP = 3;

const scrollEl = ref<HTMLElement | null>(null);
const sentinelEl = ref<HTMLElement | null>(null);
const renderedCount = ref(INITIAL_CHUNKS);
const showFrontmatter = ref(false);
const copied = ref(false);
const expandingAll = ref(false);

let observer: IntersectionObserver | null = null;
let copyTimer: ReturnType<typeof setTimeout> | null = null;
let expandRafId: number | null = null;

const activeFile = computed(() => props.controller.activeFile.value);
const doc = computed(() => activeFile.value.document ?? null);
const isRaw = computed(() => props.controller.viewMode.value === 'raw');

const totalChunks = computed(() => doc.value?.chunks.length ?? 0);
const visibleChunks = computed(() => {
  if (!doc.value) return [];
  const count = Math.min(renderedCount.value, doc.value.chunks.length);
  return doc.value.chunks.slice(0, count);
});
const remainingChunks = computed(() => Math.max(0, totalChunks.value - visibleChunks.value.length));

const renderedChunkHtmlList = computed(() => {
  void props.settings.state.markdownRenderer;
  if (isRaw.value || !doc.value) return [];
  return visibleChunks.value.map((chunk) => ({
    index: chunk.index,
    startLine: chunk.startLine,
    endLine: chunk.endLine,
    html: props.controller.renderChunkHtml(chunk.index),
  }));
});

const fileSizeKb = computed(() => {
  const chars = doc.value?.totalChars ?? 0;
  return Math.max(1, Math.round(chars / 1024));
});

function cancelBatchExpand() {
  if (expandRafId !== null) {
    cancelAnimationFrame(expandRafId);
    expandRafId = null;
  }
  expandingAll.value = false;
}

function resetForNewFile() {
  cancelBatchExpand();
  showFrontmatter.value = false;
  renderedCount.value = INITIAL_CHUNKS;
  if (scrollEl.value) {
    scrollEl.value.scrollTop = 0;
  }
}

watch(
  () => `${activeFile.value.path}::${activeFile.value.file?.sha256 ?? ''}::${props.controller.viewMode.value}`,
  () => {
    resetForNewFile();
  },
);

function loadMoreChunks() {
  if (remainingChunks.value <= 0) return;
  renderedCount.value = Math.min(totalChunks.value, renderedCount.value + CHUNK_STEP);
}

function expandToChunk(targetChunkIndex: number, onDone?: () => void) {
  cancelBatchExpand();
  const desired = Math.min(totalChunks.value, targetChunkIndex + 1);
  if (renderedCount.value >= desired) {
    onDone?.();
    return;
  }

  const diff = desired - renderedCount.value;
  if (diff <= 6) {
    renderedCount.value = desired;
    void nextTick(() => onDone?.());
    return;
  }

  expandingAll.value = true;
  const step = () => {
    renderedCount.value = Math.min(desired, renderedCount.value + 4);
    if (renderedCount.value < desired) {
      expandRafId = requestAnimationFrame(step);
    } else {
      expandRafId = null;
      expandingAll.value = false;
      void nextTick(() => onDone?.());
    }
  };
  expandRafId = requestAnimationFrame(step);
}

function loadAllChunks() {
  if (totalChunks.value <= 0) return;
  expandToChunk(totalChunks.value - 1);
}

function jumpToTop() {
  scrollEl.value?.scrollTo({ top: 0, behavior: 'smooth' });
}

function jumpToBottom() {
  if (totalChunks.value <= 0) return;
  expandToChunk(totalChunks.value - 1, () => {
    if (scrollEl.value) {
      scrollEl.value.scrollTo({ top: scrollEl.value.scrollHeight, behavior: 'smooth' });
    }
  });
}

function jumpToTocItem(item: TocItem) {
  if (typeof window !== 'undefined' && window.innerWidth <= 1060 && props.controller.showToc.value) {
    props.controller.toggleToc();
  }
  expandToChunk(item.chunkIndex, () => {
    const container = scrollEl.value;
    if (!container) return;
    const escaped = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(item.id) : item.id;
    const target =
      container.querySelector<HTMLElement>(`[data-ttpr-heading-id="${escaped}"]`) ??
      container.querySelector<HTMLElement>(`#${escaped}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

async function copyRawText() {
  const raw = activeFile.value.file?.text;
  if (raw === undefined) return;

  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(raw);
      ok = true;
    }
  } catch {
    ok = false;
  }

  if (!ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = raw;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      ok = true;
    } catch {
      ok = false;
    }
  }

  if (ok) {
    copied.value = true;
    if (copyTimer !== null) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
      copyTimer = null;
    }, 1600);
  }
}

async function onMarkdownClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  const anchor = target?.closest('a') as HTMLAnchorElement | null;
  if (!anchor) return;

  const internalHref = anchor.getAttribute('data-ttpr-href');
  if (internalHref) {
    e.preventDefault();
    const ok = await props.controller.navigateInternalLink(internalHref);
    if (!ok) {
      props.controller.showToast(t('reader.linkNotFound', { path: internalHref }));
    }
    return;
  }

  const href = anchor.getAttribute('href') ?? '';
  if (href.startsWith('#') && href.length > 1) {
    e.preventDefault();
    const slug = href.slice(1).toLowerCase();
    const matched = doc.value?.toc.find(
      (item) =>
        item.id.toLowerCase() === slug ||
        item.id.toLowerCase() === `ttpr-h-${slug}` ||
        item.text.toLowerCase() === slug,
    );
    if (matched) {
      jumpToTocItem(matched);
    }
  }
}

function setupObserver() {
  observer?.disconnect();
  observer = null;
  if (typeof IntersectionObserver === 'undefined' || !scrollEl.value || !sentinelEl.value) {
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        loadMoreChunks();
      }
    },
    {
      root: scrollEl.value,
      rootMargin: '420px 0px',
    },
  );
  observer.observe(sentinelEl.value);
}

watch(
  [scrollEl, sentinelEl, () => remainingChunks.value > 0],
  () => {
    void nextTick(() => setupObserver());
  },
  { flush: 'post' },
);

onMounted(() => {
  setupObserver();
});

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
  cancelBatchExpand();
  if (copyTimer !== null) clearTimeout(copyTimer);
});
</script>

<template>
  <section class="ttpr-reader-shell">
    <!-- Quiet Sub-bar -->
    <div v-if="activeFile.path" class="ttpr-reader-toolbar">
      <div class="ttpr-reader-path-group">
        <span class="ttpr-mono ttpr-reader-path" :title="activeFile.path">{{ activeFile.path }}</span>
        <span v-if="doc" class="ttpr-dim ttpr-stats-pill">
          {{ t('reader.linesStats', { lines: doc.totalLines, chars: doc.totalChars }) }}
        </span>
      </div>

      <div class="ttpr-reader-tools">
        <button
          v-if="doc?.isLarge"
          type="button"
          class="ttpr-chip-btn"
          @click="jumpToTop"
        >
          <Icon name="arrow-up" :size="12" />
          <span>{{ t('reader.jumpTop') }}</span>
        </button>
        <button
          v-if="doc?.isLarge"
          type="button"
          class="ttpr-chip-btn is-accent"
          @click="jumpToBottom"
        >
          <Icon name="arrow-down" :size="12" />
          <span>{{ t('reader.jumpBottom') }}</span>
        </button>
        <button
          v-if="doc?.isMarkdown && !isRaw && doc.toc.length > 0"
          type="button"
          class="ttpr-chip-btn"
          :class="{ 'is-active': controller.showToc.value }"
          @click="controller.toggleToc()"
        >
          <Icon name="toc" :size="12" />
          <span>{{ t('reader.toc') }}</span>
          <span class="ttpr-chip-count">{{ doc.toc.length }}</span>
        </button>
        <button
          v-if="activeFile.status === 'ready'"
          type="button"
          class="ttpr-chip-btn"
          @click="copyRawText"
        >
          <Icon :name="copied ? 'check' : 'copy'" :size="12" />
          <span>{{ copied ? t('reader.copied') : t('reader.copy') }}</span>
        </button>
      </div>
    </div>

    <!-- Large file progressive rendering notice -->
    <div v-if="activeFile.status === 'ready' && doc?.isLarge" class="ttpr-large-notice">
      <span>
        {{ t('reader.largeFileNotice', { lines: doc.totalLines, kb: fileSizeKb }) }}
        ·
        {{
          t('reader.chunkProgress', {
            loaded: visibleChunks.length,
            total: totalChunks,
            lines: doc.totalLines,
          })
        }}
      </span>
      <button
        v-if="remainingChunks > 0"
        type="button"
        class="ttpr-chip-btn"
        :disabled="expandingAll"
        @click="loadAllChunks"
      >
        {{ t('reader.loadAllChunks') }}
      </button>
    </div>

    <!-- Calm Reading Canvas + Optional TOC -->
    <div class="ttpr-reader-body-wrap">
      <div ref="scrollEl" class="ttpr-reader-scroll">
        <div v-if="activeFile.status === 'idle'" class="ttpr-empty-state">
          <Icon name="file-text" :size="26" class="ttpr-empty-icon" />
          <span>{{ t('reader.selectFile') }}</span>
        </div>

        <div v-else-if="activeFile.status === 'loading'" class="ttpr-empty-state">
          {{ t('app.loading') }}
        </div>

        <div v-else-if="activeFile.status === 'deleted'" class="ttpr-empty-state">
          <p>{{ t('reader.fileDeletedInVersion', { path: activeFile.path }) }}</p>
          <button
            v-if="controller.selectedParentVersion.value"
            type="button"
            class="ttpr-btn"
            @click="controller.compareWithParent()"
          >
            {{ t('versions.compareParent') }}
          </button>
        </div>

        <div v-else-if="activeFile.status === 'missing'" class="ttpr-empty-state">
          {{ t('reader.fileNotFound', { path: activeFile.path }) }}
        </div>

        <div v-else-if="activeFile.status === 'directory'" class="ttpr-empty-state">
          {{ t('reader.directoryError', { path: activeFile.path }) }}
        </div>

        <div v-else-if="activeFile.status === 'error'" class="ttpr-empty-state ttpr-error-text">
          {{ t('reader.readError', { message: activeFile.errorMessage ?? '' }) }}
        </div>

        <template v-else-if="activeFile.status === 'ready' && doc">
          <div class="ttpr-reading-column">
            <!-- Collapsible Frontmatter -->
            <div v-if="doc.frontmatter && !isRaw" class="ttpr-frontmatter">
              <button
                type="button"
                class="ttpr-frontmatter-toggle"
                @click="showFrontmatter = !showFrontmatter"
              >
                <Icon :name="showFrontmatter ? 'chevron-down' : 'chevron-right'" :size="13" />
                <span>{{ t('reader.frontmatter') }}</span>
              </button>
              <pre v-if="showFrontmatter" class="ttpr-frontmatter-body">{{ doc.frontmatter }}</pre>
            </div>

            <!-- Raw Mode (Chunked) -->
            <div v-if="isRaw" class="ttpr-raw-doc">
              <div
                v-for="chunk in visibleChunks"
                :key="`raw-${chunk.index}`"
                class="ttpr-chunk-block ttpr-raw-chunk"
              >
                <div v-if="totalChunks > 1" class="ttpr-chunk-line-tag">
                  L{{ chunk.startLine }}–{{ chunk.endLine }}
                </div>
                <pre class="ttpr-raw-pre">{{ chunk.text }}</pre>
              </div>
            </div>

            <!-- Rendered Markdown / Plain Code (Chunked + content-visibility: auto) -->
            <article
              v-else
              class="ttpr-markdown-body"
              @click="onMarkdownClick"
            >
              <section
                v-for="chunk in renderedChunkHtmlList"
                :key="`md-${chunk.index}`"
                class="ttpr-chunk-block"
                v-html="chunk.html"
              />
            </article>

            <!-- Progressive Load Sentinel -->
            <div v-if="remainingChunks > 0" ref="sentinelEl" class="ttpr-chunk-footer">
              <button type="button" class="ttpr-btn" @click="loadMoreChunks">
                {{ t('reader.loadMoreChunks', { n: remainingChunks }) }}
              </button>
              <button
                type="button"
                class="ttpr-btn ttpr-btn-ghost"
                :disabled="expandingAll"
                @click="loadAllChunks"
              >
                {{ t('reader.loadAllChunks') }}
              </button>
            </div>
          </div>
        </template>
      </div>

      <!-- Document TOC Outline -->
      <aside
        v-if="activeFile.status === 'ready' && doc?.isMarkdown && !isRaw && controller.showToc.value && doc.toc.length > 0"
        class="ttpr-toc-pane"
      >
        <div class="ttpr-toc-header">
          <span>{{ t('reader.toc') }}</span>
        </div>
        <nav class="ttpr-toc-list">
          <button
            v-for="item in doc.toc"
            :key="item.id"
            type="button"
            class="ttpr-toc-item"
            :class="`is-level-${item.level}`"
            :title="item.text"
            @click="jumpToTocItem(item)"
          >
            {{ item.text }}
          </button>
        </nav>
      </aside>
    </div>
  </section>
</template>
