import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeProvider } from '@mui/material/styles';

import { DEFAULT_THEME_MODE, THEME_MODE_STORAGE_KEY } from '../constants/preferences';
import { createAppTheme } from '../theme/theme';
import { ThemeModeContext, type ThemeMode } from './themeModeContext';

function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return DEFAULT_THEME_MODE;

  const saved = window.localStorage.getItem(THEME_MODE_STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') return saved;

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(getInitialMode);
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const toggle = () => setMode((m) => (m === 'light' ? 'dark' : 'light'));

  useEffect(() => {
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, mode);
    // shadcn/ui components read their dark palette from this class (see index.css).
    document.documentElement.classList.toggle('dark', mode === 'dark');
  }, [mode]);

  return (
    <ThemeModeContext.Provider value={{ mode, setMode, toggle }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
