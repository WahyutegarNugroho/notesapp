import React from 'react';
import type { NextPageContext } from 'next';
import {
  AlertTriangle,
  Clock,
  FileQuestion,
  Home,
  Lock,
  LogIn,
  RefreshCw,
  ServerCrash,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ErrorStateCard, type ErrorCardTone } from '../components/features/ErrorStateCard';

interface ErrorPreset {
  pageTitle: string;
  codeLabel: string;
  title: string;
  description: string;
  hint: string;
  tone: ErrorCardTone;
  icon: LucideIcon;
  primaryAction: 'home' | 'login' | 'reload';
}

const ERROR_PRESETS: Record<number, ErrorPreset> = {
  400: {
    pageTitle: '400 - Permintaan Tidak Valid',
    codeLabel: 'Error 400',
    title: 'Permintaan tidak dapat diproses',
    description:
      'Data atau tautan yang dikirim tidak sesuai format yang diharapkan oleh server.',
    hint: 'Kembali ke halaman sebelumnya lalu ulangi tindakan Anda.',
    tone: 'yellow',
    icon: AlertTriangle,
    primaryAction: 'home',
  },
  401: {
    pageTitle: '401 - Sesi Berakhir',
    codeLabel: 'Error 401',
    title: 'Sesi login Anda telah berakhir',
    description:
      'Untuk menjaga keamanan catatan pribadi Anda, silakan masuk kembali ke akun MyNotes.',
    hint: 'Setelah masuk, Anda akan langsung diarahkan kembali ke ruang kerja.',
    tone: 'periwinkle',
    icon: Lock,
    primaryAction: 'login',
  },
  403: {
    pageTitle: '403 - Akses Ditolak',
    codeLabel: 'Error 403',
    title: 'Anda tidak memiliki izin membuka halaman ini',
    description:
      'Catatan atau halaman ini bersifat privat dan hanya dapat diakses oleh pemilik akunnya.',
    hint: 'Pastikan Anda masuk menggunakan akun yang tepat.',
    tone: 'periwinkle',
    icon: Lock,
    primaryAction: 'home',
  },
  404: {
    pageTitle: '404 - Halaman Tidak Ditemukan',
    codeLabel: 'Error 404',
    title: 'Halaman tidak ditemukan',
    description:
      'Halaman yang Anda buka mungkin sudah dipindahkan, dihapus, atau alamat tautannya keliru.',
    hint: 'Periksa kembali URL atau kembali ke halaman utama.',
    tone: 'yellow',
    icon: FileQuestion,
    primaryAction: 'home',
  },
  429: {
    pageTitle: '429 - Terlalu Banyak Permintaan',
    codeLabel: 'Error 429',
    title: 'Terlalu banyak percobaan dalam waktu singkat',
    description:
      'Demi menjaga kestabilan dan keamanan akun, permintaan Anda dibatasi sementara.',
    hint: 'Tunggu sekitar 1 menit sebelum mencoba kembali.',
    tone: 'sky',
    icon: Clock,
    primaryAction: 'reload',
  },
  502: {
    pageTitle: '502 - Koneksi Layanan Terganggu',
    codeLabel: 'Error 502',
    title: 'Server sementara tidak merespons',
    description:
      'Terjadi gangguan koneksi antara server aplikasi dan layanan penyimpanan data.',
    hint: 'Data Anda tetap aman. Coba muat ulang beberapa saat lagi.',
    tone: 'rose',
    icon: ServerCrash,
    primaryAction: 'reload',
  },
  503: {
    pageTitle: '503 - Layanan Sedang Diperbarui',
    codeLabel: 'Error 503',
    title: 'Layanan sedang dalam pemeliharaan',
    description:
      'MyNotes sedang menjalani pemeliharaan singkat agar berjalan lebih stabil.',
    hint: 'Silakan kembali dan muat ulang halaman dalam beberapa menit.',
    tone: 'sky',
    icon: Wrench,
    primaryAction: 'reload',
  },
};

const DEFAULT_SERVER_ERROR: ErrorPreset = {
  pageTitle: 'Terjadi Gangguan',
  codeLabel: 'Gangguan Server',
  title: 'Terjadi kendala saat memuat halaman',
  description:
    'Sistem tidak dapat menyelesaikan permintaan Anda saat ini. Catatan Anda tetap tersimpan aman.',
  hint: 'Coba muat ulang halaman atau kembali ke beranda.',
  tone: 'rose',
  icon: ServerCrash,
  primaryAction: 'reload',
};

interface ErrorPageProps {
  statusCode?: number;
}

function ErrorPage({ statusCode }: ErrorPageProps) {
  const code = statusCode ?? 500;
  const preset = ERROR_PRESETS[code] ?? {
    ...DEFAULT_SERVER_ERROR,
    pageTitle: `${code} - Terjadi Gangguan`,
    codeLabel: `Error ${code}`,
  };

  const actions =
    preset.primaryAction === 'login'
      ? [
          {
            label: 'Masuk Kembali',
            href: '/login',
            variant: 'primary' as const,
            icon: LogIn,
          },
          {
            label: 'Kembali ke Beranda',
            href: '/',
            variant: 'secondary' as const,
            icon: Home,
          },
        ]
      : preset.primaryAction === 'reload'
        ? [
            {
              label: 'Muat Ulang Halaman',
              onClick: () => window.location.reload(),
              variant: 'primary' as const,
              icon: RefreshCw,
            },
            {
              label: 'Kembali ke Beranda',
              href: '/',
              variant: 'secondary' as const,
              icon: Home,
            },
          ]
        : [
            {
              label: 'Kembali ke Beranda',
              href: '/',
              variant: 'primary' as const,
              icon: Home,
            },
            {
              label: 'Muat Ulang',
              onClick: () => window.location.reload(),
              variant: 'secondary' as const,
              icon: RefreshCw,
            },
          ];

  return (
    <ErrorStateCard
      pageTitle={preset.pageTitle}
      codeLabel={preset.codeLabel}
      title={preset.title}
      description={preset.description}
      hint={preset.hint}
      tone={preset.tone}
      icon={preset.icon}
      actions={actions}
    />
  );
}

ErrorPage.getInitialProps = ({ res, err }: NextPageContext): ErrorPageProps => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default ErrorPage;
