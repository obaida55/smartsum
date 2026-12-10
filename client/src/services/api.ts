import type {
  ApiErrorPayload,
  HealthResponse,
  SummarizeFileRequest,
  SummarizeTextRequest,
  SummarizeTextResponse,
} from '../types/api';

export const MAX_TEXT_LENGTH = 50_000;

export class ApiRequestError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, status: number, message: string) {
    super(message);
    this.name = 'ApiRequestError';
    this.code = code;
    this.status = status;
  }
}

export async function fetchHealth(): Promise<HealthResponse> {
  const response = await fetch('/api/health');
  if (!response.ok) {
    throw new ApiRequestError(
      'HEALTH_CHECK_FAILED',
      response.status,
      `Health check failed with status ${response.status}`
    );
  }
  return response.json() as Promise<HealthResponse>;
}

function isValidSummarizeResponse(data: unknown): data is SummarizeTextResponse {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.summary === 'string' &&
    candidate.summary.trim().length > 0 &&
    Array.isArray(candidate.keyPoints) &&
    candidate.keyPoints.every((item) => typeof item === 'string')
  );
}

async function handleSummarizeResponse(
  response: Response
): Promise<SummarizeTextResponse> {
  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    if (!response.ok) {
      throw new ApiRequestError(
        'AI_PROVIDER_ERROR',
        response.status,
        'The server returned an unreadable error response.'
      );
    }
    throw new ApiRequestError(
      'AI_INVALID_RESPONSE',
      response.status,
      'The server returned an invalid response.'
    );
  }

  if (!response.ok) {
    const errPayload = data as ApiErrorPayload;
    const code = errPayload?.error?.code ?? 'UNKNOWN_ERROR';
    const message =
      errPayload?.error?.message ?? 'Unable to complete summarization.';
    throw new ApiRequestError(code, response.status, message);
  }

  if (!isValidSummarizeResponse(data)) {
    throw new ApiRequestError(
      'AI_INVALID_RESPONSE',
      response.status,
      'The server returned an incomplete summary.'
    );
  }

  return data;
}

export async function summarizeText(
  payload: SummarizeTextRequest,
  signal?: AbortSignal
): Promise<SummarizeTextResponse> {
  let response: Response;

  try {
    response = await fetch('/api/summarize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new ApiRequestError(
      'NETWORK_ERROR',
      0,
      'Unable to reach the summarization server.'
    );
  }

  return handleSummarizeResponse(response);
}

export async function summarizeFile(
  payload: SummarizeFileRequest,
  signal?: AbortSignal
): Promise<SummarizeTextResponse> {
  const formData = new FormData();
  formData.append('file', payload.file);
  formData.append('length', payload.length);
  formData.append('outputLanguage', payload.outputLanguage);
  formData.append('includeKeyPoints', String(payload.includeKeyPoints));

  let response: Response;

  try {
    response = await fetch('/api/summarize', {
      method: 'POST',
      body: formData,
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new ApiRequestError(
      'NETWORK_ERROR',
      0,
      'Unable to reach the summarization server.'
    );
  }

  return handleSummarizeResponse(response);
}
