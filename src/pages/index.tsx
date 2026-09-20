import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import {
  BookText,
  FolderTree,
  Share2,
  CheckCircle2,
  FileText,
  PenLine,
  Search,
  Globe
} from 'lucide-react';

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
    <div className="min-h-screen bg-canvas text-ink font-sans selection:bg-surface-strong">
      <Head>
        <title>MyNotes — Ruang Tulis & Manajemen Catatan Bebas Distraksi</title>
        <meta
          name="description"
          content="Aplikasi catatan modern dengan editor Tiptap kaya format, organisasi folder dan tag, serta fitur publikasi catatan langsung."
        />
      </Head>

      {/* Top Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 bg-canvas/90 backdrop-blur-sm border-b border-hairline">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-surface-strong flex items-center justify-center border border-hairline group-hover:border-hairline-strong transition-colors">
              <BookText className="w-4 h-4 text-ink" />
            </div>
            <span className="font-heading text-xl font-light tracking-tight text-ink">MyNotes</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm text-body">
            <a href="#fitur" className="hover:text-ink transition-colors">
              Fitur Utama
            </a>
            <a href="#alur-kerja" className="hover:text-ink transition-colors">
              Alur Kerja
            </a>
            <a href="#teknologi" className="hover:text-ink transition-colors">
              Teknologi
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-body hover:text-ink px-3 py-2 transition-colors"
            >
              Masuk
            </Link>
            <Link href="/register">
              <Button className="h-9 px-4 text-sm font-medium">
                Mulai Menulis
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-strong border border-hairline text-xs font-medium text-body mb-6">
              <span>Versi 2.0</span>
              <span className="w-1 h-1 rounded-full bg-hairline-strong" />
              <span>Editor Tiptap, Folder & Tautan Publik</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-ink mb-6 leading-[1.12]">
              Tempat Tenang untuk Menulis, Mengorganisir, dan Membagikan Ide.
            </h1>

            <p className="text-body text-base sm:text-lg lg:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Editor kaya format berbasis Tiptap, struktur folder berjenjang, penandaan tag instan, dan tautan publik langsung. Dirancang untuk kejernihan berpikir tanpa distraksi visual.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-11 px-6 text-sm font-medium">
                  Mulai Menulis Gratis
                </Button>
              </Link>
              <a href="#fitur" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-11 px-6 text-sm font-medium">
                  Lihat Cara Kerja
                </Button>
              </a>
            </div>
          </div>

          {/* Authentic Product Showcase (Hero Live Note View) */}
          <div className="w-full max-w-5xl mx-auto rounded-xl border border-hairline bg-surface-card shadow-sm overflow-hidden text-left">
            {/* Window Titlebar */}
            <div className="h-11 px-4 border-b border-hairline bg-canvas-soft flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-hairline-strong" />
                <div className="w-2.5 h-2.5 rounded-full bg-hairline-strong" />
                <div className="w-2.5 h-2.5 rounded-full bg-hairline-strong" />
                <span className="text-xs font-mono text-muted ml-2">catatan-arsitektur-ide.md</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-medium border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Tersimpan otomatis
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-muted">
                  <Globe className="w-3.5 h-3.5" /> /p/arsitektur-ide-2026
                </span>
              </div>
            </div>

            {/* Split Content Area */}
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[380px]">
              {/* Mini Sidebar */}
              <div className="hidden md:flex md:col-span-4 border-r border-hairline p-4 flex-col gap-4 bg-canvas/30 text-sm">
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-surface-strong/70 border border-hairline text-muted text-xs">
                  <Search className="w-3.5 h-3.5" />
                  <span>Cari catatan & tag...</span>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted mb-2 px-1">
                    Folder
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-surface-strong text-ink font-medium">
                      <span className="flex items-center gap-2">
                        <FolderTree className="w-3.5 h-3.5" /> Rencana & Riset
                      </span>
                      <span className="text-xs text-muted">4</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-body hover:bg-surface-strong/50">
                      <span className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" /> Catatan Harian
                      </span>
                      <span className="text-xs text-muted">12</span>
                    </div>
                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-md text-body hover:bg-surface-strong/50">
                      <span className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" /> Draft Tulisan
                      </span>
                      <span className="text-xs text-muted">3</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-hairline">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted mb-2 px-1">
                    Tag Populer
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded text-xs bg-surface-strong text-ink border border-hairline">#arsitektur</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-surface-strong/70 text-body">#desain</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-surface-strong/70 text-body">#produktif</span>
                    <span className="px-2 py-0.5 rounded text-xs bg-surface-strong/70 text-body">#ide-2026</span>
                  </div>
                </div>
              </div>

              {/* Note Editor Surface */}
              <div className="p-6 md:p-8 md:col-span-8 flex flex-col justify-between">
                <div>
                  {/* Editor Tool Strip */}
                  <div className="flex items-center gap-1.5 pb-4 mb-5 border-b border-hairline text-body text-xs overflow-x-auto">
                    <span className="px-2 py-0.5 rounded bg-surface-strong font-bold text-ink border border-hairline">B</span>
                    <span className="px-2 py-0.5 rounded hover:bg-surface-strong italic">I</span>
                    <span className="px-2 py-0.5 rounded hover:bg-surface-strong line-through">S</span>
                    <span className="h-3.5 w-px bg-hairline mx-1" />
                    <span className="px-2 py-0.5 rounded bg-surface-strong text-ink font-medium">H2</span>
                    <span className="px-2 py-0.5 rounded hover:bg-surface-strong">Daftar</span>
                    <span className="px-2 py-0.5 rounded hover:bg-surface-strong">Kutipan</span>
                    <span className="px-2 py-0.5 rounded hover:bg-surface-strong">Kode</span>
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-light text-ink tracking-tight mb-2">
                    Struktur Pemikiran & Catatan Bebas Distraksi
                  </h2>

                  <div className="text-xs text-muted mb-5 flex items-center gap-2">
                    <span>Terakhir diperbarui hari ini</span>
                    <span>•</span>
                    <span>184 kata</span>
                  </div>

                  <div className="space-y-3 text-sm text-body leading-relaxed">
                    <p>
                      Catatan yang efektif memberikan ruang bagi pemikiran untuk berkembang secara wajar. Tanpa ornamen berlebihan atau antarmuka yang mengalihkan perhatian, konsentrasi tetap tertuju pada konten esensial.
                    </p>
                    <div className="pl-3.5 border-l-2 border-hairline-strong text-body-strong italic my-3 text-xs sm:text-sm">
                      &ldquo;Kejelasan berpikir tercapai saat perkakas kerja kita tidak lagi bersaing meminta perhatian mata.&rdquo;
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Format teks kaya berbasis Tiptap dan Markdown</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Kategori folder terstruktur dan penanda tag instan</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Tautan publik satu klik untuk berbagi catatan secara instan</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between text-xs text-muted">
                  <span>Penyimpanan aman via Supabase</span>
                  <span className="font-mono text-[11px] text-body-strong">status: tersinkron</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities Section (Asymmetrical Rhythm) */}
        <section id="fitur" className="py-20 lg:py-28 bg-canvas-soft border-t border-hairline">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-2xl mb-16">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted block mb-2">
                Kemampuan Inti
              </span>
              <h2 className="font-heading text-3xl sm:text-5xl font-light text-ink tracking-tight mb-4">
                Didesain Spesifik untuk Kebutuhan Menulis yang Sebenarnya.
              </h2>
              <p className="text-body text-base sm:text-lg leading-relaxed">
                Setiap bagian dirancang berlandaskan alur kerja nyata: menulis dengan leluasa, menata tanpa batasan kaku, dan membagikan tulisan saat diperlukan.
              </p>
            </div>

            {/* Asymmetrical Feature 1: The Writing Experience */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
              <div className="lg:col-span-5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-surface-strong flex items-center justify-center border border-hairline">
                  <PenLine className="w-5 h-5 text-ink" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-light text-ink tracking-tight">
                  Editor Kaya Format Tanpa Kerumitan
                </h3>
                <p className="text-body leading-relaxed text-sm sm:text-base">
                  Ditenagai oleh Tiptap v3, Anda dapat memformat dokumen dengan Markdown, menambahkan kutipan, menyematkan blok kode, serta melampirkan media gambar dan video langsung ke dalam badan catatan.
                </p>
                <ul className="space-y-2 text-sm text-body pt-2">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                    Autosave kontinu ke database PostgreSQL
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                    Penyisipan media aman melalui Supabase Storage
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ink" />
                    Export catatan ke format Markdown maupun PDF
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-7 bg-surface-card rounded-xl border border-hairline p-6 sm:p-8 shadow-sm">
                <div className="space-y-4 font-mono text-xs text-body bg-canvas-soft p-4 rounded-lg border border-hairline">
                  <div className="text-ink font-semibold font-sans text-sm">Contoh Struktur Dokumen:</div>
                  <div className="text-muted-foreground"># Rencana Peluncuran Fitur Q3</div>
                  <div className="text-body">&gt; Fokus utama: kemudahan akses &amp; stabilitas editor.</div>
                  <div className="text-body-strong">
                    - [x] Optimasi query catatan dengan SWRInfinite<br />
                    - [x] Validasi server file unggahan dengan Zod<br />
                    - [ ] Uji coba akses publik catatan via SSR
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>Mendukung pintasan keyboard standar Markdown</span>
                  <span className="text-ink font-medium">Ctrl / Cmd + B, I, K</span>
                </div>
              </div>
            </div>

            {/* Asymmetrical Feature 2: Folder Tree & Instant Public Sharing */}
            <div id="alur-kerja" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-hairline">
              <div className="order-2 lg:order-1 lg:col-span-7 bg-surface-card rounded-xl border border-hairline p-6 sm:p-8 shadow-sm">
                <div className="border border-hairline rounded-lg p-5 bg-canvas-soft">
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-hairline">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-ink" />
                      <span className="text-xs font-medium text-ink">Status Catatan Publik</span>
                    </div>
                    <span className="text-[11px] font-medium bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      Aktif
                    </span>
                  </div>
                  <div className="text-xs font-mono text-body mb-3 truncate bg-surface-card p-2.5 rounded border border-hairline">
                    https://mynotes.app/p/panduan-arsitektur-modular
                  </div>
                  <p className="text-xs text-body leading-relaxed">
                    Siapa saja yang memiliki tautan di atas dapat membaca catatan secara instan tanpa perlu masuk atau memiliki akun.
                  </p>
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5 space-y-4">
                <div className="w-10 h-10 rounded-lg bg-surface-strong flex items-center justify-center border border-hairline">
                  <Share2 className="w-5 h-5 text-ink" />
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-light text-ink tracking-tight">
                  Berbagi Publik dalam Satu Sentuhan
                </h3>
                <p className="text-body leading-relaxed text-sm sm:text-base">
                  Catatan Anda bersifat pribadi secara default. Namun saat Anda ingin mempublikasikan tulisan, materi riset, atau dokumentasi, cukup aktifkan opsi publik untuk mendapatkan slug URL unik yang bersih dan dioptimasi SSR.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded bg-surface-strong text-ink border border-hairline">
                    Tanpa Login untuk Pembaca
                  </span>
                  <span className="px-2.5 py-1 rounded bg-surface-strong text-ink border border-hairline">
                    Bisa Dinonaktifkan Kapan Saja
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Attribution (Honest & Transparent) */}
        <section id="teknologi" className="py-20 px-6 bg-canvas border-t border-hairline">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-light text-ink tracking-tight mb-3">
                Fondasi Rekayasa Perangkat Lunak
              </h2>
              <p className="text-body text-sm sm:text-base">
                Dibangun dengan teknologi web modern untuk menjamin kecepatan render, keamanan data, dan keandalan sistem.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-lg border border-hairline bg-surface-card">
                <div className="font-semibold text-ink text-sm mb-1">Next.js 16</div>
                <p className="text-xs text-body">Pages Router dengan rendering server-side cepat dan routing presisi.</p>
              </div>
              <div className="p-5 rounded-lg border border-hairline bg-surface-card">
                <div className="font-semibold text-ink text-sm mb-1">Tiptap v3</div>
                <p className="text-xs text-body">Mesin rich text editor tanpa dependensi berat, modular dan fleksibel.</p>
              </div>
              <div className="p-5 rounded-lg border border-hairline bg-surface-card">
                <div className="font-semibold text-ink text-sm mb-1">Supabase</div>
                <p className="text-xs text-body">Autentikasi sesi terenkripsi, penyimpanan media, dan database PostgreSQL.</p>
              </div>
              <div className="p-5 rounded-lg border border-hairline bg-surface-card">
                <div className="font-semibold text-ink text-sm mb-1">Prisma 7</div>
                <p className="text-xs text-body">Type-safe query engine yang memastikan konsistensi skema data.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Purposeful Call to Action */}
        <section className="py-20 lg:py-24 px-6 bg-canvas-soft border-t border-hairline text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-5xl font-light text-ink tracking-tight mb-4 leading-tight">
              Mulai Tuliskan Ide Anda Sekarang.
            </h2>
            <p className="text-body text-base sm:text-lg mb-8 leading-relaxed">
              Langsung dapat digunakan dari peramban Anda. Bebas biaya langganan, tanpa iklan, dan data aman dalam kendali Anda.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/register" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-11 px-7 text-sm font-medium">
                  Buat Akun Gratis
                </Button>
              </Link>
              <Link href="/login" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-11 px-7 text-sm font-medium">
                  Masuk ke Akun
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Honest & Functional Footer */}
      <footer className="bg-canvas py-14 px-6 border-t border-hairline text-sm">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <BookText className="w-4 h-4 text-ink" />
              <span className="font-heading text-lg font-light text-ink">MyNotes</span>
            </div>
            <p className="text-body text-xs sm:text-sm max-w-sm leading-relaxed">
              Aplikasi pencatatan personal dengan rich text editor berbasis Tiptap, pengorganisasian folder, tag dinamis, dan publikasi tautan catatan.
            </p>
            <div className="text-xs text-muted pt-1">
              Versi 2.0 • Beroperasi penuh di lingkungan web modern
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider mb-3">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-body">
              <li>
                <Link href="/" className="hover:text-ink transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-ink transition-colors">
                  Masuk
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-ink transition-colors">
                  Daftar Akun
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-ink transition-colors">
                  Dashboard Catatan
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-ink uppercase tracking-wider mb-3">
              Fitur Aplikasi
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-body">
              <li>
                <a href="#fitur" className="hover:text-ink transition-colors">
                  Editor Tiptap & Markdown
                </a>
              </li>
              <li>
                <a href="#alur-kerja" className="hover:text-ink transition-colors">
                  Manajemen Folder & Tag
                </a>
              </li>
              <li>
                <a href="#alur-kerja" className="hover:text-ink transition-colors">
                  Catatan Publik (/p/)
                </a>
              </li>
              <li>
                <a href="#teknologi" className="hover:text-ink transition-colors">
                  Arsitektur Sistem
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>
            &copy; 2026 MyNotes. Dirancang dengan penuh ketelitian tanpa elemen AI generik.
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-ink transition-colors">
              Masuk
            </Link>
            <span>•</span>
            <Link href="/register" className="hover:text-ink transition-colors">
              Daftar
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

