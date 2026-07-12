import React from 'react';
import Head from 'next/head';
import type { GetServerSideProps } from 'next';
import { prisma } from '../../lib/prisma';
import { BookText } from 'lucide-react';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { TagBadge } from '../../components/features/TagBadge';
import { MediaPreview } from '../../components/features/MediaPreview';
import Link from 'next/link';
import type { NoteWithRelations } from '../../types/frontend';

interface PublicNoteProps {
  note: NoteWithRelations | null;
  error?: string;
}

export default function PublicNote({ note, error }: PublicNoteProps) {
  if (error || !note) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4">
        <div className="text-center">
          <h1 className="font-heading text-6xl font-light text-ink mb-4">404</h1>
          <p className="text-body mb-6">
            Catatan tidak ditemukan atau tidak lagi dibagikan ke publik.
          </p>
          <Link href="/">
            <span className="text-ink hover:underline">Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas py-12 px-4 sm:px-6 lg:px-8">
      <Head>
        <title>{note.title} | Notes App (Publik)</title>
      </Head>

      <div className="max-w-4xl mx-auto">
        {/* Simple Header */}
        <div className="flex items-center justify-center mb-10">
          <BookText className="w-5 h-5 text-ink mr-3" />
          <span className="font-heading text-xl font-light text-ink">Notes App</span>
        </div>

        <div className="bg-surface-card rounded-xl border border-hairline overflow-hidden">
          <div className="p-8 sm:p-12">
            <h1 className="font-heading text-4xl font-light text-ink mb-4 tracking-tight leading-tight">
              {note.title}
            </h1>
            <div className="text-sm font-medium text-body mb-10 pb-6 border-b border-hairline">
              Terakhir diubah: {format(new Date(note.updated_at), 'd MMMM yyyy, HH:mm', { locale: idLocale })}
            </div>

            <div
              className="prose prose-zinc dark:prose-invert max-w-none mb-12 text-body leading-relaxed text-lg tiptap-content"
              dangerouslySetInnerHTML={{ __html: note.content || '<span class="italic text-muted-soft">Tidak ada isi catatan.</span>' }}
            />

            {/* Tags */}
            {note.note_tags && note.note_tags.length > 0 && (
              <div className="mb-12">
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">Tag</h3>
                <div className="flex flex-wrap gap-2">
                  {note.note_tags.map((nt) => (
                    <TagBadge key={nt.tag.id} name={nt.tag.name} />
                  ))}
                </div>
              </div>
            )}

            {/* Attachments */}
            {note.attachments && note.attachments.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4">
                  Lampiran ({note.attachments.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {note.attachments.map((att) => (
                    <div key={att.id} className="relative rounded-xl overflow-hidden border border-hairline">
                      <MediaPreview fileUrl={att.file_url} fileType={att.file_type} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Banner */}
          <div className="bg-surface-strong p-6 text-center border-t border-hairline">
            <p className="text-sm text-body">
              Catatan ini dibagikan secara publik menggunakan <span className="font-semibold text-ink">Notes App</span>.
            </p>
            <Link href="/">
              <span className="inline-block mt-2 text-ink hover:underline font-medium text-sm">
                Buat catatan Anda sendiri gratis &rarr;
              </span>
            </Link>
          </div>
        </div>
      </div>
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
          include: { tag: true }
        }
      }
    });

    if (!note || !note.is_public) {
      return { props: { error: 'Not found' } };
    }

    const safeNote: NoteWithRelations = {
      id: note.id,
      user_id: note.user_id,
      folder_id: note.folder_id,
      title: note.title,
      content: note.content,
      is_public: note.is_public,
      public_slug: note.public_slug,
      reminder_at: note.reminder_at ? note.reminder_at.toISOString() : null,
      created_at: note.created_at.toISOString(),
      updated_at: note.updated_at.toISOString(),
      attachments: note.attachments.map(a => ({
        id: a.id,
        note_id: a.note_id,
        file_url: a.file_url,
        file_type: a.file_type,
        created_at: a.created_at.toISOString(),
      })),
      note_tags: note.note_tags.map(nt => ({
        note_id: nt.note_id,
        tag_id: nt.tag_id,
        tag: {
          id: nt.tag.id,
          user_id: nt.tag.user_id,
          name: nt.tag.name,
        },
      })),
    };

    return {
      props: {
        note: safeNote
      }
    };
  } catch {
    return { props: { error: 'Internal Server Error' } };
  }
};
