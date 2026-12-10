import { GoogleGenAI, Type, type Schema } from '@google/genai';
import { AppError } from '../../middleware/errorHandler.js';
import { aiSummaryOutputSchema } from '../../validators/summarize.validator.js';
import { buildSystemInstruction, buildUserContent } from './promptBuilder.js';
import type {
  AiSummarizationProvider,
  SummarizeInput,
  SummarizeOutput,
} from './provider.interface.js';

const SUMMARY_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: 'The generated summary in the requested output language.',
    },
    keyPoints: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'List of concise key points in the requested output language, or an empty array when key points are disabled.',
    },
  },
  required: ['summary', 'keyPoints'],
};

interface GeminiProviderConfig {
  apiKey: string;
  model: string;
}

export class GeminiSummarizationProvider implements AiSummarizationProvider {
  readonly name = 'gemini';
  private readonly apiKey: string;
  private readonly model: string;
  private client: GoogleGenAI | null = null;

  constructor(config: GeminiProviderConfig) {
    this.apiKey = config.apiKey.trim();
    this.model = config.model.trim();
  }

  private getClient(): GoogleGenAI {
    if (!this.apiKey) {
      throw new AppError(
        503,
        'AI_NOT_CONFIGURED',
        'AI summarization service is not configured. Set GEMINI_API_KEY in server/.env.'
      );
    }

    if (!this.client) {
      this.client = new GoogleGenAI({ apiKey: this.apiKey });
    }

    return this.client;
  }

  async summarize(input: SummarizeInput): Promise<SummarizeOutput> {
    const client = this.getClient();

    const systemInstruction = buildSystemInstruction({
      length: input.length,
      outputLanguage: input.outputLanguage,
      includeKeyPoints: input.includeKeyPoints,
    });

    const userContent = buildUserContent(input.text);

    let rawText: string | undefined;

    try {
      const response = await client.models.generateContent({
        model: this.model,
        contents: userContent,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: SUMMARY_RESPONSE_SCHEMA,
          temperature: 0.2,
        },
      });

      rawText = response.text;
    } catch (error) {
      throw this.mapProviderError(error);
    }

    return this.parseAndValidateOutput(rawText, input.includeKeyPoints);
  }

  parseAndValidateOutput(
    rawText: string | undefined,
    includeKeyPoints: boolean
  ): SummarizeOutput {
    if (!rawText || !rawText.trim()) {
      throw new AppError(
        502,
        'AI_INVALID_RESPONSE',
        'The AI service returned an empty response. Please try again.'
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(rawText);
    } catch {
      throw new AppError(
        502,
        'AI_INVALID_RESPONSE',
        'The AI service returned an invalid response format. Please try again.'
      );
    }

    const validated = aiSummaryOutputSchema.safeParse(parsedJson);
    if (!validated.success) {
      throw new AppError(
        502,
        'AI_INVALID_RESPONSE',
        'The AI service returned an incomplete summary response. Please try again.'
      );
    }

    return {
      summary: validated.data.summary,
      keyPoints: includeKeyPoints ? validated.data.keyPoints : [],
    };
  }

  private mapProviderError(error: unknown): AppError {
    if (error instanceof AppError) return error;

    const status =
      typeof error === 'object' && error !== null && 'status' in error
        ? Number((error as { status?: unknown }).status)
        : undefined;

    const message =
      error instanceof Error ? error.message.toLowerCase() : '';

    if (
      status === 429 ||
      message.includes('resource_exhausted') ||
      message.includes('quota') ||
      message.includes('rate limit')
    ) {
      console.error('[Gemini Provider] Rate limit or quota exceeded (429)');
      return new AppError(
        429,
        'AI_RATE_LIMITED',
        'The AI service is temporarily rate-limited. Please wait a moment and try again.'
      );
    }

    if (
      status === 401 ||
      status === 403 ||
      message.includes('api key') ||
      message.includes('permission_denied') ||
      message.includes('unauthenticated')
    ) {
      console.error('[Gemini Provider] Authentication or permission failure');
      return new AppError(
        503,
        'AI_AUTH_ERROR',
        'The AI service credentials could not be verified on the server.'
      );
    }

    console.error(
      `[Gemini Provider] Request failed${status ? ` (status ${status})` : ''}`
    );
    return new AppError(
      502,
      'AI_PROVIDER_ERROR',
      'Unable to generate a summary right now. Please try again shortly.'
    );
  }
}
