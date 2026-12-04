import React from 'react';
import { FileQuestion, Home, LayoutDashboard } from 'lucide-react';
import { ErrorStateCard } from '../components/features/ErrorStateCard';

export default function Custom404() {
  return (
    <ErrorStateCard
      pageTitle="404 - Halaman Tidak Ditemukan"
      codeLabel="Error 404"
      title="Halaman tidak ditemukan"
      description="Halaman yang Anda buka mungkin sudah dipindahkan, dihapus, atau alamat tautannya keliru."
      hint="Periksa kembali URL di bilah alamat, atau kembali ke halaman utama."
      tone="yellow"
      icon={FileQuestion}
      actions={[
        {
          label: 'Kembali ke Beranda',
          href: '/',
          variant: 'primary',
          icon: Home,
        },
        {
          label: 'Buka Dashboard',
          href: '/dashboard',
          variant: 'secondary',
          icon: LayoutDashboard,
        },
      ]}
    />
  );
}
