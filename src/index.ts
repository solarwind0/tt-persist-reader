import { createApp, type App as VueApp } from 'vue';
import App from './App.vue';
import ExtensionSettingsPanel from './components/ExtensionSettingsPanel.vue';
import { createHostClient, waitForHostReady } from './host/client';
import { createSettingsStore, type SettingsStore } from './host/settings-store';
import { createI18n, I18N_KEY, type I18nContext } from './i18n';
import { RECALL_UI_KEY, type RecallUiPort } from './recall/contracts';
import { createRecallController, type RecallController } from './state/recall-controller';
import { createReaderController, type ReaderController } from './state/reader-controller';
import './style.css';

const FLOATING_ROOT_ID = 'tt-persist-reader-root';
const SETTINGS_ROOT_ID = 'tt-persist-reader-settings-root';
const WAND_MENU_ITEM_ID = 'tt-persist-reader-wand-item';
const REMOUNT_DEBOUNCE_MS = 50;

let floatingApp: VueApp<Element> | null = null;
let floatingMount: HTMLDivElement | null = null;
let settingsApp: VueApp<Element> | null = null;
let settingsMount: HTMLDivElement | null = null;
let wandItem: HTMLDivElement | null = null;
let hostMountObserver: MutationObserver | null = null;
let remountTimer: ReturnType<typeof setTimeout> | null = null;
let controller: ReaderController | null = null;
let recallController: RecallController | null = null;
let settingsStore: SettingsStore | null = null;
let i18nContext: I18nContext | null = null;

let mounted = false;
let bootstrapPromise: Promise<void> | null = null;
let lifecycleEpoch = 0;

let onPageHideListener: ((e: PageTransitionEvent) => void) | null = null;
let onPageShowListener: ((e: PageTransitionEvent) => void) | null = null;

function waitForDocumentReady(): Promise<void> {
  if (document.readyState !== 'loading') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
  });
}

function mountWandMenuItem(ctrl: ReaderController, i18n: I18nContext): boolean {
  const menu = document.getElementById('extensionsMenu');
  if (!menu) return false;

  if (wandItem && wandItem.isConnected && wandItem.parentElement === menu) {
    return true;
  }

  wandItem?.remove();
  document.getElementById(WAND_MENU_ITEM_ID)?.remove();

  const item = document.createElement('div');
  item.id = WAND_MENU_ITEM_ID;
  item.className = 'list-group-item flex-container flexGap5 interactable';
  item.setAttribute('role', 'button');
  item.setAttribute('tabindex', '0');

  const icon = document.createElement('div');
  icon.className = 'fa-fw fa-solid fa-book-open extensionsMenuExtensionButton';

  const label = document.createElement('span');
  label.textContent = i18n.t('app.menuLabel');

  item.append(icon, label);

  const openFromMenu = () => {
    // Close the wand menu popover if visible before opening reader
    const menuBtn = document.getElementById('extensionsMenuButton');
    if (menu.style.display !== 'none' && menuBtn && getComputedStyle(menu).display !== 'none') {
      menuBtn.click();
    }
    void ctrl.open();
  };

  item.addEventListener('click', openFromMenu);
  item.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openFromMenu();
    }
  });

  menu.appendChild(item);
  wandItem = item;
  return true;
}

function mountSettingsPanel(
  ctrl: ReaderController,
  settings: SettingsStore,
  i18n: I18nContext,
  recallUi: RecallUiPort | null,
): boolean {
  const hostEl =
    document.getElementById('extensions_settings2') ??
    document.getElementById('extensions_settings');
  if (!hostEl) return false;

  if (
    settingsApp &&
    settingsMount &&
    settingsMount.isConnected &&
    settingsMount.parentElement === hostEl
  ) {
    return true;
  }

  if (settingsApp) {
    try {
      settingsApp.unmount();
    } catch {
      // Ignore unmount errors on previously detached DOM nodes
    }
    settingsApp = null;
  }
  settingsMount?.remove();
  settingsMount = null;
  document.getElementById(SETTINGS_ROOT_ID)?.remove();

  const mount = document.createElement('div');
  mount.id = SETTINGS_ROOT_ID;
  mount.className = 'extension_container';
  hostEl.appendChild(mount);

  settingsMount = mount;
  settingsApp = createApp(ExtensionSettingsPanel, {
    controller: ctrl,
    settings,
  });
  settingsApp.provide(I18N_KEY, i18n);
  if (recallUi) {
    settingsApp.provide(RECALL_UI_KEY, recallUi);
  }
  settingsApp.mount(mount);
  return true;
}

function needsHostRemount(): boolean {
  const wandMissing = !wandItem || !wandItem.isConnected;
  const settingsMissing = !settingsApp || !settingsMount || !settingsMount.isConnected;
  return wandMissing || settingsMissing;
}

function ensureHostMounts(): void {
  if (!mounted || !controller || !settingsStore || !i18nContext) return;
  mountWandMenuItem(controller, i18nContext);
  mountSettingsPanel(controller, settingsStore, i18nContext, recallController?.ui ?? null);
}

