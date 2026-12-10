import { useEffect } from 'react';
import {
  FileText,
  FilePlus2,
  Clock,
  Settings,
  X,
} from 'lucide-react';
import type { NavPage } from '../../types/summarizer';
import type { Translations } from '../../i18n';

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  onNewSummary: () => void;
  historyCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  t: Translations;
}

export function Sidebar({
  activePage,
  onNavigate,
  onNewSummary,
  historyCount,
  mobileOpen,
  onCloseMobile,
  t,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const navItems: Array<{
    id: NavPage;
    label: string;
    icon: typeof FilePlus2;
    action: () => void;
  }> = [
    {
      id: 'workspace',
      label: t.nav.newSummary,
      icon: FilePlus2,
      action: () => {
        onNewSummary();
        onCloseMobile();
      },
    },
    {
      id: 'history',
      label: t.nav.history,
      icon: Clock,
      action: () => {
        onNavigate('history');
        onCloseMobile();
      },
    },
    {
      id: 'settings',
      label: t.nav.settings,
      icon: Settings,
      action: () => {
        onNavigate('settings');
        onCloseMobile();
      },
    },
  ];

  const content = (
    <div className="flex flex-col h-full bg-surface border-e border-border w-60 select-none">
      {/* Brand */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-border shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate('workspace');
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 rounded-lg p-1 -ms-1"
        >
          <span className="w-7 h-7 rounded-lg bg-accent text-white flex items-center justify-center shrink-0">
            <FileText className="w-3.5 h-3.5" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-text-primary">
            {t.app.name}
          </span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.nav.closeMenu}
          className="lg:hidden p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-muted transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex-1 p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.action}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                isActive
                  ? 'bg-surface-muted text-text-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-muted/60'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  isActive ? 'text-accent' : 'text-text-secondary'
                }`}
              />
              <span className="truncate flex-1 text-start">{item.label}</span>
              {item.id === 'history' && historyCount > 0 && (
                <span className="px-1.5 py-0.5 text-[11px] font-medium text-text-secondary bg-bg border border-border rounded-md leading-none">
                  {historyCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border flex items-center justify-between text-xs text-text-secondary shrink-0">
        <span>{t.app.name}</span>
        <span className="font-mono text-[11px]">{t.app.version}</span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">
        {content}
      </aside>

      {/* Mobile & tablet drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-text-primary/25 transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
