import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';

interface ThemePaletteContextType {
  palette: string;
  setPalette: (palette: string) => void;
}

const ThemePaletteContext = createContext<ThemePaletteContextType>({
  palette: '',
  setPalette: () => {},
});

export const ThemePaletteProvider = ({ children }: { children: React.ReactNode }) => {
  const [palette, setPaletteState] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme-palette') || '';
    }
    return '';
  });
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (palette && palette !== 'default') {
      document.documentElement.setAttribute('data-theme', palette);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [palette]);

  const setPalette = (newPalette: string) => {
    setPaletteState(newPalette);
    localStorage.setItem('theme-palette', newPalette);
    if (newPalette && newPalette !== 'default') {
      document.documentElement.setAttribute('data-theme', newPalette);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  return (
    <ThemePaletteContext.Provider value={{ palette: mounted ? palette : '', setPalette }}>
      {children}
    </ThemePaletteContext.Provider>
  );
};

export const useThemePalette = () => useContext(ThemePaletteContext);
