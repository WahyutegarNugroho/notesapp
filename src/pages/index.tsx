import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import {
  HeroStickyCollage,
  NotebookIllustration,
  TapeStrip,
} from '../components/features/LandingArtwork';
import {
  BookText,
  Check,
  Download,
  FolderTree,
  Link2,
  Menu,
  Paperclip,
  PenLine,
  PlayCircle,
  Share2,
  Tag,
  X,
} from 'lucide-react';

const FEATURE_CARDS = [
  {
    id: 'editor',
    title: 'Editor teks lengkap',
    description:
      'Atur heading, kutipan, dan daftar centang langsung di editor, lalu ketik [ untuk menautkan ke catatan lain.',
    bg: 'bg-[#B8C7FF]',
    tilt: 'lg:-rotate-2',
    icon: PenLine,
  },
  {
    id: 'organize',
    title: 'Folder dan tag',
    description:
      'Susun catatan dalam folder bertingkat dan tandai topik penting agar mudah dicari kembali saat dibutuhkan.',
    bg: 'bg-[#FCE68B]',
    tilt: 'lg:rotate-1',
    icon: FolderTree,
  },
  {
    id: 'share',
    title: 'Tautan publik',
    description:
      'Semua catatan bersifat privat secara bawaan. Nyalakan mode publik kapan saja untuk membagikan halaman baca.',
    bg: 'bg-[#B0DEF7]',
    tilt: 'lg:rotate-2',
    icon: Share2,
    tabletSpan: 'sm:col-span-2 lg:col-span-1',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Tulis catatan tanpa jeda',
    description:
      'Buka editor dan mulai mengetik. Setiap perubahan tersimpan otomatis setiap dua detik.',
    bg: 'bg-white',
    icon: PenLine,
  },
  {
    step: '02',
    title: 'Kelompokkan dalam folder',
    description:
      'Pindahkan catatan ke folder proyek, tambahkan tag, atau pasang pengingat tanggal agar jadwal tetap terjaga.',
    bg: 'bg-[#FCE68B]',
    icon: Tag,
  },
  {
    step: '03',
    title: 'Bagikan atau ekspor file',
    description:
      'Salin tautan baca untuk rekan Anda atau unduh salinan catatan ke format Markdown (.md) dan PDF.',
    bg: 'bg-[#B0DEF7]',
    icon: Share2,
  },
];

const MINI_BOARD_CARDS = [
  {
    title: 'Ide rilis',
    excerpt: 'Halaman baca publik dengan tombol salin tautan satu klik.',
    bg: 'bg-[#FCE68B]',
  },
  {
    title: 'Lampiran media',
    excerpt: 'Sisipkan gambar maupun video langsung di tengah isi catatan.',
    bg: 'bg-[#B0DEF7]',
  },
  {
    title: 'Rekap mingguan',
    excerpt: 'Catatan yang dihapus masuk ke folder Sampah agar tetap bisa dipulihkan.',
    bg: 'bg-white',
  },
  {
    title: 'Tindakan lanjut',
    excerpt: 'Pasang pengingat ulasan proyek dan ekspor ringkasan ke PDF.',
    bg: 'bg-[#D4F0DA]',
  },
];

