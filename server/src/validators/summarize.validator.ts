import { z } from 'zod';

export const MAX_TEXT_LENGTH = 50_000;

const booleanFromInput = z.preprocess((val) => {
  if (val === 'true' || val === true) return true;
  if (val === 'false' || val === false) return false;
  return val;
}, z.boolean());

export const summarizeOptionsSchema = z.object({
  length: z.enum(['short', 'medium', 'detailed']),
  outputLanguage: z.enum(['ar', 'en']),
  includeKeyPoints: booleanFromInput,
});

export const summarizeTextSchema = summarizeOptionsSchema.extend({
  text: z
    .string({
      required_error: 'EMPTY_TEXT',
      invalid_type_error: 'VALIDATION_ERROR',
    })
    .trim()
    .min(1, 'EMPTY_TEXT')
    .max(MAX_TEXT_LENGTH, 'TEXT_TOO_LONG'),
});

export type SummarizeOptionsPayload = z.infer<typeof summarizeOptionsSchema>;
export type SummarizeTextPayload = z.infer<typeof summarizeTextSchema>;

export const aiSummaryOutputSchema = z.object({
  summary: z.string().trim().min(1),
  keyPoints: z.array(z.string().trim().min(1)),
});

export type AiSummaryOutput = z.infer<typeof aiSummaryOutputSchema>;
