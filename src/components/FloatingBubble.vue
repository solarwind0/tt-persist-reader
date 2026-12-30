<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import type { SettingsStore } from '../host/settings-store';
import type { HostClient } from '../host/types';
import { useI18n } from '../i18n';
import type { ReaderController } from '../state/reader-controller';

const props = defineProps<{
  controller: ReaderController;
  settings: SettingsStore;
  host: HostClient;
}>();

const { t } = useI18n();

const BUBBLE_SIZE = 46;
const MARGIN = 14;
const DRAG_THRESHOLD = 6;

const viewport = ref(props.host.getViewport());
const dragging = ref(false);
const localPos = ref<{ x: number; y: number } | null>(null);

let activePointerId: number | null = null;
let pointerStart = { x: 0, y: 0, originX: 0, originY: 0 };
let moved = false;
let suppressNextClick = false;
let suppressClickTimer: ReturnType<typeof setTimeout> | null = null;
let isUnmounted = false;
let unsubViewport: (() => void) | null = null;

function clampPosition(x: number, y: number): { x: number; y: number } {
  const maxX = Math.max(MARGIN, viewport.value.width - BUBBLE_SIZE - MARGIN);
  const maxY = Math.max(MARGIN, viewport.value.height - BUBBLE_SIZE - MARGIN);
  return {
    x: Math.min(Math.max(MARGIN, Math.round(x)), maxX),
    y: Math.min(Math.max(MARGIN, Math.round(y)), maxY),
  };
}

const resolvedPos = computed(() => {
  if (localPos.value) {
    return clampPosition(localPos.value.x, localPos.value.y);
  }
  const savedX = props.settings.state.bubbleX;
  const savedY = props.settings.state.bubbleY;
  if (savedX !== null && savedY !== null) {
    return clampPosition(savedX, savedY);
  }
  // Default bottom-right above typical chat input bar
  return clampPosition(viewport.value.width - BUBBLE_SIZE - 18, viewport.value.height - BUBBLE_SIZE - 110);
});

const bubbleStyle = computed(() => ({
  left: `${resolvedPos.value.x}px`,
  top: `${resolvedPos.value.y}px`,
}));

function clearClickSuppression() {
  suppressNextClick = false;
  if (suppressClickTimer !== null) {
    clearTimeout(suppressClickTimer);
    suppressClickTimer = null;
  }
}

function armClickSuppression() {
  clearClickSuppression();
  suppressNextClick = true;
  suppressClickTimer = setTimeout(() => {
    suppressNextClick = false;
    suppressClickTimer = null;
  }, 350);
}

function onPointerDown(e: PointerEvent) {
  if (activePointerId !== null) return;
  if (e.button !== 0 && e.pointerType === 'mouse') return;

  activePointerId = e.pointerId;
  const target = e.currentTarget as HTMLElement | null;
  try {
    target?.setPointerCapture?.(e.pointerId);
  } catch {
    // Ignore unsupported capture errors
  }

  const cur = resolvedPos.value;
  pointerStart = { x: e.clientX, y: e.clientY, originX: cur.x, originY: cur.y };
  moved = false;
  dragging.value = true;
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== activePointerId) return;
  const dx = e.clientX - pointerStart.x;
  const dy = e.clientY - pointerStart.y;
  if (!moved && Math.hypot(dx, dy) >= DRAG_THRESHOLD) {
    moved = true;
  }
  if (moved) {
    localPos.value = clampPosition(pointerStart.originX + dx, pointerStart.originY + dy);
  }
}

function onPointerUp(e: PointerEvent) {
  if (!dragging.value || e.pointerId !== activePointerId) return;
  const target = e.currentTarget as HTMLElement | null;
  try {
    target?.releasePointerCapture?.(e.pointerId);
  } catch {
    // Ignore release errors when capture was already lost
  }

  const wasMoved = moved;
  const finalLocal = localPos.value;

  activePointerId = null;
  dragging.value = false;
  localPos.value = null;
  moved = false;

  if (wasMoved && finalLocal) {
    armClickSuppression();
    const finalPos = clampPosition(finalLocal.x, finalLocal.y);
    void props.settings.update({ bubbleX: finalPos.x, bubbleY: finalPos.y });
  }
}

function onPointerAbort(e: PointerEvent) {
  if (activePointerId !== null && e.pointerId !== activePointerId) return;
  if (activePointerId === null && !dragging.value) return;

  if (moved) {
    armClickSuppression();
  }
  activePointerId = null;
  dragging.value = false;
  localPos.value = null;
  moved = false;
}

function onClick() {
  if (suppressNextClick) {
    clearClickSuppression();
    return;
  }
  void props.controller.toggle();
}

onMounted(async () => {
  const unsub = await props.host.subscribeViewport((vp) => {
    if (!isUnmounted) {
      viewport.value = vp;
    }
  });
  if (isUnmounted) {
    unsub();
    return;
  }
  unsubViewport = unsub;
});

onUnmounted(() => {
  isUnmounted = true;
  unsubViewport?.();
  unsubViewport = null;
  clearClickSuppression();
});
</script>

<template>
  <button
    v-if="settings.state.showFloatingBubble"
    type="button"
    class="ttpr-bubble"
    :class="{
      'is-dragging': dragging,
      'is-open': controller.isOpen.value,
      'is-running': controller.isAgentRunning.value,
    }"
    :style="bubbleStyle"
    :title="t('app.bubbleTitle')"
    :aria-label="t('app.bubbleTitle')"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerAbort"
    @lostpointercapture="onPointerAbort"
    @click="onClick"
  >
    <span class="ttpr-bubble-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        <path d="M8 7h8" />
        <path d="M8 11h6" />
      </svg>
    </span>
    <span
      v-if="controller.isAgentRunning.value"
      class="ttpr-bubble-dot is-running"
      aria-hidden="true"
    />
    <span
      v-else-if="controller.hasNewVersionNotice.value"
      class="ttpr-bubble-dot is-new"
      aria-hidden="true"
    />
  </button>
</template>
