import type { OutputLanguage, SummaryLength } from './summarizer';

export interface HealthResponse {
  status: 'ok';
  service: string;
  timestamp: string;
}

export interface SummarizeTextRequest {
  text: string;
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  includeKeyPoints: boolean;
}

export interface SummarizeFileRequest {
  file: File;
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  includeKeyPoints: boolean;
}

export interface SummarizeTextResponse {
  summary: string;
  keyPoints: string[];
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  provider: string;
  sourceFilename?: string;
  extractedCharCount?: number;
}

export interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
  };
}
