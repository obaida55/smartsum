import { useEffect, useState } from 'react';
import {
  Copy,
  Check,
  Download,
  RefreshCw,
  FileText,
} from 'lucide-react';
import { Button } from '../ui/Button';
import type { SummaryResult } from '../../types/summarizer';
import type { Translations } from '../../i18n';

interface SummaryResultPanelProps {
  result: SummaryResult | null;
  isLoading: boolean;
  onSummarizeAgain: () => void;
  t: Translations;
}

export function SummaryResultPanel({
  result,
  isLoading,
  onSummarizeAgain,
  t,
}: SummaryResultPanelProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [result]);

  const buildPlainText = (res: SummaryResult): string => {
    const sections: string[] = [res.summary];
    if (res.keyPoints.length > 0) {
      const heading =
        res.outputLanguage === 'ar' ? 'النقاط الرئيسية:' : 'Key Points:';
      const bullets = res.keyPoints.map((pt) => `- ${pt}`).join('\n');
      sections.push(`${heading}\n${bullets}`);
    }
    return sections.join('\n\n');
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = buildPlainText(result);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!result) return;
    const content = buildPlainText(result);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = t.results.downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <section
        aria-live="polite"
        aria-busy="true"
        className="bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-text-primary">
            {t.results.loadingTitle}
          </h2>
          <p className="text-xs text-text-secondary">
            {t.results.loadingDescription}
          </p>
        </div>

        <div className="space-y-3 animate-pulse">
          <div className="h-3.5 bg-surface-muted rounded w-full" />
          <div className="h-3.5 bg-surface-muted rounded w-11/12" />
          <div className="h-3.5 bg-surface-muted rounded w-5/6" />
          <div className="h-3.5 bg-surface-muted rounded w-9/12" />
        </div>

        <div className="pt-4 border-t border-border space-y-2.5 animate-pulse">
          <div className="h-3 bg-surface-muted rounded w-28" />
          <div className="h-3 bg-surface-muted rounded w-10/12" />
          <div className="h-3 bg-surface-muted rounded w-4/5" />
          <div className="h-3 bg-surface-muted rounded w-3/4" />
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="border border-dashed border-border rounded-xl p-8 text-center flex flex-col items-center justify-center min-h-[280px]">
        <div className="w-10 h-10 rounded-lg bg-surface-muted border border-border text-text-secondary flex items-center justify-center mb-3">
          <FileText className="w-4 h-4" />
        </div>
        <h2 className="text-sm font-semibold text-text-primary">
          {t.results.emptyTitle}
        </h2>
        <p className="text-xs text-text-secondary mt-1.5 max-w-sm leading-relaxed">
          {t.results.emptyDescription}
        </p>
      </section>
    );
  }

  const isOutputRtl = result.outputLanguage === 'ar';
  const lengthLabel =
    result.length === 'short'
      ? t.workspace.lengthShort
      : result.length === 'detailed'
        ? t.workspace.lengthDetailed
        : t.workspace.lengthMedium;
  const outputLangLabel =
    result.outputLanguage === 'ar'
      ? t.workspace.langArabic
      : t.workspace.langEnglish;
  const sourceDisplay =
    result.sourceMeta.type === 'file'
      ? result.sourceMeta.filename
      : `${result.sourceMeta.wordCount.toLocaleString()} ${t.workspace.words}`;

  return (
    <section
      aria-live="polite"
      className="bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-6"
    >
      {/* Document Header & Actions */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border">
        <div className="space-y-1 min-w-0">
          <h2 className="text-base font-semibold text-text-primary">
            {t.results.heading}
          </h2>
          <p className="text-xs text-text-secondary truncate">
            {lengthLabel} · {outputLangLabel} · {t.results.sourcePrefix}:{' '}
            {sourceDisplay}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            aria-label={copied ? t.results.copied : t.results.copy}
            icon={
              copied ? (
                <Check className="w-3.5 h-3.5 text-success" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )
            }
          >
            <span className={copied ? 'text-success' : ''}>
              {copied ? t.results.copied : t.results.copy}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={handleDownloadTxt}
            icon={<Download className="w-3.5 h-3.5" />}
          >
            {t.results.downloadTxt}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            disabled={isLoading}
            onClick={onSummarizeAgain}
            icon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            {t.results.summarizeAgain}
          </Button>
        </div>
      </div>

      {/* Editorial Reading Body (uses output language direction & typography) */}
      <article
        dir={isOutputRtl ? 'rtl' : 'ltr'}
        lang={result.outputLanguage}
        className={`space-y-4 text-[15px] leading-[1.8] text-text-primary ${
          isOutputRtl ? 'font-arabic text-right' : 'font-latin text-left'
        }`}
      >
        {result.summary.split('\n\n').map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {result.keyPoints.length > 0 && (
          <div className="pt-5 mt-6 border-t border-border">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3.5">
              {isOutputRtl ? 'النقاط الرئيسية' : 'Key Points'}
            </h3>
            <ul className="space-y-2.5 text-sm leading-relaxed text-text-primary">
              {result.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 mt-2.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </section>
  );
}
