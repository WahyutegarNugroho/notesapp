import React, { useRef, useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { Paperclip, Plus, X, Loader2, Tag as TagIcon } from 'lucide-react';
import { RichTextEditor } from './RichTextEditor';
import { Label } from '../ui/label';
import { toast } from 'sonner';

interface NoteEditorProps {
  initialTitle?: string;
  initialContent?: string;
  initialTags?: string[];
  onSave: (
    title: string,
    content: string,
    attachments: Array<{ url: string; type: string }>,
    tags: string[]
  ) => Promise<void>;
  onCancel: () => void;
  isSaving: boolean;
}

const INPUT_CLASS =
  'h-12 w-full min-w-0 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#64748B] bg-white dark:bg-[#232836] px-4 py-2.5 font-sans text-base text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] outline-none transition-colors focus-visible:border-[#1A202C] dark:focus-visible:border-[#B8C7FF] focus-visible:ring-2 focus-visible:ring-[#1A202C]/20 dark:focus-visible:ring-[#B8C7FF]/35';

export const NoteEditor: React.FC<NoteEditorProps> = ({
  initialTitle = '',
  initialContent = '',
  initialTags = [],
  onSave,
  onCancel,
  isSaving,
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [tags, setTags] = useState<string[]>(initialTags);
  const [tagInput, setTagInput] = useState('');

  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const { uploadFile } = useStorage();
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPendingFiles((prev) => [...prev, file]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const commitTag = () => {
    const cleaned = tagInput.replace(/,+$/, '').trim().toLowerCase();
    if (cleaned && !tags.includes(cleaned)) {
      setTags((prev) => [...prev, cleaned]);
    }
    setTagInput('');
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commitTag();
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsUploading(true);
    const uploadedAttachments: Array<{ url: string; type: string }> = [];

    try {
      const tempNoteId = 'temp-' + Date.now();
      for (const file of pendingFiles) {
        try {
          const result = await uploadFile(file, tempNoteId);
          uploadedAttachments.push(result);
        } catch (err: unknown) {
          const uploadMsg = err instanceof Error ? err.message : 'Unknown error';
          throw new Error(`Gagal mengunggah file ${file.name}: ${uploadMsg}`);
        }
      }

      await onSave(title.trim(), content, uploadedAttachments, tags);
    } catch {
      toast.error('Gagal menyimpan catatan');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="font-sans flex flex-col gap-5 pt-2">
      <div className="space-y-1.5">
        <Label
          htmlFor="title"
          className="font-sans text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
        >
          Judul catatan
        </Label>
        <input
          id="title"
          type="text"
          placeholder="Tulis judul catatan..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
          required
          className={`${INPUT_CLASS} font-semibold`}
        />
      </div>

      <div className="space-y-1.5">
        <Label
          htmlFor="content"
          className="font-sans text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
        >
          Isi catatan
        </Label>
        <RichTextEditor content={content} onChange={setContent} />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="tags"
          className="font-sans text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
        >
          Tag (tekan Enter atau Tambah)
        </Label>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pb-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1A202C] bg-[#FCE68B] pl-3 pr-1.5 py-1 text-xs font-semibold text-[#1A202C]"
              >
                <span>#{tag}</span>
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  aria-label={`Hapus tag ${tag}`}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-[#1A202C]/10 text-[#1A202C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <TagIcon
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5568] dark:text-[#CBD5E1] pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="tags"
              type="text"
              placeholder="Tambah tag baru..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              className={`${INPUT_CLASS} pl-10`}
            />
          </div>
          <button
            type="button"
            onClick={commitTag}
            disabled={!tagInput.trim()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 rounded-xl border-[1.5px] border-[#1A202C]/35 dark:border-[#94A3B8]/50 bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Tambah</span>
          </button>
        </div>
      </div>

      {pendingFiles.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]">
            File menunggu diunggah
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {pendingFiles.map((file, i) => (
              <div
                key={`${file.name}-${i}`}
                className="flex items-center justify-between gap-3 rounded-xl border-[1.5px] border-[#1A202C]/25 dark:border-[#94A3B8]/40 bg-[#F3F5F9] dark:bg-[#232836] px-3.5 py-2.5"
              >
                <span className="text-sm text-[#1A202C] dark:text-[#F1F5F9] truncate">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => removePendingFile(i)}
                  aria-label={`Hapus lampiran ${file.name}`}
                  className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] dark:bg-[#450A0A] text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3.5 mt-1 border-t border-[#1A202C]/15 dark:border-[#94A3B8]/25 pt-5">
        <div>
          <input
            ref={fileInputRef}
            type="file"
            id="file-upload"
            className="sr-only"
            accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
            onChange={handleFileChange}
            disabled={isUploading || isSaving}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading || isSaving}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-h-[48px] sm:min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C]/35 dark:border-[#94A3B8]/50 bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Paperclip className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isUploading ? 'Menyimpan lampiran...' : 'Tambah media lokal'}</span>
          </button>
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving || isUploading}
            className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C]/35 dark:border-[#94A3B8]/50 bg-white dark:bg-[#232836] text-sm sm:text-base font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={!title.trim() || isUploading || isSaving}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-sm sm:text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px disabled:border-[#CBD5E1] disabled:bg-[#E2E8F0] disabled:text-[#475569] disabled:shadow-none dark:disabled:border-[#3E485E] dark:disabled:bg-[#262E3F] dark:disabled:text-[#94A3B8] disabled:cursor-not-allowed transition-all whitespace-nowrap"
          >
            {(isSaving || isUploading) && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>{isSaving || isUploading ? 'Memproses...' : 'Simpan Catatan'}</span>
          </button>
        </div>
      </div>
    </form>
  );
};
