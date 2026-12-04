import React from 'react';
import { Home, RefreshCw, ServerCrash } from 'lucide-react';
import { ErrorStateCard } from '../components/features/ErrorStateCard';

export default function Custom500() {
  return (
    <ErrorStateCard
      pageTitle="500 - Gangguan Server"
      codeLabel="Error 500"
      title="Terjadi gangguan di server"
      description="Sistem sedang mengalami kendala saat memproses permintaan Anda. Data catatan Anda tetap aman."
      hint="Tunggu beberapa detik lalu muat ulang halaman ini."
      tone="rose"
      icon={ServerCrash}
      actions={[
        {
          label: 'Muat Ulang Halaman',
          onClick: () => window.location.reload(),
          variant: 'primary',
          icon: RefreshCw,
        },
        {
          label: 'Kembali ke Beranda',
          href: '/',
          variant: 'secondary',
          icon: Home,
        },
      ]}
    />
  );
}
