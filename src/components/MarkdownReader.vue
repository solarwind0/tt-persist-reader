<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import type { RawChunk } from '../contracts';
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
const PRELOAD_ROOT_MARGIN_PX = 420;
const TOC_NARROW_BREAKPOINT = 1060;

const scrollEl = ref<HTMLElement | null>(null);
const sentinelEl = ref<HTMLElement | null>(null);
const renderedCount = ref(INITIAL_CHUNKS);
const showFrontmatter = ref(false);
const copied = ref(false);
const expandingAll = ref(false);
const loadingParent = ref(false);
const mobileTocOpen = ref(false);
const isNarrowTocViewport = ref(
  typeof window !== 'undefined' ? window.innerWidth <= TOC_NARROW_BREAKPOINT : false,
);

let observer: IntersectionObserver | null = null;
let copyTimer: ReturnType<typeof setTimeout> | null = null;
let expandRafId: number | null = null;
let preloadRafId: number | null = null;
let fileIdentityToken = 0;
let isUnmounted = false;

const activeFile = computed(() => props.controller.activeFile.value);
const doc = computed(() => activeFile.value.document ?? null);
const isRaw = computed(() => props.controller.viewMode.value === 'raw');
const isLegacyRenderer = computed(() => props.settings.state.markdownRenderer === 'legacy');

const activeChunks = computed<readonly RawChunk[]>(() => {
  if (!doc.value) return [];
  if (isRaw.value) {
    return doc.value.rawChunks ?? doc.value.chunks;
  }
  return doc.value.chunks;
});

const totalChunks = computed(() => activeChunks.value.length);
const visibleChunks = computed(() => {
  const count = Math.min(renderedCount.value, activeChunks.value.length);
  return activeChunks.value.slice(0, count);
});
const remainingChunks = computed(() => Math.max(0, totalChunks.value - visibleChunks.value.length));

const canShowToc = computed(
  () =>
    activeFile.value.status === 'ready' &&
    Boolean(doc.value?.isMarkdown) &&
    !isRaw.value &&
    !isLegacyRenderer.value &&
    (doc.value?.toc.length ?? 0) > 0,
);

const isTocVisible = computed(() =>
  isNarrowTocViewport.value ? mobileTocOpen.value : props.controller.showToc.value,
);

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
  const bytes = doc.value?.totalBytes ?? doc.value?.totalChars ?? 0;
  return Math.max(1, Math.round(bytes / 1024));
});

function onWindowResize() {
  const narrow = window.innerWidth <= TOC_NARROW_BREAKPOINT;
  if (narrow !== isNarrowTocViewport.value) {
    isNarrowTocViewport.value = narrow;
    if (!narrow) {
      mobileTocOpen.value = false;
    }
  }
}

function onToggleToc() {
  if (isNarrowTocViewport.value) {
    mobileTocOpen.value = !mobileTocOpen.value;
  } else {
    props.controller.toggleToc();
  }
}

function cancelBatchExpand() {
  if (expandRafId !== null) {
    cancelAnimationFrame(expandRafId);
    expandRafId = null;
  }
  expandingAll.value = false;
}

function cancelPreloadCheck() {
  if (preloadRafId !== null) {
    cancelAnimationFrame(preloadRafId);
    preloadRafId = null;
  }
}

function resetCopyState() {
  copied.value = false;
  if (copyTimer !== null) {
    clearTimeout(copyTimer);
    copyTimer = null;
  }
}

function resetForNewFile() {
  fileIdentityToken += 1;
  cancelBatchExpand();
  cancelPreloadCheck();
  resetCopyState();
  showFrontmatter.value = false;
  mobileTocOpen.value = false;
  renderedCount.value = INITIAL_CHUNKS;
  if (scrollEl.value) {
    scrollEl.value.scrollTop = 0;
  }
}

watch(
  () =>
    `${props.controller.selectedVersionId.value ?? ''}::${activeFile.value.path}::${activeFile.value.file?.sha256 ?? ''}::${props.controller.viewMode.value}`,
  () => {
    resetForNewFile();
  },
);

function isSentinelInPreloadZone(): boolean {
  const root = scrollEl.value;
  const sentinel = sentinelEl.value;
  if (!root || !sentinel) return false;
  const rootRect = root.getBoundingClientRect();
  const sentinelRect = sentinel.getBoundingClientRect();
  if (rootRect.height <= 0 && rootRect.width <= 0) return false;
  return (
    sentinelRect.top <= rootRect.bottom + PRELOAD_ROOT_MARGIN_PX &&
    sentinelRect.bottom >= rootRect.top - PRELOAD_ROOT_MARGIN_PX
  );
}

