import type {
  AiSummarizationProvider,
  OutputLanguage,
  SummarizeInput,
  SummaryLength,
} from './ai/provider.interface.js';

export interface SummarizeServiceResult {
  summary: string;
  keyPoints: string[];
  length: SummaryLength;
  outputLanguage: OutputLanguage;
  provider: string;
}

export class SummarizeService {
  private readonly provider: AiSummarizationProvider;

  constructor(provider: AiSummarizationProvider) {
    this.provider = provider;
  }

  async summarizeText(input: SummarizeInput): Promise<SummarizeServiceResult> {
    const result = await this.provider.summarize(input);

    return {
      summary: result.summary,
      keyPoints: result.keyPoints,
      length: input.length,
      outputLanguage: input.outputLanguage,
      provider: this.provider.name,
    };
  }
}
