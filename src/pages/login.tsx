import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  AUTH_INPUT_CLASS,
  AuthLayout,
  AuthPasswordInput,
} from '../layouts/AuthLayout';
import { Label } from '../components/ui/label';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch } from '../utils/apiFetch';
import { Loader2, OctagonX } from 'lucide-react';

function mapLoginError(message: string): string {
  const normalized = message.toLowerCase();
  if (normalized.includes('invalid login credentials')) {
    return 'Email atau kata sandi tidak cocok. Periksa kembali dan coba lagi.';
  }
  if (normalized.includes('email not confirmed')) {
    return 'Email Anda belum diverifikasi. Periksa kotak masuk email untuk tautan verifikasi.';
  }
  return message;
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { refreshSession } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError('Alamat email wajib diisi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Masukkan format email yang valid, misalnya nama@email.com.');
      return;
    }
    if (!password) {
      setError('Kata sandi wajib diisi.');
      return;
    }

    setIsLoading(true);

    try {
      await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: trimmedEmail,
          password,
        }),
      });

      await refreshSession();
      router.push('/dashboard');
    } catch (err: unknown) {
      const rawMessage =
        err instanceof Error ? err.message : 'Terjadi kesalahan saat masuk.';
      setError(mapLoginError(rawMessage));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Head>
        <title>Masuk | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <div className="mb-6">
        <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] mb-2">
          Masuk ke MyNotes
        </h1>
        <p className="text-[15px] text-[#4A5568] leading-relaxed">
          Masukkan email dan kata sandi untuk membuka catatan Anda.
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
            <Label htmlFor="email-address" className="text-sm font-semibold text-[#1A202C]">
              Email
            </Label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="password" className="text-sm font-semibold text-[#1A202C]">
                Kata sandi
              </Label>
              <Link
                href="/forgot-password"
                className="inline-flex items-center min-h-[44px] -my-2 px-1 text-sm font-medium text-[#4A5568] hover:text-[#1A202C] underline underline-offset-4"
              >
                Lupa kata sandi?
              </Link>
            </div>
            <AuthPasswordInput
              id="password"
              name="password"
              autoComplete="current-password"
              required
              placeholder="Masukkan kata sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            {isLoading ? 'Memproses...' : 'Masuk'}
          </button>
        </div>

        <p className="text-center text-sm text-[#4A5568] pt-1">
          Belum punya akun?{' '}
          <Link
            href="/register"
            className="inline-flex items-center min-h-[44px] font-semibold text-[#1A202C] underline underline-offset-4 hover:text-[#334155]"
          >
            Daftar sekarang
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
