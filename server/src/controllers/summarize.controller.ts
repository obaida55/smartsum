import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler.js';
import {
  MAX_TEXT_LENGTH,
  summarizeOptionsSchema,
  summarizeTextSchema,
} from '../validators/summarize.validator.js';
import { extractTextFromDocument } from '../services/documentExtractor.service.js';
import type { SummarizeService } from '../services/summarize.service.js';

export function createSummarizeController(summarizeService: SummarizeService) {
  return async function summarize(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (req.is('multipart/form-data')) {
        if (!req.file) {
          throw new AppError(
            400,
            'MISSING_FILE',
            'Please upload a PDF or TXT document to summarize.'
          );
        }

        const parsedOptions = summarizeOptionsSchema.safeParse(req.body);
        if (!parsedOptions.success) {
          throw new AppError(
            400,
            'VALIDATION_ERROR',
            'Invalid summarization options.'
          );
        }

        const extracted = await extractTextFromDocument(req.file);

        const result = await summarizeService.summarizeText({
          text: extracted.text,
          ...parsedOptions.data,
        });

        res.status(200).json({
          ...result,
          sourceFilename: req.file.originalname,
          extractedCharCount: extracted.text.length,
        });
        return;
      }

      const parsed = summarizeTextSchema.safeParse(req.body);

      if (!parsed.success) {
        const firstIssue = parsed.error.issues[0];
        if (firstIssue?.message === 'EMPTY_TEXT') {
          throw new AppError(
            400,
            'EMPTY_TEXT',
            'Please provide text to summarize.'
          );
        }
        if (firstIssue?.message === 'TEXT_TOO_LONG') {
          throw new AppError(
            400,
            'TEXT_TOO_LONG',
            `Input text exceeds the maximum allowed length of ${MAX_TEXT_LENGTH.toLocaleString()} characters.`
          );
        }

        throw new AppError(
          400,
          'VALIDATION_ERROR',
          'Invalid summarization request parameters.'
        );
      }

      const result = await summarizeService.summarizeText(parsed.data);

      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
