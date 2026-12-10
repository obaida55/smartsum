import { useEffect, useState } from 'react';
import {
  Clock,
  FilePlus2,
  FileText,
  AlignLeft,
  Copy,
  Check,
  Download,
  Trash2,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import type { HistoryEntry, UiLanguage } from '../types/summarizer';
import type { Translations } from '../i18n';

interface HistoryPageProps {
  entries: HistoryEntry[];
  onRemoveEntry: (id: string) => void;
  onClearHistory: () => void;
  onStartNewSummary: () => void;
  uiLanguage: UiLanguage;
  t: Translations;
}

export function HistoryPage({
  entries,
  onRemoveEntry,
  onClearHistory,
  onStartNewSummary,
  uiLanguage,
  t,
}: HistoryPageProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    entries[0]?.id ?? null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (entries.length === 0) {
      setSelectedId(null);
      return;
    }
    if (!selectedId || !entries.some((e) => e.id === selectedId)) {
      setSelectedId(entries[0].id);
    }
  }, [entries, selectedId]);

  const activeEntry =
    entries.find((e) => e.id === selectedId) ?? entries[0] ?? null;

  const formatSource = (entry: HistoryEntry): string =>
    entry.sourceMeta.type === 'file'
      ? entry.sourceMeta.filename
      : `${entry.sourceMeta.wordCount.toLocaleString()} ${t.workspace.words}`;

  const formatLength = (length: HistoryEntry['length']): string =>
    length === 'short'
      ? t.workspace.lengthShort
      : length === 'detailed'
        ? t.workspace.lengthDetailed
        : t.workspace.lengthMedium;

  const formatDate = (iso: string): string => {
    try {
      return new Intl.DateTimeFormat(uiLanguage === 'ar' ? 'ar-EG' : 'en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const buildPlainText = (entry: HistoryEntry): string => {
    const sections = [entry.summary];
    if (entry.keyPoints.length > 0) {
      const heading =
        entry.outputLanguage === 'ar' ? 'النقاط الرئيسية:' : 'Key Points:';
      sections.push(
        `${heading}\n${entry.keyPoints.map((pt) => `- ${pt}`).join('\n')}`
      );
    }
    return sections.join('\n\n');
  };

  const handleCopy = async (entry: HistoryEntry) => {
    const text = buildPlainText(entry);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(entry.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownload = (entry: HistoryEntry) => {
    const blob = new Blob([buildPlainText(entry)], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = t.results.downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (entries.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-8 sm:py-12">
        <section className="bg-surface border border-border rounded-xl px-6 py-12 sm:px-10 text-center flex flex-col items-center">
          <div className="w-11 h-11 rounded-xl bg-surface-muted border border-border text-accent flex items-center justify-center mb-4">
            <Clock className="w-5 h-5" />
          </div>

          <h2 className="text-lg font-semibold text-text-primary">
            {t.history.emptyTitle}
          </h2>

          <p className="text-sm text-text-secondary mt-2 max-w-md leading-relaxed">
            {t.history.emptyDescription}
          </p>

          <p className="text-xs text-text-secondary/90 mt-4 px-4 py-2.5 rounded-lg bg-surface-muted border border-border max-w-md leading-relaxed">
            {t.history.emptyNote}
          </p>

          <div className="mt-6">
            <Button
              variant="primary"
              size="md"
              onClick={onStartNewSummary}
              icon={<FilePlus2 className="w-4 h-4" />}
            >
              {t.history.startSummarizing}
            </Button>
          </div>
        </section>
      </div>
    );
  }

  const isOutputRtl = activeEntry?.outputLanguage === 'ar';

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-xl font-semibold tracking-tight text-text-primary">
              {t.history.heading}
            </h2>
            <span className="px-2 py-0.5 text-xs font-medium text-text-secondary bg-surface-muted border border-border rounded-md">
              {entries.length} {t.history.savedCount}
            </span>
          </div>
          <p className="text-sm text-text-secondary mt-1">
            {t.history.description}
          </p>
        </div>

        <Button
          variant="danger"
          size="sm"
          onClick={onClearHistory}
          icon={<Trash2 className="w-3.5 h-3.5" />}
        >
          {t.history.clearAll}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Saved list */}
        <aside className="lg:col-span-4 bg-surface border border-border rounded-xl divide-y divide-border overflow-hidden">
          {entries.map((entry) => {
            const isSelected = activeEntry?.id === entry.id;
            const isFile = entry.sourceMeta.type === 'file';
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedId(entry.id)}
                className={`w-full text-start p-4 transition-colors duration-150 cursor-pointer flex items-start gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 ${
                  isSelected
                    ? 'bg-surface-muted/80'
                    : 'hover:bg-surface-muted/40'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-surface border-accent/40 text-accent'
                      : 'bg-surface-muted border-border text-text-secondary'
                  }`}
                >
                  {isFile ? (
                    <FileText className="w-4 h-4" />
                  ) : (
                    <AlignLeft className="w-4 h-4" />
                  )}
                </span>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {formatSource(entry)}
                    </p>
                    <span className="text-[11px] text-text-secondary shrink-0">
                      {formatDate(entry.generatedAt)}
                    </span>
                  </div>
                  <p
                    dir={entry.outputLanguage === 'ar' ? 'rtl' : 'ltr'}
                    className={`text-xs text-text-secondary line-clamp-2 leading-relaxed ${
                      entry.outputLanguage === 'ar'
                        ? 'font-arabic text-right'
                        : 'font-latin text-left'
                    }`}
                  >
                    {entry.summary}
                  </p>
                  <p className="text-[11px] text-text-secondary">
                    {formatLength(entry.length)} ·{' '}
                    {entry.outputLanguage === 'ar'
                      ? t.workspace.langArabic
                      : t.workspace.langEnglish}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Active summary viewer */}
        {activeEntry && (
          <section className="lg:col-span-8 bg-surface border border-border rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-border">
              <div className="space-y-1 min-w-0">
                <h3 className="text-base font-semibold text-text-primary truncate">
                  {formatSource(activeEntry)}
                </h3>
                <p className="text-xs text-text-secondary">
                  {formatLength(activeEntry.length)} ·{' '}
                  {activeEntry.outputLanguage === 'ar'
                    ? t.workspace.langArabic
                    : t.workspace.langEnglish}{' '}
                  · {formatDate(activeEntry.generatedAt)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopy(activeEntry)}
                  aria-label={
                    copiedId === activeEntry.id ? t.results.copied : t.results.copy
                  }
                  icon={
                    copiedId === activeEntry.id ? (
                      <Check className="w-3.5 h-3.5 text-success" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )
                  }
                >
                  <span
                    className={copiedId === activeEntry.id ? 'text-success' : ''}
                  >
                    {copiedId === activeEntry.id
                      ? t.results.copied
                      : t.results.copy}
                  </span>
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleDownload(activeEntry)}
                  icon={<Download className="w-3.5 h-3.5" />}
                >
                  {t.results.downloadTxt}
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveEntry(activeEntry.id)}
                  aria-label={t.history.deleteItem}
                  title={t.history.deleteItem}
                  icon={<Trash2 className="w-3.5 h-3.5 text-error" />}
                />
              </div>
            </div>

            <article
              dir={isOutputRtl ? 'rtl' : 'ltr'}
              lang={activeEntry.outputLanguage}
              className={`space-y-4 text-[15px] leading-[1.85] text-text-primary ${
                isOutputRtl ? 'font-arabic text-right' : 'font-latin text-left'
              }`}
            >
              {activeEntry.summary.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              {activeEntry.keyPoints.length > 0 && (
                <div className="pt-5 mt-6 border-t border-border">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3.5">
                    {isOutputRtl ? 'النقاط الرئيسية' : 'Key Points'}
                  </h4>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-text-primary">
                    {activeEntry.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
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
        )}
      </div>
    </div>
  );
}
