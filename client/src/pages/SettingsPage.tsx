import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { Toggle } from '../components/ui/Toggle';
import type {
  OutputLanguage,
  SummaryLength,
  UiLanguage,
  UserSettings,
} from '../types/summarizer';
import type { Translations } from '../i18n';

interface SettingsPageProps {
  settings: UserSettings;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onResetSettings: () => void;
  t: Translations;
}

export function SettingsPage({
  settings,
  onUpdateSettings,
  onResetSettings,
  t,
}: SettingsPageProps) {
  const [savedVisible, setSavedVisible] = useState(false);

  const applyUpdate = (patch: Partial<UserSettings>) => {
    onUpdateSettings(patch);
    setSavedVisible(true);
    window.setTimeout(() => setSavedVisible(false), 1800);
  };

  const applyReset = () => {
    onResetSettings();
    setSavedVisible(true);
    window.setTimeout(() => setSavedVisible(false), 1800);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-text-primary">
            {t.settings.heading}
          </h2>
          <p className="text-sm text-text-secondary mt-1 leading-relaxed">
            {t.settings.description}
          </p>
        </div>

        <span
          aria-live="polite"
          className={`inline-flex items-center gap-1.5 text-xs font-medium text-success transition-opacity duration-150 ${
            savedVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Check className="w-3.5 h-3.5" />
          {t.settings.savedNotice}
        </span>
      </div>

      {/* Interface section */}
      <section className="bg-surface border border-border rounded-xl divide-y divide-border">
        <div className="px-5 py-3.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            {t.settings.interfaceSection}
          </h3>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 max-w-md">
            <p className="text-sm font-medium text-text-primary">
              {t.settings.interfaceLanguage}
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {t.settings.interfaceLanguageHint}
            </p>
          </div>

          <SegmentedControl<UiLanguage>
            options={[
              { value: 'en', label: 'English' },
              { value: 'ar', label: 'العربية' },
            ]}
            value={settings.uiLanguage}
            onChange={(uiLanguage) => applyUpdate({ uiLanguage })}
            ariaLabel={t.settings.interfaceLanguage}
          />
        </div>
      </section>

      {/* Summarization defaults section */}
      <section className="bg-surface border border-border rounded-xl divide-y divide-border">
        <div className="px-5 py-3.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            {t.settings.defaultsSection}
          </h3>
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 max-w-md">
            <p className="text-sm font-medium text-text-primary">
              {t.settings.defaultLength}
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {t.settings.defaultLengthHint}
            </p>
          </div>

          <SegmentedControl<SummaryLength>
            options={[
              { value: 'short', label: t.workspace.lengthShort },
              { value: 'medium', label: t.workspace.lengthMedium },
              { value: 'detailed', label: t.workspace.lengthDetailed },
            ]}
            value={settings.defaultLength}
            onChange={(defaultLength) => applyUpdate({ defaultLength })}
            ariaLabel={t.settings.defaultLength}
          />
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5 max-w-md">
            <p className="text-sm font-medium text-text-primary">
              {t.settings.defaultOutputLanguage}
            </p>
            <p className="text-xs text-text-secondary leading-relaxed">
              {t.settings.defaultOutputLanguageHint}
            </p>
          </div>

          <SegmentedControl<OutputLanguage>
            options={[
              { value: 'en', label: t.workspace.langEnglish },
              { value: 'ar', label: t.workspace.langArabic },
            ]}
            value={settings.defaultOutputLanguage}
            onChange={(defaultOutputLanguage) =>
              applyUpdate({ defaultOutputLanguage })
            }
            ariaLabel={t.settings.defaultOutputLanguage}
          />
        </div>

        <div className="p-5">
          <Toggle
            id="settings-default-keypoints"
            checked={settings.defaultIncludeKeyPoints}
            onChange={(defaultIncludeKeyPoints) =>
              applyUpdate({ defaultIncludeKeyPoints })
            }
            label={t.settings.defaultKeyPoints}
            description={t.settings.defaultKeyPointsHint}
          />
        </div>
      </section>

      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={applyReset}
          icon={<RotateCcw className="w-3.5 h-3.5" />}
        >
          {t.settings.resetDefaults}
        </Button>
      </div>
    </div>
  );
}
