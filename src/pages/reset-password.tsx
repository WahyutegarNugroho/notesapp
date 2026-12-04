import React, { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch } from '../utils/apiFetch';
import { AuthPasswordInput } from '../layouts/AuthLayout';
import { TapeStrip } from '../components/features/LandingArtwork';
import { Label } from '../components/ui/label';
import { BookText, KeyRound, Loader2, Lock, OctagonX } from 'lucide-react';
import { toast } from 'sonner';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const recoveryParamsRef = useRef<{
    code?: string;
    accessToken?: string;
    refreshToken?: string;
  }>({});
  const router = useRouter();
  const { refreshSession } = useAuth();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const searchParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));

    const code = searchParams.get('code') || undefined;
    const accessToken = hashParams.get('access_token') || undefined;
    const refreshToken = hashParams.get('refresh_token') || undefined;
    const type = hashParams.get('type') || searchParams.get('type');

    if (code || accessToken || refreshToken) {
      recoveryParamsRef.current = { code, accessToken, refreshToken };
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    if (type === 'recovery' || code || accessToken) {
      toast.info('Silakan masukkan kata sandi baru Anda.');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      const msg = 'Kata sandi harus terdiri dari minimal 6 karakter.';
      setError(msg);
      toast.error(msg);
      return;
    }
    if (password !== confirmPassword) {
      const msg = 'Konfirmasi kata sandi tidak cocok.';
      setError(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);

    try {
      const recovery = recoveryParamsRef.current;
      await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          password,
          ...(recovery.code ? { code: recovery.code } : {}),
          ...(recovery.accessToken
            ? { accessToken: recovery.accessToken }
            : {}),
          ...(recovery.refreshToken
            ? { refreshToken: recovery.refreshToken }
            : {}),
        }),
      });

      await refreshSession();
      toast.success('Kata sandi berhasil diubah!');
      router.push('/dashboard');
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan kata sandi.';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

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
      <Head>
        <title>Ubah Kata Sandi | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <a
        href="#reset-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1A202C] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke formulir
      </a>

      {/* Left editorial panel (does not redirect active recovery sessions) */}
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
            Amankan kembali akses ke catatan Anda.
          </h2>
          <p className="text-base text-[#4A5568] leading-[1.6] mb-10">
            Buat kata sandi baru yang kuat dan mudah Anda ingat sebelum kembali ke ruang kerja.
          </p>

          <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-5 shadow-[0_5px_0_rgba(26,32,44,0.08)] -rotate-1">
            <TapeStrip />
            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-[9px] border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center shrink-0"
              >
                <KeyRound className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
              </span>
              <div>
                <div className="text-sm font-bold text-[#1A202C] mb-1">
                  Tips kata sandi aman
                </div>
                <p className="text-sm text-[#334155] leading-snug">
                  Gunakan kombinasi minimal 6 karakter dengan huruf besar, angka, atau simbol.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-[#4A5568]">
          <Lock className="w-4 h-4 text-[#1A202C] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>Pemulihan akun melalui Supabase Auth.</span>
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
            href="/login"
            className="inline-flex items-center min-h-[44px] px-3 text-sm font-medium text-[#4A5568] hover:text-[#1A202C] rounded-xl"
          >
            Masuk
          </Link>
        </header>

        <main
          id="reset-main"
          className="flex-1 flex items-center justify-center px-5 py-8 sm:px-8 sm:py-12"
        >
          <div className="w-full max-w-[440px]">
            <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-white p-6 sm:p-8 shadow-[0_6px_0_rgba(26,32,44,0.08)]">
              <TapeStrip />

              <div className="mb-6">
                <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] mb-2">
                  Buat kata sandi baru
                </h1>
                <p className="text-[15px] text-[#4A5568] leading-relaxed">
                  Masukkan kata sandi baru Anda di bawah ini untuk menyelesaikan pemulihan akun.
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                {error && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="flex items-start gap-2.5 rounded-xl border-[1.5px] border-[#B91C1C] bg-[#FEF2F2] p-3.5 text-sm font-medium text-[#B91C1C]"
                  >
                    <OctagonX className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <Label htmlFor="password" className="text-sm font-semibold text-[#1A202C]">
                        Kata sandi baru
                      </Label>
                      <span className="text-sm text-[#4A5568]">Min. 6 karakter</span>
                    </div>
                    <AuthPasswordInput
                      id="password"
                      name="password"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi baru"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="confirm-password"
                      className="text-sm font-semibold text-[#1A202C]"
                    >
                      Konfirmasi kata sandi
                    </Label>
                    <AuthPasswordInput
                      id="confirm-password"
                      name="confirmPassword"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi kata sandi baru"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                    <span>{isLoading ? 'Menyimpan...' : 'Simpan Kata Sandi'}</span>
                  </button>
                </div>

                <p className="text-center text-sm text-[#4A5568] pt-1">
                  <Link
                    href="/login"
                    className="inline-flex items-center min-h-[44px] font-semibold text-[#1A202C] underline underline-offset-4 hover:text-[#334155]"
                  >
                    Kembali ke halaman masuk
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
