import React, { useEffect, useSyncExternalStore } from 'react';
import Head from 'next/head';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Palette, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/router';
import { useThemePalette } from '../contexts/ThemePaletteContext';

const THEMES = [
  { id: 'default', name: 'Folio', color: '#292524' },
  { id: 'dracula', name: 'Dracula', color: '#2d2d3a' },
  { id: 'nord', name: 'Nord', color: '#4c5a6a' },
  { id: 'sepia', name: 'Sepia', color: '#6b5a48' },
  { id: 'ocean', name: 'Ocean', color: '#2a4058' },
];

export default function SettingsPage() {
  const { session, isLoading } = useAuth();
  const router = useRouter();
  const { palette, setPalette } = useThemePalette();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isLoading && !session) {
      router.push('/login');
    }
  }, [session, isLoading, router]);

  if (isLoading || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-card">
        <div className="flex flex-col items-center gap-3 animate-pulse">
          <div className="w-12 h-12 bg-muted rounded-full" />
          <div className="h-4 bg-muted rounded w-32" />
        </div>
      </div>
    );
  }

  return (
    <DashboardLayout>
      <Head>
        <title>Pengaturan - NotesApp</title>
      </Head>

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Palette className="w-8 h-8 text-primary" />
            Pengaturan Tampilan
          </h1>
          <p className="mt-2 text-muted-foreground">
            Sesuaikan antarmuka aplikasi sesuai selera Anda.
          </p>
        </div>

        <div className="bg-background border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Tema Warna</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {mounted && THEMES.map((t) => {
                const isActive = palette === t.id || (!palette && t.id === 'default');
                return (
                <button
                  key={t.id}
                  onClick={() => setPalette(t.id)}
                  className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all hover:scale-[1.02] active:scale-[0.98] ${
                    isActive
                      ? 'border-primary bg-primary/10' 
                      : 'border-border hover:border-primary/50 dark:hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-6 h-6 rounded-full border border-hairline-strong shadow-inner" 
                      style={{ backgroundColor: t.color }}
                    />
                    <span className={`font-medium ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                      {t.name}
                    </span>
                  </div>
                  {isActive && (
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  )}
                </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
