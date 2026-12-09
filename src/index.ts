import { createApp, type App as VueApp } from 'vue';
import App from './App.vue';
import ExtensionSettingsPanel from './components/ExtensionSettingsPanel.vue';
import { createHostClient, waitForHostReady } from './host/client';
import { createSettingsStore } from './host/settings-store';
import { createI18n, I18N_KEY, type I18nContext } from './i18n';
import { createReaderController, type ReaderController } from './state/reader-controller';
import './style.css';

const FLOATING_ROOT_ID = 'tt-persist-reader-root';
const SETTINGS_ROOT_ID = 'tt-persist-reader-settings-root';
const WAND_MENU_ITEM_ID = 'tt-persist-reader-wand-item';

let floatingApp: VueApp<Element> | null = null;
let floatingMount: HTMLDivElement | null = null;
let settingsApp: VueApp<Element> | null = null;
let settingsMount: HTMLDivElement | null = null;
let wandItem: HTMLDivElement | null = null;
let wandObserver: MutationObserver | null = null;
let settingsObserver: MutationObserver | null = null;
let controller: ReaderController | null = null;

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
  settings: ReturnType<typeof createSettingsStore>,
  i18n: I18nContext,
): boolean {
  if (settingsApp) return true;
  const hostEl =
    document.getElementById('extensions_settings2') ??
    document.getElementById('extensions_settings');
  if (!hostEl) return false;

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
  settingsApp.mount(mount);
  return true;
}

function observeUntilMounted(mountFn: () => boolean, timeoutMs = 15_000): MutationObserver | null {
  if (mountFn()) return null;
  const observer = new MutationObserver(() => {
    if (mountFn()) {
      observer.disconnect();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), timeoutMs);
  return observer;
}

function dispose() {
  wandObserver?.disconnect();
  wandObserver = null;
  settingsObserver?.disconnect();
  settingsObserver = null;

  wandItem?.remove();
  wandItem = null;

  settingsApp?.unmount();
  settingsApp = null;
  settingsMount?.remove();
  settingsMount = null;

  floatingApp?.unmount();
  floatingApp = null;
  floatingMount?.remove();
  floatingMount = null;

  controller?.dispose();
  controller = null;
}

async function bootstrap() {
  await waitForDocumentReady();
  await waitForHostReady();

  const host = createHostClient();
  const settings = createSettingsStore(() => host.getExtensionStore());
  await settings.load();

  const i18n = createI18n();
  const ctrl = createReaderController(host, settings);
  controller = ctrl;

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
  floatingApp.mount(mount);

  // Mount magic wand menu entry (#extensionsMenu) & Extensions drawer settings card
  wandObserver = observeUntilMounted(() => mountWandMenuItem(ctrl, i18n));
  settingsObserver = observeUntilMounted(() => mountSettingsPanel(ctrl, settings, i18n));

  // Read-only convenience handle for console debugging
  (window as unknown as Record<string, unknown>).__TT_PERSIST_READER__ = {
    open: () => ctrl.open(),
    close: () => ctrl.close(),
    toggle: () => ctrl.toggle(),
  };

  window.addEventListener('pagehide', dispose, { once: true });
}

void bootstrap();
