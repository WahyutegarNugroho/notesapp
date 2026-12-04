import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { GetServerSideProps } from 'next';
import { prisma } from '../../lib/prisma';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { TagBadge } from '../../components/features/TagBadge';
import { MediaPreview } from '../../components/features/MediaPreview';
import { TapeStrip } from '../../components/features/LandingArtwork';
import type { NoteWithRelations } from '../../types/frontend';
import { sanitizeNoteHtml } from '../../lib/sanitizeHtml';
import { ArrowLeft, BookText, Globe, Paperclip, Tag } from 'lucide-react';

interface PublicNoteProps {
  note: NoteWithRelations | null;
  error?: string;
}

function getMetaDescription(html: string | null): string {
  if (!html) return 'Catatan publik yang dibagikan melalui MyNotes.';
  const plain = html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!plain) return 'Catatan publik yang dibagikan melalui MyNotes.';
  return plain.length > 160 ? `${plain.slice(0, 157)}...` : plain;
}

export default function PublicNote({ note, error }: PublicNoteProps) {
  if (error || !note) {
    const isServerError = error === 'Internal Server Error';
    return (
      <div
        lang="id"
        className="min-h-screen bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] flex flex-col items-center justify-center px-5 py-12 font-sans antialiased"
      >
        <Head>
          <title>
            {isServerError ? 'Terjadi Kesalahan' : 'Catatan Tidak Ditemukan'} | MyNotes
          </title>
          <meta httpEquiv="content-language" content="id" />
        </Head>

        <div className="relative w-full max-w-md rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-8 text-center shadow-[0_6px_0_rgba(26,32,44,0.08)]">
          <TapeStrip />
          <div className="w-12 h-12 rounded-xl border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center mx-auto mb-4">
            <BookText className="w-6 h-6 text-[#1A202C]" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-[#1A202C] mb-2">
            {isServerError ? 'Gagal memuat catatan' : 'Catatan tidak ditemukan'}
          </h1>
          <p className="text-[15px] text-[#334155] leading-relaxed mb-6">
            {isServerError
              ? 'Terjadi gangguan saat mengambil catatan publik. Silakan muat ulang beberapa saat lagi.'
              : 'Catatan ini tidak tersedia atau akses publiknya telah dinonaktifkan oleh pemiliknya.'}
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    );
  }

  const metaDescription = getMetaDescription(note.content);
  const previewImage = note.attachments?.find((a) => a.file_type.startsWith('image/'))?.file_url;

  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] font-sans antialiased flex flex-col"
    >
      <Head>
        <title>{note.title} | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
        <meta name="description" content={metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${note.title} | MyNotes`} />
        <meta property="og:description" content={metaDescription} />
        {previewImage && <meta property="og:image" content={previewImage} />}
        <meta name="twitter:card" content={previewImage ? 'summary_large_image' : 'summary'} />
        <meta name="twitter:title" content={`${note.title} | MyNotes`} />
        <meta name="twitter:description" content={metaDescription} />
        {previewImage && <meta name="twitter:image" content={previewImage} />}
      </Head>

      <a
        href="#public-note-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1A202C] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke isi catatan
      </a>

      {/* Clean Public Header */}
      <header className="border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20 bg-[#FFFBF4]/95 dark:bg-[#13161E]/95">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
          >
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-[10px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
              MyNotes
            </span>
          </Link>

          <Link
            href="/register"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C] bg-[#B8C7FF] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[#A2B5FC] active:translate-y-px transition-all whitespace-nowrap"
          >
            Buat Catatan Gratis
          </Link>
        </div>
      </header>

      <main id="public-note-main" className="flex-1 py-8 sm:py-12 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <article className="relative rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 sm:p-10 shadow-[0_6px_0_rgba(26,32,44,0.08)] dark:shadow-[0_6px_0_rgba(0,0,0,0.35)]">
            <TapeStrip />

            <header className="pb-6 mb-8 border-b border-[#1A202C]/15 dark:border-[#94A3B8]/25">
              <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#1A202C] dark:text-[#F1F5F9] mb-4 text-balance">
                {note.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#4A5568] dark:text-[#CBD5E1] tabular-nums">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A202C]/25 bg-[#D4F0DA] px-3 py-0.5 text-xs font-semibold text-[#1A202C]">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Catatan Publik</span>
                </span>
                <span>
                  Terakhir diubah:{' '}
                  {format(new Date(note.updated_at), 'd MMMM yyyy, HH:mm', { locale: idLocale })}
                </span>
              </div>
            </header>

            <div
              className="prose prose-zinc dark:prose-invert max-w-[68ch] text-[#1A202C] dark:text-[#F1F5F9] leading-[1.7] text-base sm:text-[17px] tiptap-content mb-10"
              dangerouslySetInnerHTML={{
                __html:
                  note.content ||
                  '<p class="italic text-[#4A5568] dark:text-[#CBD5E1]">Tidak ada isi catatan.</p>',
              }}
            />

            {/* Tags */}
            {note.note_tags && note.note_tags.length > 0 && (
              <section
                aria-label="Tag catatan"
                className="pt-6 border-t border-[#1A202C]/10 dark:border-[#94A3B8]/20 mb-8"
              >
                <h2 className="text-sm font-bold text-[#1A202C] dark:text-[#F1F5F9] flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4" aria-hidden="true" />
                  <span>Tag</span>
                </h2>
                <div className="flex flex-wrap gap-2">
                  {note.note_tags.map((nt) => (
                    <TagBadge key={nt.tag.id} name={nt.tag.name} />
                  ))}
                </div>
              </section>
            )}

            {/* Attachments */}
            {note.attachments && note.attachments.length > 0 && (
              <section
                aria-label="Lampiran catatan"
                className="pt-6 border-t border-[#1A202C]/10 dark:border-[#94A3B8]/20"
              >
                <h2 className="text-sm font-bold text-[#1A202C] dark:text-[#F1F5F9] flex items-center gap-2 mb-4 tabular-nums">
                  <Paperclip className="w-4 h-4" aria-hidden="true" />
                  <span>Lampiran ({note.attachments.length})</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {note.attachments.map((att, index) => (
                    <MediaPreview
                      key={att.id}
                      fileUrl={att.file_url}
                      fileType={att.file_type}
                      altText={`Lampiran ${index + 1} untuk ${note.title}`}
                    />
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Sticky-Note Footer Callout */}
          <aside className="rounded-2xl border-[1.5px] border-[#1A202C] bg-[#F3F5F9] dark:bg-[#1B1F2A] dark:border-[#94A3B8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-base font-bold text-[#1A202C] dark:text-[#F1F5F9]">
                Dibagikan melalui MyNotes
              </p>
              <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-0.5">
                Buat catatan Anda sendiri dalam folder yang rapi dan bagikan kapan saja.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[#F7DC6F] active:translate-y-px transition-all whitespace-nowrap shrink-0"
            >
              Mulai Menulis Gratis
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { slug } = context.params as { slug: string };

  try {
    const note = await prisma.note.findUnique({
      where: { public_slug: slug },
      include: {
        attachments: true,
        note_tags: {
          include: { tag: true },
        },
      },
    });

    if (!note || !note.is_public || note.deleted_at !== null) {
      context.res.statusCode = 404;
      return { props: { note: null, error: 'Not found' } };
    }

    const safeNote: NoteWithRelations = {
      id: note.id,
      user_id: '',
      folder_id: note.folder_id,
      title: note.title,
      content: note.content ? sanitizeNoteHtml(note.content) : null,
      is_public: note.is_public,
      public_slug: note.public_slug,
      reminder_at: note.reminder_at ? note.reminder_at.toISOString() : null,
      created_at: note.created_at.toISOString(),
      updated_at: note.updated_at.toISOString(),
      attachments: note.attachments.map((a) => ({
        id: a.id,
        note_id: a.note_id,
        file_url: a.file_url,
        file_type: a.file_type,
        created_at: a.created_at.toISOString(),
      })),
      note_tags: note.note_tags.map((nt) => ({
        note_id: nt.note_id,
        tag_id: nt.tag_id,
        tag: {
          id: nt.tag.id,
          user_id: '',
          name: nt.tag.name,
        },
      })),
    };

    return {
      props: {
        note: safeNote,
      },
    };
  } catch {
    context.res.statusCode = 500;
    return { props: { note: null, error: 'Internal Server Error' } };
  }
};
