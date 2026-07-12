import React from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { NoteWithDetails } from '../../hooks/useNotes';
import { TagBadge } from './TagBadge';
import { Image as ImageIcon, Video } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';

interface NoteCardProps {
  note: NoteWithDetails;
  onClick: () => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  const hasImages = note.attachments.some(a => a.file_type.startsWith('image/'));
  const hasVideos = note.attachments.some(a => a.file_type.startsWith('video/'));

  return (
    <Card 
      onClick={onClick}
      className="cursor-pointer hover:shadow-elevated hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col group"
    >
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-2xl font-light leading-tight line-clamp-2 text-ink group-hover:text-ink transition-colors">
          {note.title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-grow pb-4">
        <p className="text-body text-sm leading-relaxed line-clamp-3 mb-4">
          {note.content ? note.content.replace(/<[^>]+>/g, '') : <span className="italic text-muted-soft">Tidak ada isi catatan</span>}
        </p>

        {(hasImages || hasVideos) && (
          <div className="flex items-center gap-3 text-xs font-medium text-body mb-4">
            {hasImages && (
              <span className="flex items-center gap-1.5 bg-surface-strong px-2 py-1 rounded-pill">
                <ImageIcon className="w-3.5 h-3.5 text-ink" /> Gambar
              </span>
            )}
            {hasVideos && (
              <span className="flex items-center gap-1.5 bg-surface-strong px-2 py-1 rounded-pill">
                <Video className="w-3.5 h-3.5 text-ink" /> Video
              </span>
            )}
          </div>
        )}

        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {note.tags.map(tag => (
              <TagBadge key={tag.id} name={tag.name} />
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0 pb-4 text-xs text-muted-soft">
        {format(new Date(note.created_at), 'd MMM yyyy, HH:mm', { locale: id })}
      </CardFooter>
    </Card>
  );
};