export default function Welcome() {
  const { session, isLoading } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && session) {
      router.push('/dashboard');
    }
  }, [session, isLoading, router]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div
      lang="id"
      style={
        {
          '--ink': '#1A202C',
          '--background': '#FFFBF4',
          '--ring': '#1A202C',
        } as React.CSSProperties
      }
      className="min-h-screen bg-[#FFFBF4] text-[#1A202C] font-sans antialiased overflow-x-clip selection:bg-[#FCE68B] selection:text-[#1A202C]"
    >
      <Head>
        <title>MyNotes: Ruang Catatan Rapi dengan Tautan Publik</title>
        <meta
          name="description"
          content="Tulis catatan lengkap dengan gambar, daftar centang, folder bertingkat, pengingat, ekspor Markdown/PDF, dan tautan publik tanpa login."
        />
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1A202C] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 h-[72px] bg-[#FFFBF4]/95 border-b border-[#1A202C]/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF4]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C]">MyNotes</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1">
            <a
              href="#fitur"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl text-[15px] font-medium text-[#4A5568] hover:text-[#1A202C] hover:bg-[#1A202C]/5 transition-colors"
            >
              Fitur
            </a>
            <a
              href="#cara-kerja"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl text-[15px] font-medium text-[#4A5568] hover:text-[#1A202C] hover:bg-[#1A202C]/5 transition-colors"
            >
              Cara kerja
            </a>
            <a
              href="#contoh"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl text-[15px] font-medium text-[#4A5568] hover:text-[#1A202C] hover:bg-[#1A202C]/5 transition-colors"
            >
              Contoh
            </a>
            <a
              href="#alur-kerja"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl text-[15px] font-medium text-[#4A5568] hover:text-[#1A202C] hover:bg-[#1A202C]/5 transition-colors"
            >
              Alur kerja
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C]/25 bg-white text-base font-semibold text-[#1A202C] hover:border-[#1A202C] hover:bg-[#F3F5F9] transition-colors whitespace-nowrap"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
            >
              Daftar Gratis
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="md:hidden inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] hover:bg-[#F3F5F9] transition-colors"
          >
            {mobileMenuOpen ? (
              <>
                <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                Tutup
              </>
            ) : (
              <>
                <Menu className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                Menu
              </>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Navigasi seluler"
            className="md:hidden border-b border-[#1A202C]/15 bg-[#FFFBF4] px-5 pb-6 pt-3 shadow-md"
          >
            <div className="flex flex-col gap-1 mb-4">
              <a
                href="#fitur"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#1A202C] hover:bg-[#1A202C]/5"
              >
                Fitur
              </a>
              <a
                href="#cara-kerja"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#1A202C] hover:bg-[#1A202C]/5"
              >
                Cara kerja
              </a>
              <a
                href="#contoh"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#1A202C] hover:bg-[#1A202C]/5"
              >
                Contoh
              </a>
              <a
                href="#alur-kerja"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#1A202C] hover:bg-[#1A202C]/5"
              >
                Alur kerja
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-base font-semibold text-[#1A202C]"
              >
                Masuk
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C]"
              >
                Daftar Gratis
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Band 1: Hero */}
        <section className="bg-[#FFFBF4] pt-[128px] md:pt-[168px] pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.05] text-[#1A202C] mb-8 text-balance">
                  Tulis catatan rapi dan bagikan lewat satu tautan.
                </h1>
                <p className="text-lg sm:text-[19px] text-[#4A5568] leading-[1.6] max-w-[54ch] mb-8">
                  Susun catatan dan daftar tugas dalam folder bertingkat. Saat siap dibaca orang lain, aktifkan tautan publik tanpa mewajibkan mereka membuat akun.
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center min-h-[48px] px-7 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
                  >
                    Mulai Menulis Gratis
                  </Link>
                  <a
                    href="#cara-kerja"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#F7DC6F] active:translate-y-px transition-all whitespace-nowrap"
                  >
                    <PlayCircle className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    Lihat cara kerja
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <HeroStickyCollage />
              </div>
            </div>
          </div>
        </section>

        {/* Band 2: Features (Taped Sticky Notes) */}
        <section
          id="fitur"
          className="bg-[#F3F5F9] py-20 md:py-24 scroll-mt-20 border-t border-[#1A202C]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-[60ch] mx-auto mb-14">
              <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A202C] mb-8 text-balance">
                Semua alat mencatat dalam satu tempat.
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-[1.6]">
                Tulis catatan dengan nyaman, susun berdasarkan topik, lalu tentukan sendiri mana yang tetap privat atau dibagikan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {FEATURE_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <article
                    key={card.id}
                    className={`relative rounded-2xl border-[1.5px] border-[#1A202C] ${card.bg} ${card.tilt} ${card.tabletSpan ?? ''} p-7 shadow-[0_6px_0_rgba(26,32,44,0.08)]`}
                  >
                    <TapeStrip />
                    <div className="w-11 h-11 rounded-[10px] border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#1A202C]" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold tracking-[-0.015em] text-[#1A202C] mb-2.5">
                      {card.title}
                    </h3>
                    <p className="text-[15px] text-[#334155] leading-[1.55]">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Band 3: Asymmetric Feature Deep-Dive + Illustration */}
        <section
          id="cara-kerja"
          className="bg-[#FFFBF4] py-20 md:py-24 scroll-mt-20 border-t border-[#1A202C]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A202C] mb-8 text-balance">
                  Tulis saja dulu, rapikan nanti.
                </h2>
                <p className="text-base sm:text-lg text-[#4A5568] leading-[1.6] max-w-[52ch] mb-8">
                  Ide bagus tidak harus langsung rapi. Tulis dulu poin pentingnya, lalu susun ulang atau tambahkan lampiran kapan saja.
                </p>

                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full border-[1.5px] border-[#1A202C] bg-[#B0DEF7] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Link2 className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#1A202C] mb-1">
                        Hubungkan antar-catatan
                      </h3>
                      <p className="text-[15px] text-[#4A5568] leading-relaxed">
                        Ketik <code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] border border-[#1A202C]/15 text-[#1A202C] text-sm font-semibold">[</code> saat menulis untuk menyambungkan satu catatan dengan catatan lain yang masih berkaitan.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full border-[1.5px] border-[#1A202C] bg-[#FCE68B] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Paperclip className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#1A202C] mb-1">
                        Tambahkan foto dan video
                      </h3>
                      <p className="text-[15px] text-[#4A5568] leading-relaxed">
                        Masukkan foto atau video langsung di tengah tulisan. Ukuran foto disesuaikan otomatis agar catatan tetap ringan dibuka.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center shrink-0 mt-0.5"
                    >
                      <Download className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#1A202C] mb-1">
                        Unduh dokumen &amp; pulihkan catatan
                      </h3>
                      <p className="text-[15px] text-[#4A5568] leading-relaxed">
                        Simpan catatan menjadi file PDF atau Markdown kapan saja, lalu ambil kembali dari folder Sampah jika ada yang terhapus.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6">
                <NotebookIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* Band 4: Real Note Format Previews (No Skeleton Bars) */}
        <section
          id="contoh"
          className="bg-[#F3F5F9] py-20 md:py-24 scroll-mt-20 border-t border-[#1A202C]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-[60ch] mx-auto mb-14">
              <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A202C] mb-8 text-balance">
                Satu tempat untuk beragam bentuk catatan.
              </h2>
              <p className="text-base sm:text-lg text-[#4A5568] leading-[1.6]">
                Mulai dari ringkasan bacaan hingga daftar tugas harian, atur semuanya dengan daftar centang, folder, dan tautan publik.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {/* Preview 1: White */}
              <article className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-white p-7 shadow-[0_6px_0_rgba(26,32,44,0.08)] flex flex-col">
                <TapeStrip />
                <div className="rounded-xl border border-[#1A202C]/15 bg-[#F3F5F9] p-4 mb-5 space-y-2 text-sm text-[#1A202C]">
                  <div className="font-semibold">Ringkasan Materi Belajar</div>
                  <p className="text-[#4A5568]">
                    Catat poin utama dari bacaan dengan bahasa sendiri supaya lebih cepat dipahami dan mudah ditemukan lagi.
                  </p>
                </div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-[#1A202C]">Catatan bacaan</h3>
                  <span className="rounded-full border border-[#1A202C]/20 bg-[#F3F5F9] px-3 py-0.5 text-xs font-semibold text-[#1A202C]">
                    Folder: Belajar
                  </span>
                </div>
                <p className="text-[15px] text-[#4A5568] leading-relaxed">
                  Rapikan tulisan panjang dengan judul bagian, daftar bernomor, dan sorotan kutipan dalam satu halaman.
                </p>
              </article>

              {/* Preview 2: Yellow */}
              <article className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-7 shadow-[0_6px_0_rgba(26,32,44,0.08)] flex flex-col">
                <TapeStrip />
                <div className="rounded-xl border border-[#1A202C]/15 bg-[#FFFBF4] p-4 mb-5 space-y-2.5 text-sm text-[#1A202C]">
                  <div className="font-semibold">Daftar Tugas Minggu Ini</div>
                  <div className="flex items-center gap-2 text-[#334155]">
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-[4px] border border-[#1A202C] bg-[#1A202C] text-white inline-flex items-center justify-center shrink-0"
                    >
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span className="line-through">Rapikan folder catatan</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1A202C]">
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-[4px] border border-[#1A202C] bg-white shrink-0"
                    />
                    <span>Siapkan bahan diskusi Jumat</span>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-[#1A202C]">Daftar tugas</h3>
                  <span className="rounded-full border border-[#1A202C]/20 bg-[#FFFBF4] px-3 py-0.5 text-xs font-semibold text-[#1A202C]">
                    Pengingat Aktif
                  </span>
                </div>
                <p className="text-[15px] text-[#334155] leading-relaxed">
                  Centang pekerjaan yang sudah selesai dan pasang pengingat tanggal agar jadwal penting tidak terlewat.
                </p>
              </article>

              {/* Preview 3: Sky Blue */}
              <article className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#B0DEF7] p-7 shadow-[0_6px_0_rgba(26,32,44,0.08)] sm:col-span-2 lg:col-span-1 flex flex-col">
                <TapeStrip />
                <div className="rounded-xl border border-[#1A202C]/15 bg-[#FFFBF4] p-4 mb-5 space-y-2 text-sm text-[#1A202C]">
                  <div className="font-semibold">Kumpulan Foto &amp; Referensi</div>
                  <p className="text-[#334155]">Lampiran: 2 foto tersimpan</p>
                  <p className="text-[#334155]">Tautan publik: /p/referensi</p>
                </div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-[#1A202C]">Berbagi catatan</h3>
                  <span className="rounded-full border border-[#1A202C]/20 bg-[#FFFBF4] px-3 py-0.5 text-xs font-semibold text-[#1A202C]">
                    Tautan Publik
                  </span>
                </div>
                <p className="text-[15px] text-[#334155] leading-relaxed">
                  Simpan foto di dalam catatan, lalu bagikan halaman bacanya ke teman atau rekan kerja lewat satu tautan.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Band 5: Workflow Steps + 2x2 Mini Board */}
        <section
          id="alur-kerja"
          className="bg-[#FFFBF4] py-20 md:py-24 scroll-mt-20 border-t border-[#1A202C]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left: 3 stacked taped steps */}
              <div className="lg:col-span-6 space-y-5">
                {WORKFLOW_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.step}
                      className={`relative rounded-2xl border-[1.5px] border-[#1A202C] ${item.bg} p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)]`}
                    >
                      <TapeStrip />
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span className="inline-flex items-center justify-center rounded-full border border-[#1A202C]/25 bg-[#B8C7FF] px-3 py-0.5 text-xs font-bold text-[#1A202C] tabular-nums">
                          {item.step}
                        </span>
                        <Icon className="w-4 h-4 text-[#1A202C]" strokeWidth={1.85} aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-[#1A202C] mb-1.5">{item.title}</h3>
                      <p className="text-[15px] text-[#334155] leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>

              {/* Right: Editorial Pitch + 2x2 Mini Board */}
              <div className="lg:col-span-6">
                <h2 className="text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A202C] mb-8 text-balance">
                  Ubah draf rapat menjadi daftar tindak lanjut.
                </h2>
                <p className="text-base sm:text-lg text-[#4A5568] leading-[1.6] max-w-[52ch] mb-8">
                  Catat poin penting saat diskusi berlangsung, lalu susun hasilnya agar tim mudah memantau langkah berikutnya.
                </p>

                <div className="rounded-2xl border-[1.5px] border-[#1A202C]/15 bg-white p-5 sm:p-6 shadow-[0_6px_0_rgba(26,32,44,0.05)]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {MINI_BOARD_CARDS.map((mini) => (
                      <div
                        key={mini.title}
                        className={`rounded-xl border-[1.5px] border-[#1A202C] ${mini.bg} p-4 shadow-[0_3px_0_rgba(26,32,44,0.08)]`}
                      >
                        <h3 className="text-base font-bold text-[#1A202C] mb-1.5">
                          {mini.title}
                        </h3>
                        <p className="text-sm text-[#334155] leading-snug">
                          {mini.excerpt}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 6: Bottom CTA Banner */}
        <section className="bg-[#FFFBF4] pb-20 md:pb-24">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-3xl border-[1.5px] border-[#1A202C] bg-[#B3C3FC] px-6 py-14 sm:px-12 sm:py-16 text-center shadow-[0_6px_0_rgba(26,32,44,0.08)]">
              {/* Subtle paper-sketch geometric corner marks */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="pointer-events-none absolute top-4 left-6 w-16 h-16 text-[#1A202C]/12 hidden sm:block"
                fill="none"
              >
                <path
                  d="M40 12C48 12 52 22 44 28C54 24 66 30 66 40C66 50 54 56 44 52C52 58 48 68 40 68C32 68 28 58 36 52C26 56 14 50 14 40C14 30 26 24 36 28C28 22 32 12 40 12Z"
                  stroke="currentColor"
                  strokeWidth="3"
                />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 80 80"
                className="pointer-events-none absolute -bottom-2 right-6 w-20 h-20 text-[#1A202C]/12 hidden sm:block"
                fill="none"
              >
                <path
                  d="M40 10L48 29L68 31L53 44L57 64L40 54L23 64L27 44L12 31L32 29Z"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="relative z-10 max-w-2xl mx-auto">
                <h2 className="text-[2rem] sm:text-[2.75rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#1A202C] mb-6 text-balance">
                  Mulai menulis catatan pertama Anda.
                </h2>
                <p className="text-base sm:text-lg text-[#1E293B] leading-[1.6] max-w-[46ch] mx-auto mb-8">
                  Buat akun gratis dan langsung susun catatan Anda di browser.
                </p>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#FFFBF4] active:translate-y-px transition-all whitespace-nowrap"
                >
                  Buat Akun Gratis
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#F3F5F9] border-t border-[#1A202C]/10 pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#1A202C]/10">
            <div className="md:col-span-5">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 min-h-[44px] mb-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]"
              >
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-[8px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6"
                >
                  <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
                </span>
                <span className="text-lg font-bold tracking-tight text-[#1A202C]">MyNotes</span>
              </Link>
              <p className="text-sm text-[#4A5568] leading-relaxed max-w-[38ch]">
                Aplikasi catatan web dengan editor terstruktur, folder bertingkat, tag, pengingat, dan tautan publik.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="text-sm font-bold text-[#1A202C] mb-2">Navigasi</h4>
                <ul className="space-y-0.5">
                  <li>
                    <a
                      href="#fitur"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Fitur
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cara-kerja"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Cara kerja
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contoh"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Contoh
                    </a>
                  </li>
                  <li>
                    <a
                      href="#alur-kerja"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Alur kerja
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#1A202C] mb-2">Akun</h4>
                <ul className="space-y-0.5">
                  <li>
                    <Link
                      href="/login"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Masuk
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/register"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Daftar Gratis
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/forgot-password"
                      className="inline-flex items-center min-h-[44px] text-sm text-[#4A5568] hover:text-[#1A202C]"
                    >
                      Lupa kata sandi
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-bold text-[#1A202C] mb-3">Kemampuan</h4>
                <ul className="space-y-2 text-sm text-[#4A5568]">
                  <li>Editor teks lengkap</li>
                  <li>Folder &amp; tag</li>
                  <li>Tautan publik</li>
                  <li>Ekspor MD &amp; PDF</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#4A5568]">
            <span>&copy; 2026 MyNotes. Seluruh hak cipta dilindungi.</span>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/privacy" className="inline-flex items-center min-h-[44px] hover:text-[#1A202C] underline underline-offset-4">
                Kebijakan Privasi
              </Link>
              <Link href="/terms" className="inline-flex items-center min-h-[44px] hover:text-[#1A202C] underline underline-offset-4">
                Ketentuan Layanan
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
