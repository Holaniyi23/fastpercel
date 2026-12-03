import { useCallback, useEffect, useState } from 'react';

/**
 * Persist a piece of state to sessionStorage under a key. Used to keep the
 * multi-step application form draft across reloads. Callers are responsible
 * for excluding sensitive values (e.g. the resume File) before saving.
 */
export function useSessionDraft<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota / serialization errors.
    }
  }, [key, value]);

  const clear = useCallback(() => {
    sessionStorage.removeItem(key);
    setValue(initial);
  }, [key, initial]);

  return [value, setValue, clear] as const;
}