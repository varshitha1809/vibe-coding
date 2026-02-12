import { useState, useEffect } from 'react';
import type { ParsedPhysics, ScenarioParameters } from '../types/physics';

interface SessionState {
  inputText?: string;
  parseResult?: ParsedPhysics | null;
  parameters?: ScenarioParameters | null;
}

const SESSION_KEY = 'physivision-session';

export function useSessionState(): [SessionState, (state: SessionState) => void] {
  const [state, setState] = useState<SessionState>(() => {
    try {
      const stored = sessionStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  return [state, setState];
}
