import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Noise } from '../components/ui/Noise';
import { StarBorder } from '../components/ui/StarBorder';
import {
  BookText,
  FolderTree,
  Share2,
  CheckCircle2,
  FileText,
  PenLine,
  Globe,
  ArrowRight,
  Bold,
  Italic,
  Strikethrough,
  Heading2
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
        <title>MyNotes: Editor Markdown Sederhana</title>
        <meta name="description" content="Tulis catatan, simpan dalam folder, dan bagikan tautannya ke siapa saja tanpa mewajibkan mereka untuk login." />
      </Head>

      <Noise opacity={0.03} />

      {/* Navigation */}
      <header className="fixed top-0 inset-x-0 z-50 bg-canvas/80 backdrop-blur-md border-b border-hairline transition-all">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm">
            <BookText className="w-5 h-5 text-ink" strokeWidth={1.5} />
            <span className="font-heading text-lg font-medium tracking-tight text-ink">MyNotes</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-body hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm">
              Masuk
            </Link>
            <Link href="/register" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-md">
              <Button size="sm" className="h-8 px-4 text-xs font-medium">
                Buat Akun
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          
          {/* HERO */}
          <section className="text-center max-w-3xl mx-auto mb-24">
            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-ink mb-6 leading-[1.1] balanced">
              Tulis, atur, dan bagikan catatan dengan mudah.
            </h1>
            <p className="text-body text-lg sm:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
              Editor Markdown lengkap dengan sistem folder. Tulis catatan Anda dan bagikan tautannya ke siapa saja tanpa mewajibkan mereka untuk login.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register" className="w-full sm:w-auto block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 rounded-lg">
                <StarBorder className="w-full sm:w-auto h-12" color="#10b981">
                  <div className="h-full px-8 text-sm font-medium flex items-center justify-center text-ink">
                    Mulai Menulis
                  </div>
                </StarBorder>
              </Link>
              <a href="#fitur" className="w-full sm:w-auto group flex items-center justify-center gap-2 h-12 px-8 text-sm font-medium text-ink bg-surface-strong hover:bg-hairline rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2">
                Lihat Fitur <ArrowRight className="w-4 h-4 text-muted group-hover:text-ink transition-colors" strokeWidth={1.5} />
              </a>
            </div>
          </section>

          {/* BENTO GRID UI */}
          <section id="fitur" className="mb-32">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl sm:text-4xl font-light text-ink tracking-tight mb-4">
                Fokus pada tulisan.
              </h2>
              <p className="text-body text-base max-w-xl mx-auto">
                Buka editor, ketik catatan Anda, dan salin tautannya jika perlu dibaca oleh orang lain.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Feature 1: Markdown Editor (Span 2 cols) */}
              <div className="md:col-span-2 rounded-3xl border border-hairline bg-surface-card pt-8 sm:pt-10 flex flex-col overflow-hidden relative group">
                <div className="mb-8 px-8 sm:px-10 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-surface-strong flex items-center justify-center border border-hairline mb-6">
                    <PenLine className="w-5 h-5 text-ink" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-2xl font-light text-ink mb-3">Editor Markdown</h3>
                  <p className="text-body text-sm sm:text-base max-w-sm leading-relaxed">
                    Gunakan pintasan keyboard untuk memformat teks tanpa mengangkat tangan dari keyboard, atau gunakan toolbar yang tersedia. Dukungan gambar dan tabel sudah bawaan.
                  </p>
                </div>
                
                {/* Visual */}
                <div className="mt-auto ml-8 sm:ml-10 w-full bg-canvas border-l border-t border-hairline rounded-tl-2xl p-6 shadow-sm transform translate-y-4 group-hover:translate-y-2 sm:translate-x-4 sm:group-hover:translate-x-2 transition-transform duration-500">
                  <div className="flex gap-2 mb-5 pb-3 border-b border-hairline text-muted">
                    <div className="bg-surface-strong p-1.5 rounded text-ink"><Bold className="w-3.5 h-3.5" /></div>
                    <div className="hover:bg-surface-strong p-1.5 rounded cursor-pointer"><Italic className="w-3.5 h-3.5" /></div>
                    <div className="hover:bg-surface-strong p-1.5 rounded cursor-pointer"><Strikethrough className="w-3.5 h-3.5" /></div>
                    <div className="hover:bg-surface-strong p-1.5 rounded cursor-pointer"><Heading2 className="w-3.5 h-3.5" /></div>
                  </div>
                  <div className="space-y-3 font-mono text-xs sm:text-sm">
                    <div className="text-ink font-semibold"># Rencana Rilis</div>
                    <div className="text-body">&gt; Fokus pada performa dan aksesibilitas.</div>
                    <div className="text-body-strong flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Sempurnakan kontras</div>
                    <div className="text-body-strong flex items-center gap-2"><div className="w-4 h-4 border border-muted rounded-sm" /> Uji coba dengan screen reader</div>
                  </div>
                </div>
              </div>

              {/* Feature 2: Folder Tree (Span 1 col) */}
              <div className="md:col-span-1 rounded-3xl border border-hairline bg-surface-card p-8 sm:p-10 flex flex-col relative group overflow-hidden">
                <div className="mb-12 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-surface-strong flex items-center justify-center border border-hairline mb-6">
                    <FolderTree className="w-5 h-5 text-ink" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-2xl font-light text-ink mb-3">Organisasi Rapi</h3>
                  <p className="text-body text-sm sm:text-base leading-relaxed">
                    Kelompokkan catatan berdasarkan proyek atau topik agar mudah ditemukan.
                  </p>
                </div>

                <div className="mt-auto bg-canvas border border-hairline rounded-xl p-5 shadow-sm relative z-10">
                  <div className="space-y-2 text-sm text-body-strong">
                    <div className="flex items-center gap-3 px-3 py-2 rounded-md bg-surface-strong"><FolderTree className="w-4 h-4" strokeWidth={1.5} /> Pekerjaan</div>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-strong/50"><FileText className="w-4 h-4 text-muted" strokeWidth={1.5} /> Rapat Q3</div>
                    <div className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-surface-strong/50"><FileText className="w-4 h-4 text-muted" strokeWidth={1.5} /> Ide Fitur Baru</div>
                  </div>
                </div>
              </div>

              {/* Feature 3: Public Links (Span 3 cols) */}
              <div className="md:col-span-3 rounded-3xl border border-hairline bg-surface-card p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group">
                <div className="md:w-1/2 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-surface-strong flex items-center justify-center border border-hairline mb-6">
                    <Globe className="w-5 h-5 text-ink" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-light text-ink mb-4">Tautan Publik</h3>
                  <p className="text-body text-sm sm:text-base leading-relaxed max-w-md">
                    Setiap catatan bersifat privat secara bawaan. Jika Anda perlu membagikannya, aktifkan mode publik dan salin tautannya. Pembaca tidak perlu membuat akun.
                  </p>
                </div>
                
                <div className="md:w-1/2 w-full relative z-10">
                  <div className="bg-canvas border border-hairline rounded-xl p-6 sm:p-8 shadow-sm w-full max-w-sm mx-auto md:ml-auto md:mr-0 transform group-hover:-translate-y-1 transition-transform duration-500">
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-hairline">
                      <div className="flex items-center gap-2 text-sm font-medium text-ink">
                        <Share2 className="w-4 h-4" strokeWidth={1.5} /> Akses Publik
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-700 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border border-emerald-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        AKTIF
                      </div>
                    </div>
                    <div className="bg-surface-card border border-hairline rounded-lg p-4 mb-6 text-xs sm:text-sm font-mono text-body truncate shadow-sm">
                      https://mynotes.app/p/rencana-rilis
                    </div>
                    <Button variant="outline" className="w-full h-10 text-xs sm:text-sm font-medium">Salin Tautan</Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tech Stack */}
          <section className="text-center mb-32 border-t border-hairline pt-24">
            <h2 className="font-heading text-2xl sm:text-3xl font-light text-ink tracking-tight mb-4">
              Teknologi
            </h2>
            <p className="text-body text-sm sm:text-base mb-12">
              Tumpukan teknologi yang menyusun aplikasi ini.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <div className="px-6 py-3 rounded-full border border-hairline bg-surface-card text-sm font-medium text-ink shadow-sm">Next.js 16</div>
              <div className="px-6 py-3 rounded-full border border-hairline bg-surface-card text-sm font-medium text-ink shadow-sm">Tiptap v3</div>
              <div className="px-6 py-3 rounded-full border border-hairline bg-surface-card text-sm font-medium text-ink shadow-sm">Supabase</div>
              <div className="px-6 py-3 rounded-full border border-hairline bg-surface-card text-sm font-medium text-ink shadow-sm">Prisma 7</div>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="text-center py-24 bg-surface-card border border-hairline rounded-[2rem] relative overflow-hidden shadow-sm">
            <div className="absolute inset-0 z-0 opacity-[0.02] dark:opacity-[0.04] bg-[linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="relative z-10">
              <h2 className="font-heading text-3xl sm:text-5xl font-light text-ink tracking-tight mb-6">
                Siap mencatat?
              </h2>
              <p className="text-body text-base sm:text-lg mb-10 max-w-md mx-auto">
                Tidak perlu instalasi. Buat akun dan langsung gunakan.
              </p>
              <Link href="/register" className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 rounded-lg">
                <StarBorder className="h-12" color="#10b981">
                  <div className="h-full px-10 text-sm font-medium flex items-center justify-center text-ink">
                    Daftar Gratis
                  </div>
                </StarBorder>
              </Link>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-hairline bg-canvas py-10 text-center text-xs text-muted">
        <div className="flex justify-center gap-8 mb-6">
          <Link href="/login" className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm">Masuk</Link>
          <Link href="/register" className="hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm">Daftar</Link>
        </div>
        <div>&copy; 2026 MyNotes. Seluruh hak cipta dilindungi.</div>
      </footer>
    </div>
  );
}
