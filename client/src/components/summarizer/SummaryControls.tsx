import { RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';
import { SegmentedControl } from '../ui/SegmentedControl';
import { Toggle } from '../ui/Toggle';
import type {
  OutputLanguage,
  SummaryLength,
  SummaryOptions,
} from '../../types/summarizer';
import type { Translations } from '../../i18n';

interface SummaryControlsProps {
  options: SummaryOptions;
  onChange: (patch: Partial<SummaryOptions>) => void;
  onSubmit: () => void;
  onReset: () => void;
  isLoading: boolean;
  submitDisabled?: boolean;
  canReset: boolean;
  hasResult: boolean;
  t: Translations;
}

export function SummaryControls({
  options,
  onChange,
  onSubmit,
  onReset,
  isLoading,
  submitDisabled = false,
  canReset,
  hasResult,
  t,
}: SummaryControlsProps) {
  const lengthOptions: Array<{ value: SummaryLength; label: string }> = [
    { value: 'short', label: t.workspace.lengthShort },
    { value: 'medium', label: t.workspace.lengthMedium },
    { value: 'detailed', label: t.workspace.lengthDetailed },
  ];

  const outputLangOptions: Array<{ value: OutputLanguage; label: string }> = [
    { value: 'en', label: t.workspace.langEnglish },
    { value: 'ar', label: t.workspace.langArabic },
  ];

  return (
    <div className="pt-4 border-t border-border space-y-4">
      <div
        className={`grid grid-cols-1 gap-3.5 ${
          hasResult || isLoading ? '' : 'sm:grid-cols-2'
        }`}
      >
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-text-secondary">
            {t.workspace.lengthLabel}
          </span>
          <SegmentedControl
            options={lengthOptions}
            value={options.length}
            onChange={(length) => onChange({ length })}
            ariaLabel={t.workspace.lengthLabel}
            fullWidth
            disabled={isLoading}
          />
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-text-secondary">
            {t.workspace.outputLanguageLabel}
          </span>
          <SegmentedControl
            options={outputLangOptions}
            value={options.outputLanguage}
            onChange={(outputLanguage) => onChange({ outputLanguage })}
            ariaLabel={t.workspace.outputLanguageLabel}
            fullWidth
            disabled={isLoading}
          />
        </div>
      </div>

      <Toggle
        id="include-key-points"
        checked={options.includeKeyPoints}
        onChange={(includeKeyPoints) => onChange({ includeKeyPoints })}
        label={t.workspace.includeKeyPoints}
        description={t.workspace.includeKeyPointsHint}
        disabled={isLoading}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/70">
        <Button
          variant="primary"
          size="md"
          loading={isLoading}
          disabled={submitDisabled}
          onClick={onSubmit}
          className="min-w-[152px]"
        >
          {isLoading
            ? t.workspace.summarizingAction
            : hasResult
              ? t.workspace.updateSummaryAction
              : t.workspace.summarizeAction}
        </Button>

        {canReset && (
          <Button
            variant="ghost"
            size="sm"
            disabled={isLoading}
            onClick={onReset}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            {t.workspace.resetWorkspace}
          </Button>
        )}
      </div>
    </div>
  );
}
