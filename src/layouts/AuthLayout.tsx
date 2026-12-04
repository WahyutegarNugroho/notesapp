import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { TapeStrip } from '../components/features/LandingArtwork';
import { BookText, Eye, EyeOff, FolderTree, Lock, Share2 } from 'lucide-react';

export const AUTH_INPUT_CLASS =
  'h-12 w-full min-w-0 rounded-xl border-[1.5px] border-[#64748B] bg-white px-4 py-3 text-base text-[#1A202C] placeholder:text-[#64748B] outline-none transition-colors focus-visible:border-[#1A202C] focus-visible:ring-2 focus-visible:ring-[#1A202C] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:bg-[#F3F5F9] disabled:opacity-50';

/**
 * Accessible password input with keyboard-reachable visibility toggle (>= 44x44px).
 */
export function AuthPasswordInput({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={showPassword ? 'text' : 'password'}
        className={`${AUTH_INPUT_CLASS} pr-12 ${className}`}
      />
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        aria-pressed={showPassword}
        className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-xl text-[#4A5568] hover:text-[#1A202C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]"
      >
        {showPassword ? (
          <EyeOff className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Eye className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

/**
 * Shared split paper-and-sticky-note layout for MyNotes authentication screens.
 */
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
      <div
        lang="id"
        role="status"
        aria-label="Memuat halaman autentikasi"
        className="min-h-screen flex flex-col lg:flex-row bg-[#FFFBF4] text-[#1A202C]"
      >
        <div className="hidden lg:flex lg:w-[46%] bg-[#F3F5F9] border-r border-[#1A202C]/10 p-12 xl:p-16 flex-col justify-between">
          <div className="h-10 w-32 rounded-xl bg-[#1A202C]/10" />
          <div className="space-y-4 max-w-md">
            <div className="h-8 w-3/4 rounded-lg bg-[#1A202C]/10" />
            <div className="h-5 w-full rounded-lg bg-[#1A202C]/10" />
            <div className="h-32 w-full rounded-2xl bg-[#FCE68B]/60 border-[1.5px] border-[#1A202C]/20" />
          </div>
          <div className="h-4 w-48 rounded bg-[#1A202C]/10" />
        </div>
        <div className="flex-1 flex items-center justify-center px-5 py-12">
          <div className="w-full max-w-[440px] rounded-2xl border-[1.5px] border-[#1A202C]/20 bg-white p-7 sm:p-8 space-y-5">
            <div className="h-7 w-48 rounded-lg bg-[#F3F5F9]" />
            <div className="h-4 w-64 rounded bg-[#F3F5F9]" />
            <div className="h-12 w-full rounded-xl bg-[#F3F5F9]" />
            <div className="h-12 w-full rounded-xl bg-[#F3F5F9]" />
            <div className="h-12 w-full rounded-xl bg-[#B8C7FF]/60" />
          </div>
        </div>
      </div>
    );
  }

  if (session) return null;

  return (
    <div
      lang="id"
      style={
        {
          '--ink': '#1A202C',
          '--background': '#FFFBF4',
          '--ring': '#1A202C',
        } as React.CSSProperties
      }
      className="min-h-screen flex flex-col lg:flex-row bg-[#FFFBF4] text-[#1A202C] font-sans antialiased selection:bg-[#FCE68B] selection:text-[#1A202C]"
    >
      <a
        href="#auth-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1A202C] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke formulir
      </a>

      {/* Left editorial panel (desktop) */}
      <aside className="hidden lg:flex lg:w-[46%] bg-[#F3F5F9] border-r border-[#1A202C]/10 px-12 xl:px-16 py-10 flex-col justify-between">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F5F9]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C]">MyNotes</span>
          </Link>
        </div>

        <div className="my-auto py-8 max-w-md">
          <h2 className="text-3xl xl:text-[2.25rem] font-bold tracking-[-0.025em] leading-[1.12] text-[#1A202C] mb-4 text-balance">
            Catatan Anda tersusun rapi di satu ruang kerja.
          </h2>
          <p className="text-base text-[#4A5568] leading-[1.6] mb-10">
            Simpan catatan kerja di folder terpisah dan aktifkan tautan baca saat siap dibagikan.
          </p>

          <div className="space-y-5">
            <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-5 shadow-[0_5px_0_rgba(26,32,44,0.08)] -rotate-1">
              <TapeStrip />
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-[9px] border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center shrink-0"
                >
                  <FolderTree className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#1A202C] mb-1">
                    Folder bertingkat dan tag
                  </div>
                  <p className="text-sm text-[#334155] leading-snug">
                    Temukan catatan lama dalam hitungan detik melalui filter tag dan pencarian judul.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#B0DEF7] p-5 shadow-[0_5px_0_rgba(26,32,44,0.08)] rotate-1 ml-4">
              <TapeStrip />
              <div className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-[9px] border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center shrink-0"
                >
                  <Share2 className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#1A202C] mb-1">
                    Privat bawaan, publik sesuai pilihan
                  </div>
                  <p className="text-sm text-[#334155] leading-snug">
                    Catatan hanya bisa Anda akses kecuali Anda menyalakan tautan publik.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#4A5568]">
          <Lock className="w-4 h-4 text-[#1A202C] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Autentikasi aman via Supabase Auth.</span>
        </div>
      </aside>

      {/* Right / Mobile form column */}
      <div className="flex-1 flex flex-col">
        <header className="lg:hidden px-5 pt-6 pb-2 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C]">MyNotes</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-[#4A5568] hover:text-[#1A202C] rounded-xl"
          >
            Beranda
          </Link>
        </header>

        <main
          id="auth-main"
          className="flex-1 flex items-center justify-center px-5 py-8 sm:px-8 sm:py-12"
        >
          <div className="w-full max-w-[440px]">
            <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-white p-6 sm:p-8 shadow-[0_6px_0_rgba(26,32,44,0.08)]">
              <TapeStrip />
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
