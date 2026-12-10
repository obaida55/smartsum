import { rateLimit } from 'express-rate-limit';

export const summarizeRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 30,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      error: {
        code: 'RATE_LIMITED',
        message: 'Too many summarization requests. Please wait a moment and try again.',
      },
    });
  },
});
