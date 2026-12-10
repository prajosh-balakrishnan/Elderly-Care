import { bn } from './bn';
import { en } from './en';
import { hi } from './hi';
import { mr } from './mr';
import { or } from './or';
import { te } from './te';
import type { LanguageCode, LanguageOption, SiteTranslations } from './types';

export type { LanguageCode, LanguageOption, SiteTranslations };

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', htmlLang: 'en' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', htmlLang: 'hi' },
  { code: 'mr', nativeLabel: 'मराठी', englishLabel: 'Marathi', htmlLang: 'mr' },
  { code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu', htmlLang: 'te' },
  { code: 'bn', nativeLabel: 'বাংলা', englishLabel: 'Bengali', htmlLang: 'bn' },
  { code: 'or', nativeLabel: 'ଓଡ଼ିଆ', englishLabel: 'Oriya', htmlLang: 'or' },
];

export const TRANSLATIONS: Record<LanguageCode, SiteTranslations> = {
  en,
  hi,
  mr,
  te,
  bn,
  or,
};
