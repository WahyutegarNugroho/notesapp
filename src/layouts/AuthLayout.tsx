import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { BookText } from 'lucide-react';

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { session, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && session) {
      router.push('/dashboard');
    }
  }, [session, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-canvas p-8">
        <div className="w-full max-w-4xl flex gap-8 animate-pulse">
          <div className="hidden sm:block sm:w-1/2 space-y-4">
            <div className="h-12 w-12 bg-surface-strong rounded-xl" />
            <div className="h-6 bg-surface-strong rounded w-3/4" />
            <div className="h-6 bg-surface-strong rounded w-1/2" />
            <div className="h-4 bg-surface-strong rounded w-full" />
            <div className="h-4 bg-surface-strong rounded w-5/6" />
          </div>
          <div className="flex-1 space-y-4">
            <div className="h-4 bg-surface-strong rounded w-1/3" />
            <div className="h-10 bg-surface-strong rounded w-full" />
            <div className="h-4 bg-surface-strong rounded w-1/3" />
            <div className="h-10 bg-surface-strong rounded w-full" />
            <div className="h-10 bg-surface-strong rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (session) return null;

  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-canvas">
      {/* Left editorial side */}
      <div className="hidden sm:flex sm:w-1/2 bg-canvas-soft flex-col justify-center px-16 relative overflow-hidden">
        <div className="gradient-orb gradient-orb-mint w-96 h-96 -top-20 -left-20" />
        <div className="gradient-orb gradient-orb-lavender w-80 h-80 bottom-10 right-10" />
        <div className="gradient-orb gradient-orb-peach w-64 h-64 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="relative z-10">
          <BookText className="h-12 w-12 text-ink/60 mb-6" />
          <h1 className="font-heading text-5xl font-light leading-tight text-ink mb-4 tracking-tight">
            Catatan Anda,<br />Aman & Tertata.
          </h1>
          <p className="text-body text-lg max-w-md leading-relaxed">
            Buat catatan, atur dengan folder dan tag, dan akses dari mana saja. Cepat, aman, dan gratis.
          </p>
        </div>
      </div>

      {/* Right form side */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center sm:hidden mb-8">
            <BookText className="h-10 w-10 text-ink mx-auto" />
            <h2 className="mt-4 font-heading text-3xl font-light text-ink">Notes App</h2>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
