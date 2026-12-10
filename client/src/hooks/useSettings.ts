import { useCallback, useEffect, useState } from 'react';
import type { UserSettings } from '../types/summarizer';

const STORAGE_KEY = 'smartsum:settings:v1';

export const DEFAULT_SETTINGS: UserSettings = {
  uiLanguage: 'en',
  defaultLength: 'medium',
  defaultOutputLanguage: 'en',
  defaultIncludeKeyPoints: true,
};

function loadSettings(): UserSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;

    return {
      uiLanguage: parsed.uiLanguage === 'ar' ? 'ar' : 'en',
      defaultLength:
        parsed.defaultLength === 'short' ||
        parsed.defaultLength === 'medium' ||
        parsed.defaultLength === 'detailed'
          ? parsed.defaultLength
          : DEFAULT_SETTINGS.defaultLength,
      defaultOutputLanguage: parsed.defaultOutputLanguage === 'ar' ? 'ar' : 'en',
      defaultIncludeKeyPoints:
        typeof parsed.defaultIncludeKeyPoints === 'boolean'
          ? parsed.defaultIncludeKeyPoints
          : DEFAULT_SETTINGS.defaultIncludeKeyPoints,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());

  useEffect(() => {
    const isRtl = settings.uiLanguage === 'ar';
    document.documentElement.lang = settings.uiLanguage;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  return {
    settings,
    updateSettings,
    resetSettings,
  };
}
