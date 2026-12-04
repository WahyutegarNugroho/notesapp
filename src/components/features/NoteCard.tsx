import React from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { NoteWithDetails } from '../../hooks/useNotes';
import { TagBadge } from './TagBadge';
import { Bell, Image as ImageIcon, Video } from 'lucide-react';

interface NoteCardProps {
  note: NoteWithDetails;
  onClick: () => void;
}

function getExcerpt(html: string | null): string {
  if (!html) return '';
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  const hasImages = note.attachments.some((a) => a.file_type.startsWith('image/'));
  const hasVideos = note.attachments.some((a) => a.file_type.startsWith('video/'));
  const excerpt = getExcerpt(note.content);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full h-full text-left flex flex-col rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-5 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)] hover:-translate-y-0.5 hover:shadow-[0_7px_0_rgba(26,32,44,0.12)] active:translate-y-0 transition-all motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBF4] dark:focus-visible:ring-offset-[#13161E]"
    >
      <h3 className="text-lg font-bold leading-snug tracking-[-0.01em] text-[#1A202C] dark:text-[#F1F5F9] line-clamp-2 mb-2.5">
        {note.title}
      </h3>

      <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] leading-relaxed line-clamp-3 mb-4 flex-1">
        {excerpt || <span className="italic">Belum ada isi catatan</span>}
      </p>

      {(hasImages || hasVideos || note.reminder_at) && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1A202C] mb-3">
          {note.reminder_at && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A202C]/25 bg-[#D4F0DA] px-2.5 py-1 tabular-nums">
              <Bell className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {format(new Date(note.reminder_at), 'd MMM, HH:mm', { locale: id })}
              </span>
            </span>
          )}
          {hasImages && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A202C]/25 bg-[#B0DEF7] px-2.5 py-1">
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Gambar</span>
            </span>
          )}
          {hasVideos && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A202C]/25 bg-[#FCE68B] px-2.5 py-1">
              <Video className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Video</span>
            </span>
          )}
        </div>
      )}

      {note.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {note.tags.map((tag) => (
            <TagBadge key={tag.id} name={tag.name} />
          ))}
        </div>
      )}

      <div className="w-full pt-3 mt-auto border-t border-[#1A202C]/10 dark:border-[#94A3B8]/25 text-sm text-[#4A5568] dark:text-[#CBD5E1] tabular-nums">
        {format(new Date(note.created_at), 'd MMM yyyy, HH:mm', { locale: id })}
      </div>
    </button>
  );
};
