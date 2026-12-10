import { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { NavPage, UiLanguage } from '../../types/summarizer';
import type { Translations } from '../../i18n';

interface AppShellProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onNewSummary: () => void;
  historyCount: number;
  uiLanguage: UiLanguage;
  onChangeLanguage: (lang: UiLanguage) => void;
  t: Translations;
  children: ReactNode;
}

export function AppShell({
  activePage,
  onNavigate,
  onNewSummary,
  historyCount,
  uiLanguage,
  onChangeLanguage,
  t,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-bg text-text-primary">
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        onNewSummary={onNewSummary}
        historyCount={historyCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        t={t}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          activePage={activePage}
          uiLanguage={uiLanguage}
          onChangeLanguage={onChangeLanguage}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          t={t}
        />
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
