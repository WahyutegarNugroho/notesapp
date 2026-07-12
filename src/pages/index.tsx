import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { BookText, Shield, Zap, Tags, ArrowRight } from 'lucide-react';

export default function Welcome() {
  const { session, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && session) {
      router.push('/dashboard');
    }
  }, [session, isLoading, router]);

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-canvas font-sans">
      <Head>
        <title>Notes App - Rekam Ide Brilian Anda</title>
      </Head>

      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-hairline">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookText className="w-5 h-5 text-ink" />
            <span className="font-heading text-xl font-light tracking-tight text-ink">Notes App</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-body hover:text-ink transition-colors">
              Masuk
            </Link>
            <Link href="/register">
              <Button className="bg-primary hover:bg-primary-active text-on-primary px-6">
                Mulai Gratis
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6">
        <div className="gradient-orb gradient-orb-mint w-[600px] h-[300px] top-1/4 -left-20" />
        <div className="gradient-orb gradient-orb-lavender w-[500px] h-[500px] -top-20 right-0" />
        <div className="gradient-orb gradient-orb-peach w-[400px] h-[400px] bottom-0 left-1/3" />

        <Badge variant="outline" className="mb-8 px-4 py-1.5 border-hairline-strong bg-surface-strong text-ink text-sm font-medium">
          Tingkatkan produktivitas Anda hari ini
        </Badge>

        <h1 className="font-heading text-5xl lg:text-7xl font-light tracking-tight text-ink max-w-4xl mb-8 leading-tight">
          Menulis, Mengelola, dan Berbagi Catatan <span className="text-ink">Tanpa Hambatan</span>.
        </h1>

        <p className="text-body text-lg lg:text-xl max-w-2xl mb-10 leading-relaxed">
          Bikin catatan, atur dengan folder dan tag, lampirkan media, dan bagikan ke publik. Semua dalam satu tempat, aman, dan bisa diakses dari mana pun.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/register">
            <Button size="lg" className="h-12 px-8 text-base bg-primary hover:bg-primary-active text-on-primary shadow-elevated">
              Coba Sekarang Gratis <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-canvas-soft border-t border-hairline">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl font-light text-ink mb-4 tracking-tight">Fitur yang Anda Butuhkan</h2>
            <p className="text-body text-lg">Dirancang untuk alur kerja modern dengan performa tinggi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-6 h-6 text-ink" />}
              title="Cepat & Ringan"
              description="Pencarian instan, infinite scroll, dan auto-save. Fokus menulis tanpa gangguan loading."
            />
            <FeatureCard
              icon={<Shield className="w-6 h-6 text-ink" />}
              title="Privasi Terjaga"
              description="Data Anda diamankan dengan Supabase Auth dan validasi ketat. Hanya Anda yang punya akses ke catatan pribadi."
            />
            <FeatureCard
              icon={<Tags className="w-6 h-6 text-ink" />}
              title="Organisir dengan Tag & Media"
              description="Kelompokkan catatan dengan tag, lampirkan gambar atau video, dan cari semuanya dari satu tempat."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-canvas py-16 px-12 border-t border-hairline">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <BookText className="w-5 h-5 text-ink" />
              <span className="font-heading text-lg font-light text-ink">Notes App</span>
            </div>
            <p className="text-body text-sm max-w-xs leading-relaxed">
              Catatan cepat, aman, dan tersedia di mana saja.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink uppercase tracking-wider mb-3">Produk</h4>
            <ul className="space-y-2 text-sm text-body">
              <li>Fitur</li>
              <li>Harga</li>
              <li>API</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink uppercase tracking-wider mb-3">Perusahaan</h4>
            <ul className="space-y-2 text-sm text-body">
              <li>Tentang</li>
              <li>Blog</li>
              <li>Karir</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-ink uppercase tracking-wider mb-3">Dukungan</h4>
            <ul className="space-y-2 text-sm text-body">
              <li>Dokumentasi</li>
              <li>FAQ</li>
              <li>Kontak</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-hairline text-center text-sm text-body">
          &copy; 2026 whtsn. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-xl bg-surface-card border border-hairline hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300">
      <div className="w-10 h-10 rounded-full bg-surface-strong flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="font-heading text-2xl font-light text-ink mb-3 tracking-tight">{title}</h3>
      <p className="text-body leading-relaxed">{description}</p>
    </div>
  );
}
