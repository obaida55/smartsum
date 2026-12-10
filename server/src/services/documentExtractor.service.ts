import path from 'node:path';
import { extractText } from 'unpdf';
import { AppError } from '../middleware/errorHandler.js';
import { MAX_TEXT_LENGTH } from '../validators/summarize.validator.js';

export type SupportedFileType = 'pdf' | 'txt';

export interface ExtractedDocument {
  text: string;
  fileType: SupportedFileType;
}

const PDF_MIME_TYPES = new Set(['application/pdf']);
const TXT_MIME_TYPES = new Set(['text/plain', '']);

function normalizeExtractedText(raw: string): string {
  return raw
    .replace(/^\uFEFF/, '')
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function hasPdfSignature(buffer: Buffer): boolean {
  if (buffer.length < 5) return false;
  return buffer.subarray(0, 5).toString('ascii') === '%PDF-';
}

export async function extractTextFromDocument(
  file: Express.Multer.File
): Promise<ExtractedDocument> {
  const ext = path.extname(file.originalname || '').toLowerCase();
  const mime = (file.mimetype || '').toLowerCase();

  let fileType: SupportedFileType;

  if (ext === '.pdf') {
    if (!PDF_MIME_TYPES.has(mime)) {
      throw new AppError(
        400,
        'INVALID_FILE_TYPE',
        'Unsupported file type. Only PDF and TXT documents are accepted.'
      );
    }
    fileType = 'pdf';
  } else if (ext === '.txt') {
    if (!TXT_MIME_TYPES.has(mime)) {
      throw new AppError(
        400,
        'INVALID_FILE_TYPE',
        'Unsupported file type. Only PDF and TXT documents are accepted.'
      );
    }
    fileType = 'txt';
  } else {
    throw new AppError(
      400,
      'INVALID_FILE_TYPE',
      'Unsupported file extension. Only .pdf and .txt files are supported.'
    );
  }

  let extracted = '';

  if (fileType === 'txt') {
    extracted = normalizeExtractedText(file.buffer.toString('utf8'));
  } else {
    if (!hasPdfSignature(file.buffer)) {
      throw new AppError(
        400,
        'PDF_EXTRACTION_FAILED',
        'The uploaded PDF file appears to be invalid or corrupted.'
      );
    }

    try {
      const result = await extractText(new Uint8Array(file.buffer), {
        mergePages: true,
      });
      const rawText = Array.isArray(result.text)
        ? result.text.join('\n\n')
        : result.text;
      extracted = normalizeExtractedText(rawText ?? '');
    } catch {
      throw new AppError(
        400,
        'PDF_EXTRACTION_FAILED',
        'Could not extract text from the uploaded PDF file.'
      );
    }
  }

  if (!extracted) {
    throw new AppError(
      400,
      'EMPTY_DOCUMENT_TEXT',
      'No readable text was found in the uploaded document.'
    );
  }

  if (extracted.length > MAX_TEXT_LENGTH) {
    throw new AppError(
      400,
      'TEXT_TOO_LONG',
      `Extracted document text exceeds the maximum allowed length of ${MAX_TEXT_LENGTH.toLocaleString()} characters.`
    );
  }

  return {
    text: extracted,
    fileType,
  };
}
