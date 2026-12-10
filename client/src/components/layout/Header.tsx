import { Menu, Globe } from 'lucide-react';
import type { NavPage, UiLanguage } from '../../types/summarizer';
import type { Translations } from '../../i18n';

interface HeaderProps {
  activePage: NavPage;
  uiLanguage: UiLanguage;
  onChangeLanguage: (lang: UiLanguage) => void;
  onOpenMobileMenu: () => void;
  t: Translations;
}

export function Header({
  activePage,
  uiLanguage,
  onChangeLanguage,
  onOpenMobileMenu,
  t,
}: HeaderProps) {
  const titleMap: Record<NavPage, string> = {
    workspace: t.header.workspaceTitle,
    history: t.header.historyTitle,
    settings: t.header.settingsTitle,
  };

  return (
    <header className="h-14 bg-surface/95 border-b border-border sticky top-0 z-20 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label={t.nav.openMenu}
          className="lg:hidden p-2 -ms-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-muted transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-sm sm:text-[15px] font-semibold text-text-primary truncate">
          {titleMap[activePage]}
        </h1>
      </div>

      {/* Language Switcher */}
      <div
        className="inline-flex items-center gap-1.5"
        role="group"
        aria-label={t.header.languageLabel}
      >
        <Globe className="w-3.5 h-3.5 text-text-secondary hidden sm:block" />
        <div className="inline-flex items-center p-0.5 bg-surface-muted border border-border rounded-lg">
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={uiLanguage === 'en'}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer font-latin ${
              uiLanguage === 'en'
                ? 'bg-surface text-text-primary border border-border/80'
                : 'text-text-secondary border border-transparent hover:text-text-primary'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('ar')}
            aria-pressed={uiLanguage === 'ar'}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer font-arabic ${
              uiLanguage === 'ar'
                ? 'bg-surface text-text-primary border border-border/80'
                : 'text-text-secondary border border-transparent hover:text-text-primary'
            }`}
          >
            العربية
          </button>
        </div>
      </div>
    </header>
  );
}
