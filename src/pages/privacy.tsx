import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, BookText, ShieldCheck } from 'lucide-react';
import { TapeStrip } from '../components/features/LandingArtwork';

export default function PrivacyPage() {
  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] text-[#1A202C] font-sans antialiased flex flex-col"
    >
      <Head>
        <title>Kebijakan Privasi | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
        <meta
          name="description"
          content="Kebijakan privasi mengenai data akun, catatan, cookie sesi, dan lampiran di MyNotes."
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
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1A202C]/20 bg-[#D4F0DA] px-3 py-1 text-xs font-semibold text-[#1A202C] mb-3">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kebijakan Privasi</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C]">
              Bagaimana MyNotes Menjaga Data Anda
            </h1>
            <p className="mt-2 text-sm text-[#4A5568]">
              Diperbarui: 4 Desember 2026
            </p>
          </div>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">1. Data yang Kami Simpan</h2>
            <p>
              Saat Anda mendaftar dan menggunakan MyNotes, kami menyimpan alamat email, nama tampilan, serta konten yang Anda buat sendiri seperti catatan, folder, tag, tanggal pengingat, dan file media lampiran (gambar/video).
            </p>
          </section>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">2. Sesi &amp; Cookie</h2>
            <p>
              Sesi login Anda dikelola di server melalui cookie <code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] text-sm font-semibold">HttpOnly</code> (<code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] text-sm font-semibold">sb-access-token</code> dan <code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] text-sm font-semibold">sb-refresh-token</code>) dengan atribut <code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] text-sm font-semibold">SameSite=Lax</code> agar token tidak dapat dibaca oleh skrip sisi browser.
            </p>
          </section>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">3. Catatan Privat dan Tautan Publik</h2>
            <p>
              Secara bawaan, seluruh catatan bersifat privat dan hanya dapat diakses saat Anda masuk ke akun Anda. Jika Anda mengaktifkan mode publik pada suatu catatan, halaman baca di tautan publik (<code className="px-1.5 py-0.5 rounded bg-[#F3F5F9] text-sm font-semibold">/p/[slug]</code>) dapat dilihat oleh siapa saja yang memegang tautan tersebut hingga Anda menonaktifkannya kembali atau menghapus catatan.
            </p>
          </section>

          <section className="space-y-2.5 text-[15px] text-[#334155] leading-relaxed">
            <h2 className="text-lg font-bold text-[#1A202C]">4. Ekspor &amp; Penghapusan Data</h2>
            <p>
              Anda dapat mengunduh cadangan seluruh catatan aktif dalam format JSON kapan saja melalui halaman{' '}
              <Link href="/settings" className="font-semibold text-[#1A202C] underline underline-offset-4">
                Pengaturan
              </Link>
              . Catatan yang dihapus dipindahkan ke folder Sampah terlebih dahulu dan dapat dihapus permanen beserta file lampirannya kapan saja.
            </p>
          </section>

          <div className="pt-4 border-t border-[#1A202C]/10 flex flex-wrap items-center justify-between gap-4 text-sm text-[#4A5568]">
            <Link href="/terms" className="font-semibold text-[#1A202C] underline underline-offset-4">
              Baca Ketentuan Layanan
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