function schedulePreloadCheck() {
  if (isUnmounted || remainingChunks.value <= 0 || expandingAll.value) return;
  cancelPreloadCheck();
  const token = fileIdentityToken;
  void nextTick(() => {
    if (isUnmounted || token !== fileIdentityToken || remainingChunks.value <= 0 || expandingAll.value) {
      return;
    }
    preloadRafId = requestAnimationFrame(() => {
      preloadRafId = null;
      if (isUnmounted || token !== fileIdentityToken || remainingChunks.value <= 0 || expandingAll.value) {
        return;
      }
      if (isSentinelInPreloadZone()) {
        loadMoreChunks();
      }
    });
  });
}

function loadMoreChunks() {
  if (remainingChunks.value <= 0) return;
  renderedCount.value = Math.min(totalChunks.value, renderedCount.value + CHUNK_STEP);
  schedulePreloadCheck();
}

function expandToChunk(targetChunkIndex: number, onDone?: () => void) {
  cancelBatchExpand();
  cancelPreloadCheck();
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

  const token = fileIdentityToken;
  expandingAll.value = true;
  const step = () => {
    if (isUnmounted || token !== fileIdentityToken) {
      expandRafId = null;
      expandingAll.value = false;
      return;
    }
    renderedCount.value = Math.min(desired, renderedCount.value + 4);
    if (renderedCount.value < desired) {
      expandRafId = requestAnimationFrame(step);
    } else {
      expandRafId = null;
      expandingAll.value = false;
      void nextTick(() => {
        if (!isUnmounted && token === fileIdentityToken) {
          onDone?.();
        }
      });
    }
  };
  expandRafId = requestAnimationFrame(step);
}

function loadAllChunks() {
  if (totalChunks.value <= 0) return;
  expandToChunk(totalChunks.value - 1);
}

function jumpToTop() {
  if (!scrollEl.value) return;
  if (typeof scrollEl.value.scrollTo === 'function') {
    scrollEl.value.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    scrollEl.value.scrollTop = 0;
  }
}

function jumpToBottom() {
  if (totalChunks.value <= 0) return;
  expandToChunk(totalChunks.value - 1, () => {
    if (!scrollEl.value) return;
    if (typeof scrollEl.value.scrollTo === 'function') {
      scrollEl.value.scrollTo({ top: scrollEl.value.scrollHeight, behavior: 'smooth' });
    } else {
      scrollEl.value.scrollTop = scrollEl.value.scrollHeight;
    }
  });
}

function safeDecodeURIComponent(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function normalizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[`*_~[\]()<>!]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function findTocMatch(fragment: string): TocItem | undefined {
  const toc = doc.value?.toc;
  if (!toc || toc.length === 0) return undefined;
  const cleaned = fragment.replace(/^#/, '');
  if (!cleaned) return undefined;
  const decoded = safeDecodeURIComponent(cleaned);
  const candidates = new Set<string>([
    cleaned.toLowerCase(),
    decoded.toLowerCase(),
    normalizeSlug(cleaned),
    normalizeSlug(decoded),
  ]);
  return toc.find((item) => {
    const idLower = item.id.toLowerCase();
    const strippedId = idLower.startsWith('ttpr-h-') ? idLower.slice('ttpr-h-'.length) : idLower;
    const textLower = item.text.toLowerCase();
    const textSlug = normalizeSlug(item.text);
    return (
      candidates.has(idLower) ||
      candidates.has(strippedId) ||
      candidates.has(textLower) ||
      candidates.has(textSlug)
    );
  });
}

function jumpToTocItem(item: TocItem) {
  if (isNarrowTocViewport.value) {
    mobileTocOpen.value = false;
  }
  expandToChunk(item.chunkIndex, () => {
    const container = scrollEl.value;
    if (!container) return;
    const escaped = typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(item.id) : item.id;
    const target =
      container.querySelector<HTMLElement>(`[data-ttpr-heading-id="${escaped}"]`) ??
      container.querySelector<HTMLElement>(`#${escaped}`);
    if (target) {
      target.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }
  });
}

async function copyRawText() {
  const raw = doc.value?.rawText ?? activeFile.value.file?.text;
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
    const ta = document.createElement('textarea');
    ta.value = raw;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    try {
      ta.select();
      ok = Boolean(typeof document.execCommand === 'function' && document.execCommand('copy'));
    } catch {
      ok = false;
    } finally {
      ta.remove();
    }
  }

  if (ok) {
    copied.value = true;
    if (copyTimer !== null) clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copied.value = false;
      copyTimer = null;
    }, 1600);
  } else {
    resetCopyState();
    props.controller.showToast(t('reader.copyFailed'));
  }
}

async function onLoadDeletedParent() {
  if (loadingParent.value) return;
  loadingParent.value = true;
  try {
    const res = await props.controller.loadParentVersion();
    if (res.kind === 'found') {
      await props.controller.compareWithParent();
    } else if (res.kind === 'not_loaded') {
      props.controller.showToast(t('versions.parentNotLoaded'));
    } else if (res.kind === 'unavailable') {
      props.controller.showToast(t('versions.parentUnavailable'));
    }
  } finally {
    loadingParent.value = false;
  }
}

