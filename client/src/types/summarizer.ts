export type UiLanguage = 'en' | 'ar';
export type OutputLanguage = 'en' | 'ar';
export type SummaryLength = 'short' | 'medium' | 'detailed';
export type InputMode = 'text' | 'file';
export type NavPage = 'workspace' | 'history' | 'settings';

export interface UserSettings {
  uiLanguage: UiLanguage;
  defaultLength: SummaryLength;
  defaultOutputLanguage: OutputLanguage;
  defaultIncludeKeyPoints: boolean;
}

export interface SummaryOptions {
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  includeKeyPoints: boolean;
}

export type SummarySourceMeta =
  | { type: 'file'; filename: string }
  | { type: 'text'; wordCount: number };

export interface SummaryResult {
  summary: string;
  keyPoints: string[];
  outputLanguage: OutputLanguage;
  length: SummaryLength;
  sourceMeta: SummarySourceMeta;
  generatedAt: string;
}

export interface HistoryEntry extends SummaryResult {
  id: string;
}
