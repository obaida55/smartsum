import { useCallback, useEffect, useState } from 'react';
import type { HistoryEntry, SummaryResult } from '../types/summarizer';

const HISTORY_STORAGE_KEY = 'smartsum:history:v1';
const MAX_HISTORY_ENTRIES = 50;

function loadHistory(): HistoryEntry[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is HistoryEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.summary === 'string' &&
        Array.isArray(item.keyPoints)
    );
  } catch {
    return [];
  }
}

export function useHistory() {
  const [entries, setEntries] = useState<HistoryEntry[]>(() => loadHistory());

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [entries]);

  const addEntry = useCallback((result: SummaryResult) => {
    const entry: HistoryEntry = {
      ...result,
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };

    setEntries((prev) => [entry, ...prev].slice(0, MAX_HISTORY_ENTRIES));
    return entry;
  }, []);

  const removeEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setEntries([]);
  }, []);

  return {
    entries,
    addEntry,
    removeEntry,
    clearHistory,
  };
}
