export type SummaryLength = 'short' | 'medium' | 'detailed';
export type OutputLanguage = 'ar' | 'en';

export interface SummarizeInput {
  text: string;
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  includeKeyPoints: boolean;
}

export interface SummarizeOutput {
  summary: string;
  keyPoints: string[];
}

export interface AiSummarizationProvider {
  readonly name: string;
  summarize(input: SummarizeInput): Promise<SummarizeOutput>;
}
