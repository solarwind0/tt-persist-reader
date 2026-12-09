import { inject, type InjectionKey } from 'vue';
import { enMessages } from './en';
import type { Locale, MessageKey, Messages } from './types';
import { zhHansMessages } from './zh-hans';

const DICTIONARIES: Record<Locale, Messages> = {
  'zh-Hans': zhHansMessages,
  en: enMessages,
};

export interface I18nContext {
  locale: Locale;
  t: (key: MessageKey, params?: Record<string, string | number>) => string;
}

export const I18N_KEY: InjectionKey<I18nContext> = Symbol('tt-persist-reader-i18n');

export function resolveLocale(lang?: string): Locale {
  const candidate = (lang ?? (typeof navigator !== 'undefined' ? navigator.language : 'en')).toLowerCase();
  if (candidate.startsWith('zh')) {
    return 'zh-Hans';
  }
  return 'en';
}

export function createI18n(lang?: string): I18nContext {
  const locale = resolveLocale(lang);
  const dict = DICTIONARIES[locale];

  function t(key: MessageKey, params?: Record<string, string | number>): string {
    let template = dict[key] ?? enMessages[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        template = template.replaceAll(`{${k}}`, String(v));
      }
    }
    return template;
  }

  return { locale, t };
}

export function useI18n(): I18nContext {
  const ctx = inject(I18N_KEY);
  if (!ctx) {
    return createI18n();
  }
  return ctx;
}
