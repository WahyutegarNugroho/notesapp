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
      <div className="min-h-screen flex items-center justify-center bg-card p-8">
        <div className="w-full max-w-4xl flex gap-8 animate-pulse">
          <div className="hidden sm:block sm:w-1/2 space-y-4">
            <div className="h-12 w-12 bg-muted rounded-lg" />
            <div className="h-6 bg-muted rounded w-3/4" />
            <div className="h-6 bg-muted rounded w-1/2" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-5/6" />
          </div>
          <div className="flex-1 space-y-4">
            <div className="h-4 bg-muted rounded w-1/3" />
            <div className="h-10 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-1/3" />
            <div className="h-10 bg-muted rounded w-full" />
            <div className="h-10 bg-muted rounded w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (session) return null;

  return (
    <div className="min-h-screen flex flex-col sm:flex-row bg-card">
      {/* Left visual side */}
      <div className="hidden sm:flex sm:w-1/2 bg-zinc-900 flex-col justify-center px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-800/20" />
        <div className="relative z-10">
          <BookText className="h-16 w-16 text-indigo-400 mb-6" />
          <h1 className="text-4xl font-extrabold text-white mb-4 tracking-tight">Catatan Anda, <br /> Aman & Tertata.</h1>
          <p className="text-zinc-400 text-lg max-w-md">Buat catatan, atur dengan folder dan tag, dan akses dari mana saja. Cepat, aman, dan gratis.</p>
        </div>
      </div>
      
      {/* Right form side */}
      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center sm:hidden mb-8">
             <BookText className="h-12 w-12 text-primary mx-auto" />
             <h2 className="mt-4 text-2xl font-bold text-foreground">Notes App</h2>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};
