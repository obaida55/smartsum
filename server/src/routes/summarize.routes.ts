import { Router } from 'express';
import { createSummarizeController } from '../controllers/summarize.controller.js';
import { summarizeRateLimiter } from '../middleware/rateLimit.js';
import { optionalDocumentUpload } from '../middleware/upload.js';
import type { SummarizeService } from '../services/summarize.service.js';

export function createSummarizeRouter(
  summarizeService: SummarizeService,
  options: { enableRateLimit?: boolean } = {}
) {
  const router = Router();
  const controller = createSummarizeController(summarizeService);

  if (options.enableRateLimit !== false) {
    router.post('/', summarizeRateLimiter, optionalDocumentUpload, controller);
  } else {
    router.post('/', optionalDocumentUpload, controller);
  }

  return router;
}
