import { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { WorkspacePage } from './pages/WorkspacePage';
import { HistoryPage } from './pages/HistoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { useSettings } from './hooks/useSettings';
import { useHistory } from './hooks/useHistory';
import { translations } from './i18n';
import type { NavPage } from './types/summarizer';

export default function App() {
  const { settings, updateSettings, resetSettings } = useSettings();
  const { entries, addEntry, removeEntry, clearHistory } = useHistory();
  const [activePage, setActivePage] = useState<NavPage>('workspace');
  const [resetSignal, setResetSignal] = useState(0);

  const t = translations[settings.uiLanguage];

  const handleNewSummary = () => {
    if (activePage === 'workspace') {
      setResetSignal((prev) => prev + 1);
    } else {
      setActivePage('workspace');
    }
  };

  return (
    <AppShell
      activePage={activePage}
      onNavigate={setActivePage}
      onNewSummary={handleNewSummary}
      historyCount={entries.length}
      uiLanguage={settings.uiLanguage}
      onChangeLanguage={(uiLanguage) => updateSettings({ uiLanguage })}
      t={t}
    >
      <div className={activePage === 'workspace' ? 'block' : 'hidden'}>
        <WorkspacePage
          settings={settings}
          resetSignal={resetSignal}
          onSummaryGenerated={addEntry}
          t={t}
        />
      </div>

      {activePage === 'history' && (
        <HistoryPage
          entries={entries}
          onRemoveEntry={removeEntry}
          onClearHistory={clearHistory}
          onStartNewSummary={() => setActivePage('workspace')}
          uiLanguage={settings.uiLanguage}
          t={t}
        />
      )}

      {activePage === 'settings' && (
        <SettingsPage
          settings={settings}
          onUpdateSettings={updateSettings}
          onResetSettings={resetSettings}
          t={t}
        />
      )}
    </AppShell>
  );
}
