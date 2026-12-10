import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { healthRouter } from './routes/health.routes.js';
import { createSummarizeRouter } from './routes/summarize.routes.js';
import { GeminiSummarizationProvider } from './services/ai/gemini.provider.js';
import { SummarizeService } from './services/summarize.service.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

export interface CreateAppOptions {
  summarizeService?: SummarizeService;
  enableRateLimit?: boolean;
}

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const clientDistDir = path.resolve(currentDir, '../..', 'client', 'dist');
const clientIndexHtml = path.join(clientDistDir, 'index.html');

export function createApp(options: CreateAppOptions = {}) {
  const app = express();

  // Required behind reverse proxies (e.g., Render) for accurate rate-limit IPs
  app.set('trust proxy', 1);

  const summarizeService =
    options.summarizeService ??
    new SummarizeService(
      new GeminiSummarizationProvider({
        apiKey: env.GEMINI_API_KEY,
        model: env.GEMINI_MODEL,
      })
    );

  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
    })
  );

  app.use(express.json({ limit: '1mb' }));

  app.use('/api/health', healthRouter);
  app.use(
    '/api/summarize',
    createSummarizeRouter(summarizeService, {
      enableRateLimit: options.enableRateLimit,
    })
  );

  // Return JSON 404 for unknown API endpoints
  app.use('/api', notFoundHandler);

  // Serve built frontend in production (single-service deployment)
  if (fs.existsSync(clientIndexHtml)) {
    app.use(express.static(clientDistDir));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(clientIndexHtml);
    });
  } else {
    app.use(notFoundHandler);
  }

  app.use(errorHandler);

  return app;
}
