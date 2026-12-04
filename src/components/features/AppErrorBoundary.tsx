import React from 'react';
import { Home, RefreshCw, ServerCrash } from 'lucide-react';
import { ErrorStateCard } from './ErrorStateCard';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level client-side ErrorBoundary that prevents unexpected React runtime
 * exceptions from leaving users on a blank page.
 */
export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  constructor(props: AppErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Unhandled UI error caught by AppErrorBoundary:', error, info);
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorStateCard
          pageTitle="Terjadi Kendala Tampilan"
          codeLabel="Kesalahan Aplikasi"
          title="Halaman mengalami kendala tak terduga"
          description="Terjadi kesalahan di browser saat menampilkan halaman ini. Catatan Anda tetap tersimpan aman di server."
          hint="Coba muat ulang halaman atau kembali ke beranda."
          tone="rose"
          icon={ServerCrash}
          actions={[
            {
              label: 'Coba Lagi',
              onClick: this.handleReset,
              variant: 'primary',
              icon: RefreshCw,
            },
            {
              label: 'Muat Ulang Halaman',
              onClick: () => window.location.reload(),
              variant: 'secondary',
            },
            {
              label: 'Ke Beranda',
              href: '/',
              variant: 'secondary',
              icon: Home,
            },
          ]}
        />
      );
    }

    return this.props.children;
  }
}
