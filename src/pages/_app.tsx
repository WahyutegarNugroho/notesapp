import { useEffect } from 'react';
import type { AppProps } from 'next/app';
import { Inter, EB_Garamond } from 'next/font/google';
import { AuthProvider } from '../contexts/AuthContext';
import { ThemeProvider } from 'next-themes';
import { ThemePaletteProvider } from '../contexts/ThemePaletteContext';
import { Toaster } from '../components/ui/sonner';
import { AppErrorBoundary } from '../components/features/AppErrorBoundary';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
});

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
});

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add(inter.variable, ebGaramond.variable);
    return () => {
      root.classList.remove(inter.variable, ebGaramond.variable);
    };
  }, []);

  return (
    <div className={`${inter.variable} ${ebGaramond.variable} font-sans`}>
      <ThemeProvider 
        attribute="class" 
        defaultTheme="system" 
        enableSystem
        themes={['light', 'dark']}
      >
        <ThemePaletteProvider>
          <AuthProvider>
            <AppErrorBoundary>
              <div className="animate-in fade-in-0 duration-300">
                <Component {...pageProps} />
              </div>
            </AppErrorBoundary>
            <Toaster position="top-right" richColors />
          </AuthProvider>
        </ThemePaletteProvider>
      </ThemeProvider>
    </div>
  );
}
