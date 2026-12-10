import { useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { TextInputArea } from '../components/summarizer/TextInputArea';
import { FileUploadZone } from '../components/summarizer/FileUploadZone';
import { SummaryControls } from '../components/summarizer/SummaryControls';
import { SummaryResultPanel } from '../components/summarizer/SummaryResultPanel';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import {
  ApiRequestError,
  MAX_TEXT_LENGTH,
  summarizeFile,
  summarizeText,
} from '../services/api';
import { SAMPLE_TEXTS } from '../services/sampleTexts';
import type {
  InputMode,
  SummaryOptions,
  SummaryResult,
  UserSettings,
} from '../types/summarizer';
import type { Translations } from '../i18n';

interface WorkspacePageProps {
  settings: UserSettings;
  resetSignal: number;
  onSummaryGenerated: (result: SummaryResult) => void;
  t: Translations;
}

type LastSource =
  | { mode: 'text'; text: string }
  | { mode: 'file'; file: File };

function getLocalizedErrorMessage(code: string, t: Translations): string {
  switch (code) {
    case 'EMPTY_TEXT':
      return t.workspace.validation.emptyText;
    case 'TEXT_TOO_LONG':
      return t.workspace.validation.textTooLong;
    case 'MISSING_FILE':
      return t.workspace.validation.noFileSelected;
    case 'INVALID_FILE_TYPE':
      return t.workspace.validation.invalidFileType;
    case 'FILE_TOO_LARGE':
      return t.workspace.validation.fileTooLarge;
    case 'EMPTY_DOCUMENT_TEXT':
      return t.workspace.errors.emptyDocumentText;
    case 'PDF_EXTRACTION_FAILED':
      return t.workspace.errors.pdfExtractionFailed;
    case 'AI_NOT_CONFIGURED':
      return t.workspace.errors.aiNotConfigured;
    case 'AI_RATE_LIMITED':
    case 'RATE_LIMITED':
      return t.workspace.errors.aiRateLimited;
    case 'AI_AUTH_ERROR':
      return t.workspace.errors.aiAuthError;
    case 'AI_INVALID_RESPONSE':
      return t.workspace.errors.aiInvalidResponse;
    case 'AI_PROVIDER_ERROR':
      return t.workspace.errors.aiProviderError;
    case 'NETWORK_ERROR':
      return t.workspace.errors.networkError;
    case 'VALIDATION_ERROR':
    case 'INVALID_JSON':
    case 'INVALID_UPLOAD':
      return t.workspace.errors.validationError;
    default:
      return t.workspace.errors.unknownError;
  }
}

export function WorkspacePage({
  settings,
  resetSignal,
  onSummaryGenerated,
  t,
}: WorkspacePageProps) {
  const [inputMode, setInputMode] = useState<InputMode>('text');
  const [text, setText] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [apiErrorCode, setApiErrorCode] = useState<string | null>(null);
  const [options, setOptions] = useState<SummaryOptions>({
    length: settings.defaultLength,
    outputLanguage: settings.defaultOutputLanguage,
    includeKeyPoints: settings.defaultIncludeKeyPoints,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SummaryResult | null>(null);
  const lastSourceRef = useRef<LastSource | null>(null);

  // Sync default options when user updates preferences before creating a summary
  useEffect(() => {
    if (!result && !isLoading) {
      setOptions({
        length: settings.defaultLength,
        outputLanguage: settings.defaultOutputLanguage,
        includeKeyPoints: settings.defaultIncludeKeyPoints,
      });
    }
  }, [
    settings.defaultLength,
    settings.defaultOutputLanguage,
    settings.defaultIncludeKeyPoints,
    result,
    isLoading,
  ]);

  // Reset workspace when user clicks "New Summary" in sidebar
  useEffect(() => {
    if (resetSignal === 0) return;
    setText('');
    setSelectedFile(null);
    setValidationError(null);
    setApiErrorCode(null);
    setResult(null);
    setIsLoading(false);
    lastSourceRef.current = null;
    setOptions({
      length: settings.defaultLength,
      outputLanguage: settings.defaultOutputLanguage,
      includeKeyPoints: settings.defaultIncludeKeyPoints,
    });
  }, [
    resetSignal,
    settings.defaultLength,
    settings.defaultOutputLanguage,
    settings.defaultIncludeKeyPoints,
  ]);

  const handleModeChange = (mode: InputMode) => {
    setInputMode(mode);
    setValidationError(null);
    setApiErrorCode(null);
  };

  const runSummarization = async (source: LastSource) => {
    if (isLoading) return;

    setValidationError(null);
    setApiErrorCode(null);
    setIsLoading(true);
    lastSourceRef.current = source;

    try {
      if (source.mode === 'file') {
        const response = await summarizeFile({
          file: source.file,
          length: options.length,
          outputLanguage: options.outputLanguage,
          includeKeyPoints: options.includeKeyPoints,
        });

        const nextResult: SummaryResult = {
          summary: response.summary,
          keyPoints: response.keyPoints,
          outputLanguage: response.outputLanguage,
          length: response.length,
          sourceMeta: {
            type: 'file',
            filename: response.sourceFilename ?? source.file.name,
          },
          generatedAt: new Date().toISOString(),
        };

        setResult(nextResult);
        onSummaryGenerated(nextResult);
      } else {
        const wordCount = source.text.split(/\s+/).length;
        const response = await summarizeText({
          text: source.text,
          length: options.length,
          outputLanguage: options.outputLanguage,
          includeKeyPoints: options.includeKeyPoints,
        });

        const nextResult: SummaryResult = {
          summary: response.summary,
          keyPoints: response.keyPoints,
          outputLanguage: response.outputLanguage,
          length: response.length,
          sourceMeta: { type: 'text', wordCount },
          generatedAt: new Date().toISOString(),
        };

        setResult(nextResult);
        onSummaryGenerated(nextResult);
      }
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setApiErrorCode(error.code);
      } else {
        setApiErrorCode('UNKNOWN_ERROR');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (isLoading) return;

    if (inputMode === 'file') {
      if (!selectedFile) {
        setValidationError(t.workspace.validation.noFileSelected);
        setApiErrorCode(null);
        return;
      }
      await runSummarization({ mode: 'file', file: selectedFile });
      return;
    }

    const trimmed = text.trim();
    if (!trimmed) {
      setValidationError(t.workspace.validation.emptyText);
      setApiErrorCode(null);
      return;
    }

    if (trimmed.length > MAX_TEXT_LENGTH) {
      setValidationError(t.workspace.validation.textTooLong);
      setApiErrorCode(null);
      return;
    }

    await runSummarization({ mode: 'text', text: trimmed });
  };

  const handleSummarizeAgain = async () => {
    if (isLoading) return;

    if (inputMode === 'file' && selectedFile) {
      await runSummarization({ mode: 'file', file: selectedFile });
      return;
    }

    if (inputMode === 'text' && text.trim()) {
      const trimmed = text.trim();
      if (trimmed.length > MAX_TEXT_LENGTH) {
        setValidationError(t.workspace.validation.textTooLong);
        return;
      }
      await runSummarization({ mode: 'text', text: trimmed });
      return;
    }

    if (lastSourceRef.current) {
      await runSummarization(lastSourceRef.current);
    }
  };

  const handleReset = () => {
    setText('');
    setSelectedFile(null);
    setValidationError(null);
    setApiErrorCode(null);
    setResult(null);
    setIsLoading(false);
    lastSourceRef.current = null;
  };

  const hasSplitLayout = Boolean(result) || isLoading;
  const canReset = Boolean(text || selectedFile || result || apiErrorCode);
  const apiErrorMessage = apiErrorCode
    ? getLocalizedErrorMessage(apiErrorCode, t)
    : null;

  return (
    <div
      className={
        hasSplitLayout ? 'max-w-7xl mx-auto' : 'max-w-3xl mx-auto'
      }
    >
      {/* Introductory heading (only prominent before split view) */}
      {!hasSplitLayout && (
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-text-primary">
            {t.workspace.heading}
          </h2>
          <p className="text-sm text-text-secondary mt-1.5 leading-relaxed max-w-2xl">
            {t.workspace.description}
          </p>
        </div>
      )}

      <div
        className={
          hasSplitLayout
            ? 'grid grid-cols-1 xl:grid-cols-12 gap-6 items-start'
            : 'space-y-6'
        }
      >
        {/* Source Input & Options Panel (aligned cleanly with Results panel) */}
        <section
          aria-label={t.workspace.sourceSectionTitle}
          className={`bg-surface border border-border rounded-xl overflow-hidden ${
            hasSplitLayout ? 'xl:col-span-5' : ''
          }`}
        >
          {/* Panel Header with integrated mode switcher */}
          <div className="px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-text-primary">
              {t.workspace.sourceSectionTitle}
            </h2>

            <SegmentedControl<InputMode>
              options={[
                { value: 'text', label: t.workspace.inputModeText },
                { value: 'file', label: t.workspace.inputModeFile },
              ]}
              value={inputMode}
              onChange={handleModeChange}
              ariaLabel={t.workspace.sourceSectionTitle}
              disabled={isLoading}
            />
          </div>

          <div className="p-5 space-y-5">
            {inputMode === 'text' ? (
              <TextInputArea
                value={text}
                onChange={(val) => {
                  setText(val);
                  if (validationError) setValidationError(null);
                  if (apiErrorCode) setApiErrorCode(null);
                }}
                onClear={() => {
                  setText('');
                  setValidationError(null);
                  setApiErrorCode(null);
                }}
                onLoadSample={() => {
                  setText(SAMPLE_TEXTS[settings.uiLanguage]);
                  setValidationError(null);
                  setApiErrorCode(null);
                }}
                error={validationError}
                disabled={isLoading}
                compact={hasSplitLayout}
                t={t}
              />
            ) : (
              <FileUploadZone
                file={selectedFile}
                onSelectFile={(file) => {
                  setSelectedFile(file);
                  if (apiErrorCode) setApiErrorCode(null);
                }}
                error={validationError}
                onValidationError={setValidationError}
                disabled={isLoading}
                isProcessing={isLoading}
                t={t}
              />
            )}

            {apiErrorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 px-4 py-3 rounded-xl bg-error/5 border border-error/30 text-xs sm:text-sm text-error"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.workspace.errors.title}</p>
                  <p className="text-xs leading-relaxed text-error/90">
                    {apiErrorMessage}
                  </p>
                </div>
              </div>
            )}

            <SummaryControls
              options={options}
              onChange={(patch) => setOptions((prev) => ({ ...prev, ...patch }))}
              onSubmit={handleSummarize}
              onReset={handleReset}
              isLoading={isLoading}
              canReset={canReset}
              hasResult={Boolean(result)}
              t={t}
            />
          </div>
        </section>

        {/* Results Pane (aligned side-by-side at top edge on wide screens) */}
        {hasSplitLayout && (
          <div className="xl:col-span-7">
            <SummaryResultPanel
              result={result}
              isLoading={isLoading}
              onSummarizeAgain={handleSummarizeAgain}
              t={t}
            />
          </div>
        )}
      </div>
    </div>
  );
}
