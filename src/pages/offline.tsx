import React from 'react';
import { Home, RefreshCw, WifiOff } from 'lucide-react';
import { ErrorStateCard } from '../components/features/ErrorStateCard';

export default function OfflinePage() {
  return (
    <ErrorStateCard
      pageTitle="Tidak Ada Koneksi Internet"
      codeLabel="Offline"
      title="Koneksi internet Anda terputus"
      description="Perangkat Anda sedang tidak terhubung ke jaringan sehingga halaman terbaru belum bisa dimuat."
      hint="Periksa Wi-Fi atau data seluler Anda, lalu coba muat ulang."
      tone="sky"
      icon={WifiOff}
      actions={[
        {
          label: 'Coba Muat Ulang',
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
