import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, BookText, FileText } from 'lucide-react';
import { TapeStrip } from '../components/features/LandingArtwork';

export default function TermsPage() {
  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] text-[#1A202C] font-sans antialiased flex flex-col"
    >
      <Head>
        <title>Ketentuan Layanan | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
        <meta
          name="description"
          content="Ketentuan penggunaan akun, batas unggah media, dan publikasi tautan di MyNotes."
        />
      </Head>

      <header className="border-b border-[#1A202C]/10 bg-[#FFFBF4]/95">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C]">MyNotes</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] hover:bg-[#F3F5F9] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Beranda</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10 sm:py-14 px-5 sm:px-8">
        <article className="relative max-w-3xl mx-auto rounded-2xl border-[1.5px] border-[#1A202C] bg-white p-6 sm:p-10 shadow-[0_6px_0_rgba(26,32,44,0.08)] space-y-6">
          <TapeStrip />

          <div className="pb-5 border-b border-[#1A202C]/15">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1A202C]/20 bg-[#FCE68B] px-3 py-1 text-xs font-semibold text-[#1A202C] mb-3">
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ketentuan Layanan</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C]">
              Aturan Penggunaan MyNotes
            </h1>
            <p className="mt-2 text-sm text-[#4A5568]">
              Diperbarui: 4 Desember 2026
            </p>
          </div>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">1. Akun Pengguna</h2>
            <p>
              Anda bertanggung jawab menjaga kerahasiaan email dan kata sandi akun Anda. Gunakan alamat email yang valid agar pemulihan kata sandi berfungsi bila diperlukan.
            </p>
          </section>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">2. Konten &amp; Lampiran Media</h2>
            <p>
              Seluruh catatan dan lampiran yang Anda tulis atau unggah tetap menjadi milik Anda. Dilarang mengunggah berkas berbahaya, konten melanggar hukum, atau menyalahgunakan tautan publik untuk menyebarkan skrip maupun materi ilegal.
            </p>
          </section>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">3. Batas Unggah &amp; Layanan</h2>
            <p>
              Lampiran media dibatasi maksimal 10MB per berkas dengan format gambar (JPEG, PNG, WebP) dan video (MP4, WebM) yang tervalidasi di server. Kami menerapkan pembatasan laju permintaan untuk menjaga ketersediaan layanan bagi semua pengguna.
            </p>
          </section>

          <div className="pt-4 border-t border-[#1A202C]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#4A5568]">
            <Link href="/privacy" className="font-semibold text-[#1A202C] underline underline-offset-4">
              Baca Kebijakan Privasi
            </Link>
            <Link href="/register" className="font-semibold text-[#1A202C] underline underline-offset-4">
              Buat Akun MyNotes
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
