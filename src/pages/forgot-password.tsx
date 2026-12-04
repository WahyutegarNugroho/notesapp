import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { AUTH_INPUT_CLASS, AuthLayout } from '../layouts/AuthLayout';
import { Label } from '../components/ui/label';
import { apiFetch } from '../utils/apiFetch';
import { CheckCircle2, Loader2, OctagonX } from 'lucide-react';
import { toast } from 'sonner';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

    setIsLoading(true);

    try {
      await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: trimmedEmail }),
      });

      setEmail(trimmedEmail);
      setIsSent(true);
      toast.success('Tautan pemulihan telah dikirim!');
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim tautan.';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Head>
        <title>Lupa Kata Sandi | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      {isSent ? (
        <div className="space-y-6" role="status" aria-live="polite">
          <div className="flex flex-col items-center text-center rounded-xl border-[1.5px] border-[#1A202C] bg-[#F0FDF4] p-7">
            <div className="w-14 h-14 rounded-full border-[1.5px] border-[#15803D] bg-white flex items-center justify-center mb-4">
              <CheckCircle2 className="h-7 w-7 text-[#15803D]" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-[#1A202C] mb-2">Periksa email Anda</h1>
            <p className="text-[15px] text-[#334155] leading-relaxed">
              Kami telah mengirimkan tautan untuk mengatur ulang kata sandi ke{' '}
              <span className="font-semibold text-[#1A202C]">{email}</span>.
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex w-full items-center justify-center min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
          >
            Kembali ke halaman masuk
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] mb-2">
              Pulihkan akun Anda
            </h1>
            <p className="text-[15px] text-[#4A5568] leading-relaxed">
              Masukkan email yang terdaftar untuk menerima tautan pengaturan ulang kata sandi.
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

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-semibold text-[#1A202C]">
                Alamat email
              </Label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className={AUTH_INPUT_CLASS}
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex w-full items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                <span>{isLoading ? 'Mengirim...' : 'Kirim Tautan Pemulihan'}</span>
              </button>
            </div>

            <p className="text-center text-sm text-[#4A5568] pt-1">
              Ingat kata sandi Anda?{' '}
              <Link
                href="/login"
                className="inline-flex items-center min-h-[44px] font-semibold text-[#1A202C] underline underline-offset-4 hover:text-[#334155]"
              >
                Kembali ke halaman masuk
              </Link>
            </p>
          </form>
        </>
      )}
    </AuthLayout>
  );
}
