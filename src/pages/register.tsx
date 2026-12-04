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
import { CheckCircle2, Loader2, OctagonX } from 'lucide-react';

function getStrengthMeta(score: number) {
  if (score < 30) {
    return {
      label: 'Lemah',
      barClass: 'bg-[#B91C1C]',
      badgeClass: 'bg-[#FEF2F2] text-[#B91C1C] border-[#B91C1C]/40',
    };
  }
  if (score < 60) {
    return {
      label: 'Sedang',
      barClass: 'bg-[#B45309]',
      badgeClass: 'bg-[#FEF3C7] text-[#92400E] border-[#B45309]/40',
    };
  }
  if (score < 85) {
    return {
      label: 'Kuat',
      barClass: 'bg-[#15803D]',
      badgeClass: 'bg-[#F0FDF4] text-[#15803D] border-[#15803D]/40',
    };
  }
  return {
    label: 'Sangat kuat',
    barClass: 'bg-[#15803D]',
    badgeClass: 'bg-[#F0FDF4] text-[#15803D] border-[#15803D]/40',
  };
}

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const { refreshSession } = useAuth();

  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 6) score += 20;
    if (pwd.length >= 10) score += 15;
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[a-z]/.test(pwd)) score += 15;
    if (/[0-9]/.test(pwd)) score += 15;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 15;
    return Math.min(score, 100);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setError('Nama lengkap wajib diisi.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Masukkan alamat email yang valid, misalnya nama@email.com.');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi harus terdiri dari minimal 6 karakter.');
      return;
    }

    setIsLoading(true);
    setSuccess(false);

    try {
      const data = await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          password,
        }),
      });

      if (data?.sessionCreated) {
        await refreshSession();
        router.push('/dashboard');
        return;
      }

      setSuccess(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Terjadi kesalahan saat mendaftar.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const strengthMeta = getStrengthMeta(passwordStrength);

  return (
    <AuthLayout>
      <Head>
        <title>Daftar | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      {success ? (
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="flex flex-col items-center text-center rounded-xl border-[1.5px] border-[#1A202C] bg-[#F0FDF4] p-7">
            <div className="w-14 h-14 rounded-full border-[1.5px] border-[#15803D] bg-white flex items-center justify-center mb-4">
              <CheckCircle2 className="w-7 h-7 text-[#15803D]" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A202C] mb-2">
              Pendaftaran berhasil
            </h1>
            <p className="text-[15px] text-[#334155] leading-relaxed">
              Periksa kotak masuk email Anda (<span className="font-semibold text-[#1A202C]">{email}</span>) untuk verifikasi akun sebelum masuk.
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
          >
            Lanjut ke halaman masuk
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] mb-2">
              Buat akun MyNotes
            </h1>
            <p className="text-[15px] text-[#4A5568] leading-relaxed">
              Buat akun gratis untuk menyusun catatan di folder dan membagikannya lewat tautan.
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
                <Label htmlFor="name" className="text-sm font-semibold text-[#1A202C]">
                  Nama lengkap
                </Label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Nama lengkap Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={AUTH_INPUT_CLASS}
                />
              </div>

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
                <div className="flex items-baseline justify-between gap-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-[#1A202C]">
                    Kata sandi
                  </Label>
                  <span className="text-sm text-[#4A5568]">Min. 6 karakter</span>
                </div>
                <AuthPasswordInput
                  id="password"
                  name="password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                  placeholder="Buat kata sandi"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordStrength(calculateStrength(e.target.value));
                  }}
                />
                {password && (
                  <div className="pt-1.5 space-y-2" aria-live="polite">
                    <div className="flex gap-1.5 h-1.5" aria-hidden="true">
                      <div
                        className={`flex-1 rounded-full transition-colors ${strengthMeta.barClass}`}
                      />
                      <div
                        className={`flex-1 rounded-full transition-colors ${
                          passwordStrength >= 30 ? strengthMeta.barClass : 'bg-[#E2E8F0]'
                        }`}
                      />
                      <div
                        className={`flex-1 rounded-full transition-colors ${
                          passwordStrength >= 60 ? strengthMeta.barClass : 'bg-[#E2E8F0]'
                        }`}
                      />
                      <div
                        className={`flex-1 rounded-full transition-colors ${
                          passwordStrength >= 85 ? strengthMeta.barClass : 'bg-[#E2E8F0]'
                        }`}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#4A5568]">Kekuatan kata sandi</span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${strengthMeta.badgeClass}`}
                      >
                        {strengthMeta.label}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {isLoading ? 'Memproses...' : 'Daftar Akun'}
              </button>
            </div>

            <p className="text-center text-sm text-[#4A5568] pt-1">
              Sudah punya akun?{' '}
              <Link
                href="/login"
                className="inline-flex items-center min-h-[44px] font-semibold text-[#1A202C] underline underline-offset-4 hover:text-[#334155]"
              >
                Masuk di sini
              </Link>
            </p>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
