import multer from 'multer';
import type { NextFunction, Request, Response } from 'express';
import { AppError } from './errorHandler.js';

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
});

const singleFileUpload = upload.single('file');

export function optionalDocumentUpload(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (!req.is('multipart/form-data')) {
    next();
    return;
  }

  singleFileUpload(req, res, (err: unknown) => {
    if (!err) {
      next();
      return;
    }

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        next(
          new AppError(
            413,
            'FILE_TOO_LARGE',
            'Uploaded file exceeds the 10 MB maximum size limit.'
          )
        );
        return;
      }

      next(
        new AppError(
          400,
          'INVALID_UPLOAD',
          'Invalid file upload request. Upload a single PDF or TXT file in the "file" field.'
        )
      );
      return;
    }

    next(err);
  });
}
