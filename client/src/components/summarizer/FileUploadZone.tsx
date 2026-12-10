import { useRef, useState, type DragEvent, type ChangeEvent } from 'react';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import { Button } from '../ui/Button';
import type { Translations } from '../../i18n';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_EXTENSIONS = ['.pdf', '.txt'];
const ALLOWED_MIME_TYPES = ['application/pdf', 'text/plain'];

interface FileUploadZoneProps {
  file: File | null;
  onSelectFile: (file: File | null) => void;
  error?: string | null;
  onValidationError: (message: string | null) => void;
  disabled?: boolean;
  isProcessing?: boolean;
  t: Translations;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileUploadZone({
  file,
  onSelectFile,
  error,
  onValidationError,
  disabled = false,
  isProcessing = false,
  t,
}: FileUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateAndSetFile = (candidate: File | undefined) => {
    if (!candidate) return;

    const lowerName = candidate.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
    const hasValidMime =
      !candidate.type || ALLOWED_MIME_TYPES.includes(candidate.type);

    if (!hasValidExt || !hasValidMime) {
      onValidationError(t.workspace.validation.invalidFileType);
      return;
    }

    if (candidate.size > MAX_FILE_SIZE_BYTES) {
      onValidationError(t.workspace.validation.fileTooLarge);
      return;
    }

    onValidationError(null);
    onSelectFile(candidate);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    validateAndSetFile(selected);
    e.target.value = '';
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const dropped = e.dataTransfer.files?.[0];
    validateAndSetFile(dropped);
  };

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,application/pdf,text/plain"
        onChange={handleFileChange}
        disabled={disabled}
        className="sr-only"
        aria-label={t.workspace.browseFiles}
      />

      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`bg-surface border border-dashed rounded-xl px-6 py-10 text-center transition-colors duration-150 ${
            error
              ? 'border-error'
              : isDragging
                ? 'border-accent bg-surface-muted/70'
                : 'border-border hover:border-text-secondary/50'
          }`}
        >
          <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border text-accent flex items-center justify-center mx-auto mb-3">
            <Upload className="w-4 h-4" />
          </div>

          <p className="text-sm font-medium text-text-primary">
            {t.workspace.uploadTitle}
          </p>
          <p className="text-xs text-text-secondary mt-1 mb-4">
            {t.workspace.uploadSubtitle}
          </p>

          <Button
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            {t.workspace.browseFiles}
          </Button>

          <p className="text-[11px] text-text-secondary mt-4">
            {t.workspace.uploadFormats}
          </p>
        </div>
      ) : (
        <div className="bg-surface border border-border rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border text-accent flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-text-secondary">
                  {t.workspace.selectedFile}
                </p>
                <p className="text-sm font-medium text-text-primary truncate">
                  {file.name}
                </p>
                <p className="text-xs text-text-secondary mt-0.5">
                  {formatFileSize(file.size)} ·{' '}
                  {file.name.toLowerCase().endsWith('.pdf') ? 'PDF' : 'TXT'}
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                onSelectFile(null);
                onValidationError(null);
              }}
              aria-label={t.workspace.removeFile}
              title={t.workspace.removeFile}
              className="p-2 rounded-lg text-text-secondary hover:text-error hover:bg-surface-muted transition-colors cursor-pointer disabled:opacity-50 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {isProcessing && (
            <div className="flex items-center gap-2 pt-2.5 border-t border-border text-xs text-text-secondary">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-accent shrink-0" />
              <span>{t.workspace.processingFile}</span>
            </div>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-error font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