async function onMarkdownClick(e: MouseEvent) {
  const target = e.target as HTMLElement | null;
  const anchor = target?.closest('a') as HTMLAnchorElement | null;
  if (!anchor) return;

  const internalHref = anchor.getAttribute('data-ttpr-href');
  if (internalHref) {
    e.preventDefault();
    const rawFragment = anchor.getAttribute('data-ttpr-fragment') ?? undefined;
    const res = await props.controller.navigateInternalLink(internalHref, rawFragment);
    if (res.kind === 'opened') {
      const targetFragment = res.fragment ?? rawFragment;
      if (targetFragment) {
        await nextTick();
        if (
          activeFile.value.path === res.path &&
          activeFile.value.status === 'ready' &&
          !isLegacyRenderer.value
        ) {
          const matched = findTocMatch(targetFragment);
          if (matched) {
            jumpToTocItem(matched);
          }
        }
      }
      return;
    }
    if (res.kind === 'cancelled') return;
    if (res.kind === 'missing') {
      props.controller.showToast(t('reader.linkNotFound', { path: internalHref }));
    } else if (res.kind === 'directory') {
      props.controller.showToast(t('reader.directoryError', { path: internalHref }));
    } else if (res.kind === 'unavailable') {
      props.controller.showToast(t('reader.linkUnconfirmed', { path: internalHref }));
    } else if (res.kind === 'invalid') {
      props.controller.showToast(t('reader.externalLinkBlocked', { href: internalHref }));
    } else if (res.kind === 'error') {
      props.controller.showToast(t('reader.readError', { message: res.message }));
    }
    return;
  }

  const href = anchor.getAttribute('href') ?? '';
  if (href.startsWith('#') && href.length > 1) {
    e.preventDefault();
    const fragment = href.slice(1);
    if (!isLegacyRenderer.value) {
      const matched = findTocMatch(fragment);
      if (matched) {
        jumpToTocItem(matched);
      }
      return;
    }

    const decoded = safeDecodeURIComponent(fragment);
    const container = scrollEl.value;
    if (container) {
      const escaped = typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(decoded) : decoded;
      const domTarget = container.querySelector<HTMLElement>(`#${escaped}`);
      if (domTarget) {
        domTarget.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    props.controller.showToast(t('reader.legacyTocUnavailable'));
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
      rootMargin: `${PRELOAD_ROOT_MARGIN_PX}px 0px`,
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
  if (typeof window !== 'undefined') {
    onWindowResize();
    window.addEventListener('resize', onWindowResize);
  }
  setupObserver();
});

onUnmounted(() => {
  isUnmounted = true;
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', onWindowResize);
  }
  observer?.disconnect();
  observer = null;
  cancelBatchExpand();
  cancelPreloadCheck();
  resetCopyState();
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
          v-if="canShowToc"
          type="button"
          class="ttpr-chip-btn ttpr-toc-toggle-btn"
          :class="{ 'is-active': isTocVisible }"
          @click="onToggleToc"
        >
          <Icon name="toc" :size="12" />
          <span>{{ t('reader.toc') }}</span>
          <span class="ttpr-chip-count">{{ doc!.toc.length }}</span>
        </button>
        <button
          v-if="activeFile.status === 'ready'"
          type="button"
          class="ttpr-chip-btn ttpr-copy-btn"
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
          <button
            v-else-if="controller.parentResolution?.value.kind === 'not_loaded'"
            type="button"
            class="ttpr-btn"
            :disabled="loadingParent"
            @click="onLoadDeletedParent"
          >
            {{ loadingParent ? t('versions.loadingEarlier') : t('versions.loadParent') }}
          </button>
        </div>

        <div v-else-if="activeFile.status === 'missing'" class="ttpr-empty-state">
          {{ t('reader.fileNotFound', { path: activeFile.path }) }}
        </div>

        <div v-else-if="activeFile.status === 'unavailable'" class="ttpr-empty-state">
          {{ t('reader.fileUnavailable', { path: activeFile.path }) }}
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

            <!-- Raw Mode (Chunked, including frontmatter via rawChunks) -->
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
        v-if="canShowToc && isTocVisible"
        class="ttpr-toc-pane"
      >
        <div class="ttpr-toc-header">
          <span>{{ t('reader.toc') }}</span>
          <button
            v-if="isNarrowTocViewport"
            type="button"
            class="ttpr-ghost-icon-btn ttpr-toc-close-btn"
            :aria-label="t('app.close')"
            @click="mobileTocOpen = false"
          >
            <Icon name="close" :size="13" />
          </button>
        </div>
        <nav class="ttpr-toc-list">
          <button
            v-for="item in doc!.toc"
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