function startHostMountObserver(): void {
  hostMountObserver?.disconnect();
  hostMountObserver = null;
  if (typeof MutationObserver === 'undefined' || !document.body) return;

  const observer = new MutationObserver(() => {
    // O(1) fast exit while both host entries are live and connected
    if (!needsHostRemount()) {
      return;
    }
    if (remountTimer !== null) return;
    remountTimer = setTimeout(() => {
      remountTimer = null;
      ensureHostMounts();
    }, REMOUNT_DEBOUNCE_MS);
  });

  observer.observe(document.body, { childList: true, subtree: true });
  hostMountObserver = observer;
}

function detachLifecycleListeners(): void {
  if (onPageHideListener) {
    window.removeEventListener('pagehide', onPageHideListener);
    onPageHideListener = null;
  }
  if (onPageShowListener) {
    window.removeEventListener('pageshow', onPageShowListener);
    onPageShowListener = null;
  }
}

export function dispose(): void {
  lifecycleEpoch += 1;
  mounted = false;
  bootstrapPromise = null;

  detachLifecycleListeners();

  if (remountTimer !== null) {
    clearTimeout(remountTimer);
    remountTimer = null;
  }

  hostMountObserver?.disconnect();
  hostMountObserver = null;

  wandItem?.remove();
  wandItem = null;

  if (settingsApp) {
    try {
      settingsApp.unmount();
    } catch {
      // Ignore unmount errors
    }
    settingsApp = null;
  }
  settingsMount?.remove();
  settingsMount = null;

  if (floatingApp) {
    try {
      floatingApp.unmount();
    } catch {
      // Ignore unmount errors
    }
    floatingApp = null;
  }
  floatingMount?.remove();
  floatingMount = null;

  recallController?.dispose();
  recallController = null;

  controller?.dispose();
  controller = null;

  if (settingsStore) {
    const toDispose = settingsStore;
    settingsStore = null;
    void toDispose.dispose();
  }

  i18nContext = null;

  delete (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__;
}

export async function bootstrap(): Promise<void> {
  if (mounted) return;
  if (bootstrapPromise) return bootstrapPromise;

  const epoch = lifecycleEpoch;
  const run = async (): Promise<void> => {
    try {
      await waitForDocumentReady();
      if (epoch !== lifecycleEpoch) return;

      await waitForHostReady();
      if (epoch !== lifecycleEpoch) return;

      const host = createHostClient();
      const settings = createSettingsStore(() => host.getExtensionStore());
      await settings.load();
      if (epoch !== lifecycleEpoch) return;

      const i18n = createI18n();
      const ctrl = createReaderController(host, settings);
      const recall = createRecallController({
        host,
        readerController: ctrl,
      });

      controller = ctrl;
      recallController = recall;
      settingsStore = settings;
      i18nContext = i18n;

      // Mount floating bubble + modal app
      document.getElementById(FLOATING_ROOT_ID)?.remove();
      const mount = document.createElement('div');
      mount.id = FLOATING_ROOT_ID;
      document.body.appendChild(mount);
      floatingMount = mount;

      floatingApp = createApp(App, {
        controller: ctrl,
        settings,
        host,
      });
      floatingApp.provide(I18N_KEY, i18n);
      floatingApp.provide(RECALL_UI_KEY, recall.ui);
      floatingApp.mount(mount);

      mounted = true;

      // Mount magic wand menu entry (#extensionsMenu) & Extensions drawer settings card
      ensureHostMounts();
      startHostMountObserver();

      // Read-only convenience handle for console debugging
      (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__ = {
        open: () => ctrl.open(),
        openRecall: () => recall.ui.openConsole(),
        close: () => ctrl.close(),
        toggle: () => ctrl.toggle(),
      };

      detachLifecycleListeners();
      onPageHideListener = (e: PageTransitionEvent) => {
        void settingsStore?.flush();
        void recallController?.flush();
        if (!e.persisted) {
          dispose();
        }
      };
      onPageShowListener = (e: PageTransitionEvent) => {
        if (e.persisted) {
          if (!mounted) {
            void bootstrap();
          } else {
            ensureHostMounts();
            void recallController?.ensureHostBindings();
          }
        }
      };
      window.addEventListener('pagehide', onPageHideListener);
      window.addEventListener('pageshow', onPageShowListener);

      // Initialize Recall subsystem without blocking initial reader mount
      try {
        await recall.initialize();
      } catch (recallErr) {
        console.warn('[Persist Reader] Failed to initialize recall subsystem:', recallErr);
      }
    } catch (err) {
      console.error('[Persist Reader] Failed to initialize extension:', err);
      if (epoch === lifecycleEpoch) {
        dispose();
      }
    } finally {
      if (bootstrapPromise === runPromise) {
        bootstrapPromise = null;
      }
    }
  };

  const runPromise = run();
  bootstrapPromise = runPromise;
  return runPromise;
}

void bootstrap();
