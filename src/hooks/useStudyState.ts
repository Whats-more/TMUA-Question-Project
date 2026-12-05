import { useState, useEffect, useCallback } from 'react';

export interface StudyState {
  completed: Record<string, boolean>;
  bookmarked: Record<string, boolean>;
  notes: Record<string, string>;
}

const STORAGE_KEY = 'tmua_uatuk_study_state_v1';

const DEFAULT_STATE: StudyState = {
  completed: {},
  bookmarked: {},
  notes: {},
};

function loadState(): StudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyState>;
    return {
      completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
      bookmarked: parsed.bookmarked && typeof parsed.bookmarked === 'object' ? parsed.bookmarked : {},
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyState() {
  const [state, setState] = useState<StudyState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleCompleted = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.completed };
      if (next[id]) delete next[id];
      else next[id] = true;
      return { ...prev, completed: next };
    });
  }, []);

  const toggleBookmarked = useCallback((id: string) => {
    setState((prev) => {
      const next = { ...prev.bookmarked };
      if (next[id]) delete next[id];
      else next[id] = true;
      return { ...prev, bookmarked: next };
    });
  }, []);

  const setNote = useCallback((id: string, note: string) => {
    setState((prev) => {
      const next = { ...prev.notes };
      if (!note.trim()) delete next[id];
      else next[id] = note;
      return { ...prev, notes: next };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const importState = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<StudyState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState({
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        bookmarked: parsed.bookmarked && typeof parsed.bookmarked === 'object' ? parsed.bookmarked : {},
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    state,
    toggleCompleted,
    toggleBookmarked,
    setNote,
    resetAll,
    importState,
  };
}
