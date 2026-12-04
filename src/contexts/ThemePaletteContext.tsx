import React, { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';

export type PaperAccentId = 'periwinkle' | 'yellow' | 'sky' | 'mint';

export interface PaperAccentOption {
  id: PaperAccentId;
  name: string;
  note: string;
  color: string;
  hoverColor: string;
}

export const PAPER_ACCENTS: PaperAccentOption[] = [
  {
    id: 'periwinkle',
    name: 'Periwinkle',
    note: 'Bawaan aplikasi',
    color: '#B8C7FF',
    hoverColor: '#A2B5FC',
  },
  {
    id: 'yellow',
    name: 'Kuning Mentega',
    note: 'Hangat dan kontras',
    color: '#FCE68B',
    hoverColor: '#F7DC6F',
  },
  {
    id: 'sky',
    name: 'Biru Langit',
    note: 'Tenang dan ringan',
    color: '#B0DEF7',
    hoverColor: '#95D0F2',
  },
  {
    id: 'mint',
    name: 'Hijau Mint',
    note: 'Segar di mata',
    color: '#D4F0DA',
    hoverColor: '#BCE6C5',
  },
];

function normalizeAccent(value: string | null | undefined): PaperAccentId {
  if (value && PAPER_ACCENTS.some((accent) => accent.id === value)) {
    return value as PaperAccentId;
  }
  return 'periwinkle';
}

function applyAccentCssVars(accentId: PaperAccentId) {
  if (typeof document === 'undefined') return;
  const accent = PAPER_ACCENTS.find((item) => item.id === accentId) ?? PAPER_ACCENTS[0];
  const root = document.documentElement;
  root.removeAttribute('data-theme');
  root.style.setProperty('--paper-accent', accent.color);
  root.style.setProperty('--paper-accent-hover', accent.hoverColor);
}

interface ThemePaletteContextType {
  palette: PaperAccentId;
  setPalette: (palette: PaperAccentId) => void;
}

const ThemePaletteContext = createContext<ThemePaletteContextType>({
  palette: 'periwinkle',
  setPalette: () => {},
});

export const ThemePaletteProvider = ({ children }: { children: React.ReactNode }) => {
  const [palette, setPaletteState] = useState<PaperAccentId>(() => {
    if (typeof window !== 'undefined') {
      return normalizeAccent(localStorage.getItem('theme-palette'));
    }
    return 'periwinkle';
  });

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    applyAccentCssVars(palette);
  }, [palette]);

  const setPalette = (newPalette: PaperAccentId) => {
    const normalized = normalizeAccent(newPalette);
    setPaletteState(normalized);
    localStorage.setItem('theme-palette', normalized);
    applyAccentCssVars(normalized);
  };

  return (
    <ThemePaletteContext.Provider
      value={{ palette: mounted ? palette : 'periwinkle', setPalette }}
    >
      {children}
    </ThemePaletteContext.Provider>
  );
};

export const useThemePalette = () => useContext(ThemePaletteContext);
