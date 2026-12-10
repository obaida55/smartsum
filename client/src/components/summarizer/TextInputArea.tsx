import { Trash2, FileText } from 'lucide-react';
import type { Translations } from '../../i18n';

interface TextInputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onLoadSample: () => void;
  error?: string | null;
  disabled?: boolean;
  compact?: boolean;
  t: Translations;
}

export function TextInputArea({
  value,
  onChange,
  onClear,
  onLoadSample,
  error,
  disabled = false,
  compact = false,
  t,
}: TextInputAreaProps) {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor="smartsum-source-text"
          className="text-xs font-medium text-text-secondary"
        >
          {t.workspace.textLabel}
        </label>

        <div className="flex items-center gap-3">
          {!value && (
            <button
              type="button"
              disabled={disabled}
              onClick={onLoadSample}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-3.5 h-3.5" />
              {t.workspace.loadSample}
            </button>
          )}
          {value && (
            <button
              type="button"
              disabled={disabled}
              onClick={onClear}
              className="inline-flex items-center gap-1 text-xs font-medium text-text-secondary hover:text-error transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.workspace.clear}
            </button>
          )}
        </div>
      </div>

      <div
        className={`bg-bg/50 border rounded-xl transition-colors duration-150 focus-within:bg-surface focus-within:border-accent ${
          error ? 'border-error' : 'border-border'
        }`}
      >
        <textarea
          id="smartsum-source-text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder={t.workspace.textPlaceholder}
          rows={compact ? 8 : 11}
          className="w-full resize-y bg-transparent px-4 py-3.5 text-sm leading-relaxed text-text-primary placeholder:text-text-secondary/75 focus:outline-none disabled:opacity-60 min-h-[160px]"
        />

        <div className="px-4 py-2 border-t border-border/80 flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center gap-3">
            <span>
              {charCount.toLocaleString()} {t.workspace.characters}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {wordCount.toLocaleString()} {t.workspace.words}
            </span>
          </div>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs text-error font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
