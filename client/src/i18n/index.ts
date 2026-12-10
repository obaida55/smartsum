import { en } from './en';
import { ar } from './ar';
import type { UiLanguage } from '../types/summarizer';
import type { Translations } from './types';

export const translations: Record<UiLanguage, Translations> = {
  en,
  ar,
};

export type { Translations };
