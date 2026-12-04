import React from 'react';
import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { BookText, Bug, WifiOff } from 'lucide-react';
import ErrorPage from './_error';
import { TapeStrip } from '../components/features/LandingArtwork';

interface TestErrorPageProps {
  statusCode?: number;
  shouldCrash?: boolean;
}

const PREVIEW_LINKS = [
  { href: '/halaman-yang-tidak-ada', label: '404 Asli (Custom 404 Route)', badge: '404' },
  { href: '/500', label: '500 Langsung (Custom 500 Page)', badge: '500' },
  { href: '/offline', label: 'Offline (Koneksi Terputus)', badge: 'Offline' },
  { href: '/test-error?status=400', label: '400 - Permintaan Tidak Valid', badge: '400' },
  { href: '/test-error?status=401', label: '401 - Sesi Login Berakhir', badge: '401' },
  { href: '/test-error?status=403', label: '403 - Akses Ditolak', badge: '403' },
  { href: '/test-error?status=429', label: '429 - Rate Limit / Terlalu Banyak Permintaan', badge: '429' },
  { href: '/test-error?status=502', label: '502 - Koneksi Layanan Terganggu', badge: '502' },
  { href: '/test-error?status=503', label: '503 - Pemeliharaan Layanan', badge: '503' },
  { href: '/test-error?crash=1', label: 'Simulasi Crash UI (AppErrorBoundary)', badge: 'Runtime' },
];

export default function TestErrorPage({ statusCode, shouldCrash }: TestErrorPageProps) {
  if (shouldCrash) {
    throw new Error('Simulasi error runtime UI untuk menguji AppErrorBoundary.');
  }

  if (typeof statusCode === 'number') {
    return <ErrorPage statusCode={statusCode} />;
  }

  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] font-sans antialiased flex flex-col"
    >
      <Head>
        <title>Daftar Preview Halaman Error | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <header className="border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20 bg-[#FFFBF4]/95 dark:bg-[#13161E]/95">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
              MyNotes
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10 px-5 sm:px-8">
        <div className="relative max-w-2xl mx-auto rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 sm:p-8 shadow-[0_6px_0_rgba(26,32,44,0.08)]">
          <TapeStrip />

          <div className="flex items-center gap-2.5 mb-2">
            <Bug className="w-5 h-5 text-[#1A202C] dark:text-[#F1F5F9]" aria-hidden="true" />
            <h1 className="text-2xl font-bold text-[#1A202C] dark:text-[#F1F5F9]">
              Preview Halaman Error (Dev Only)
            </h1>
          </div>
          <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] mb-6">
            Klik salah satu tautan di bawah ini untuk menguji tampilan tiap halaman error. Halaman ini otomatis tidak aktif di build produksi.
          </p>

          <ul className="space-y-2.5">
            {PREVIEW_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between gap-3 min-h-[48px] px-4 py-2.5 rounded-xl border-[1.5px] border-[#1A202C]/25 dark:border-[#94A3B8]/35 bg-[#FFFBF4] dark:bg-[#1B1F2A] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] hover:bg-[#FCE68B]/40 transition-colors"
                >
                  <span className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]">
                    {item.label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#1A202C]/25 bg-white px-3 py-0.5 text-xs font-bold text-[#1A202C] shrink-0">
                    {item.badge === 'Offline' && <WifiOff className="w-3 h-3" aria-hidden="true" />}
                    {item.badge}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<TestErrorPageProps> = async (context) => {
  if (process.env.NODE_ENV !== 'development') {
    return { notFound: true };
  }

  const rawStatus = typeof context.query.status === 'string' ? Number(context.query.status) : NaN;
  const statusCode = Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599 ? rawStatus : undefined;
  const shouldCrash = context.query.crash === '1';

  return {
    props: {
      ...(statusCode !== undefined ? { statusCode } : {}),
      ...(shouldCrash ? { shouldCrash: true } : {}),
    },
  };
};
