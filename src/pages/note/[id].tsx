import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { RichTextEditor } from '../../components/features/RichTextEditor';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import { ArrowLeft, Save, Loader2, Share2, Globe, Lock, Folder, Bell, Trash2, ImageIcon, Paperclip, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useNote } from '../../hooks/useNote';
import { useFolders } from '../../hooks/useFolders';
import { useStorage } from '../../hooks/useStorage';
import { nanoid } from 'nanoid';
import { apiFetch } from '../../utils/apiFetch';
import type { NoteWithRelations, FolderWithChildren } from '../../types/frontend';

export default function NoteDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { session, isLoading: authLoading } = useAuth();

  const { note, isLoading: isFetching, updateNote, deleteNote: deleteNoteApi } = useNote(id as string);
  const { folders } = useFolders();
  const { uploadFile } = useStorage();

  useEffect(() => {
    if (!authLoading && !session) {
      router.push('/');
    }
  }, [session, authLoading, router]);

  if (authLoading || isFetching) {
    return (
      <DashboardLayout>
        <div className="flex flex-col h-full p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto w-full space-y-6 animate-pulse">
          <div className="h-10 bg-surface-strong rounded w-3/4" />
          <div className="h-4 bg-surface-strong rounded w-1/4" />
          <div className="flex gap-4">
            <div className="h-8 bg-surface-strong rounded w-32" />
            <div className="h-8 bg-surface-strong rounded w-32" />
          </div>
          <div className="space-y-3 mt-4">
            <div className="h-3 bg-surface-strong rounded w-full" />
            <div className="h-3 bg-surface-strong rounded w-full" />
            <div className="h-3 bg-surface-strong rounded w-5/6" />
            <div className="h-3 bg-surface-strong rounded w-4/5" />
            <div className="h-3 bg-surface-strong rounded w-3/4" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <NoteEditorContent
        key={note?.id || 'new'}
        note={note}
        folders={folders}
        updateNote={updateNote}
        deleteNote={deleteNoteApi}
        uploadFile={uploadFile}
      />
    </DashboardLayout>
  );
}

interface NoteEditorContentProps {
  note: NoteWithRelations | null | undefined;
  folders: FolderWithChildren[];
  updateNote: (updates: Partial<NoteWithRelations>) => Promise<NoteWithRelations | undefined>;
  deleteNote: () => Promise<void>;
  uploadFile: (file: File, noteId: string) => Promise<{ url: string; type: string } | undefined>;
}

function NoteEditorContent({ note, folders, updateNote, deleteNote: deleteNoteApi, uploadFile }: NoteEditorContentProps) {
  const router = useRouter();
  const { id } = router.query;

  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [isPublic, setIsPublic] = useState(note?.is_public || false);
  const [publicSlug, setPublicSlug] = useState(note?.public_slug || '');
  const [folderId, setFolderId] = useState<string | null>(note?.folder_id || null);
  const [reminderAt, setReminderAt] = useState<Date | null>(note?.reminder_at ? new Date(note.reminder_at) : null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [attachments, setAttachments] = useState<Array<{ id: string; file_url: string; file_type: string }>>(note?.attachments || []);
  const [isUploadAttachment, setIsUploadAttachment] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const titleRef = useRef(title);
  const contentRef = useRef(content);
  const isPublicRef = useRef(isPublic);
  const publicSlugRef = useRef(publicSlug);
  const folderIdRef = useRef(folderId);
  const reminderAtRef = useRef(reminderAt);
  const isSavingRef = useRef(false);

  useEffect(() => {
    titleRef.current = title;
    contentRef.current = content;
    isPublicRef.current = isPublic;
    publicSlugRef.current = publicSlug;
    folderIdRef.current = folderId;
    reminderAtRef.current = reminderAt;
  }, [title, content, isPublic, publicSlug, folderId, reminderAt]);

  const saveNote = useCallback(async () => {
    if (isSavingRef.current) return;
    if (!titleRef.current.trim()) {
      toast.error('Judul tidak boleh kosong');
      return;
    }

    isSavingRef.current = true;
    setIsSaving(true);
    try {
      const updated = await updateNote({
        title: titleRef.current,
        content: contentRef.current,
        is_public: isPublicRef.current,
        public_slug: publicSlugRef.current,
        folder_id: folderIdRef.current,
        reminder_at: reminderAtRef.current ? reminderAtRef.current.toISOString() : null
      });
      return updated;
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  }, [updateNote]);

  const handleDeleteNote = async () => {
    setIsDeleting(true);
    try {
      await deleteNoteApi();
      router.push('/dashboard');
    } catch {
      toast.error('Gagal menghapus catatan');
    } finally {
      setIsDeleting(false);
      setIsDeleteConfirmOpen(false);
    }
  };

  useEffect(() => {
    if (!note) return;

    const timeoutId = setTimeout(() => {
      if (isSavingRef.current) return;

      const hasChanges =
        title !== note.title ||
        content !== (note.content || '') ||
        isPublic !== (note.is_public || false) ||
        publicSlug !== (note.public_slug || '') ||
        folderId !== (note.folder_id || null) ||
        (reminderAt ? reminderAt.toISOString() : null) !== (note.reminder_at ? new Date(note.reminder_at).toISOString() : null);

      if (hasChanges) {
        saveNote();
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [title, content, isPublic, publicSlug, folderId, reminderAt, note, saveNote]);

  const togglePublicStatus = async () => {
    if (isSavingRef.current) return;
    const newStatus = !isPublic;
    const newSlug = newStatus && !publicSlug ? nanoid(10) : publicSlug;

    isSavingRef.current = true;
    setIsSaving(true);

    try {
      await updateNote({
        is_public: newStatus,
        public_slug: newSlug
      });
      setIsPublic(newStatus);
      setPublicSlug(newSlug);
      toast.success(newStatus ? 'Catatan dipublikasikan' : 'Catatan diprivat');
    } catch {
      toast.error('Gagal mengubah status publik');
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  };

  const handleUploadAttachment = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !id) return;

    setIsUploadAttachment(true);
    try {
      const result = await uploadFile(file, id as string);
      if (result) {
        const newAtt = await apiFetch('/api/notes/attachments', {
          method: 'POST',
          body: JSON.stringify({ note_id: id, file_url: result.url, file_type: result.type })
        });
        setAttachments(prev => [...prev, newAtt]);
        toast.success('Lampiran berhasil ditambahkan');
      }
    } catch {
      toast.error('Gagal mengunggah lampiran');
    } finally {
      setIsUploadAttachment(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemoveAttachment = async (attachmentId: string) => {
    try {
      await apiFetch(`/api/notes/attachments/${attachmentId}`, { method: 'DELETE' });
      setAttachments(prev => prev.filter(a => a.id !== attachmentId));
      toast.success('Lampiran berhasil dihapus');
    } catch {
      toast.error('Gagal menghapus lampiran');
    }
  };

  return (
    <>
      <Head>
        <title>{title || 'Catatan Baru'} - NotesApp</title>
      </Head>

      <div className="flex flex-col h-full bg-canvas">
        <header className="sticky top-0 z-10 bg-canvas/80 backdrop-blur-md border-b border-hairline px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => router.push('/dashboard')} className="text-body">
              <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
            </Button>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  const TurndownService = (await import('turndown')).default;
                  const turndownService = new TurndownService({ headingStyle: 'atx' });
                  const markdown = turndownService.turndown(content || '');
                  const blob = new Blob([markdown], { type: 'text/markdown' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `${title}.md`;
                  a.click();
                  URL.revokeObjectURL(url);
                  toast.success('Berhasil diekspor ke Markdown!');
                }}
              >
                <span className="hidden sm:inline">Export MD</span>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  const html2pdf = (await import('html2pdf.js')).default;
                  const element = document.querySelector('.tiptap-content');
                  if (!element) return;

                  const opt = {
                    margin:       1,
                    filename:     `${title}.pdf`,
                    image:        { type: 'jpeg' as const, quality: 0.98 },
                    html2canvas:  { scale: 2 },
                    jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' as const }
                  };

                  html2pdf().set(opt).from(element as HTMLElement).save();
                  toast.success('Mengekspor ke PDF...');
                }}
              >
                <span className="hidden sm:inline">Export PDF</span>
              </Button>
              <Button
                size="sm"
                variant={isPublic ? "default" : "outline"}
                onClick={togglePublicStatus}
              >
                {isPublic ? <Globe className="w-4 h-4 mr-2" /> : <Lock className="w-4 h-4 mr-2" />}
                <span className="hidden sm:inline">{isPublic ? 'Publik' : 'Privat'}</span>
              </Button>
              <Button
                size="sm"
                onClick={saveNote}
                disabled={isSaving}
              >
                {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                <span className="hidden sm:inline">{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => setIsDeleteConfirmOpen(true)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Hapus</span>
              </Button>
            </div>
          </div>

          {isPublic && (
            <div className="mt-3 p-3 bg-surface-strong border border-hairline rounded-md flex items-center justify-between text-sm">
              <span className="text-ink">Catatan ini dapat diakses oleh publik.</span>
              <div className="flex items-center gap-2">
                <a
                  href={`/p/${publicSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:underline font-medium"
                >
                  Lihat Halaman
                </a>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 text-ink hover:bg-surface-strong"
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/p/${publicSlug}`);
                    toast.success('Tautan disalin ke clipboard');
                  }}
                >
                  <Share2 className="w-3 h-3 mr-1" /> Salin Tautan
                </Button>
              </div>
            </div>
          )}
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 mb-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul Catatan..."
                className="w-full font-heading text-4xl sm:text-5xl font-light bg-transparent border-none outline-none text-ink placeholder-muted-soft"
              />
            </div>
            <div className="flex items-center gap-2 text-xs text-body -mt-3 mb-2">
              <span className={`inline-block w-1.5 h-1.5 rounded-full ${isSaving ? 'bg-muted animate-pulse' : 'bg-semantic-success'}`} />
              {isSaving ? 'Menyimpan...' : 'Tersimpan'}
              {note?.updated_at && (
                <>
                  <span className="text-muted-soft">&bull;</span>
                  <span>
                    Terakhir diubah: {new Intl.DateTimeFormat('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    }).format(new Date(note.updated_at))}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm mb-6 pb-6 border-b border-hairline">
              <div className="flex items-center gap-2 bg-surface-card border border-hairline-strong rounded-md px-3 py-1.5 focus-within:ring-2 focus-within:ring-ink">
                <Folder className="w-4 h-4 text-muted-soft" />
                <select
                  className="bg-transparent border-none outline-none text-body cursor-pointer text-sm w-32"
                  value={folderId || ''}
                  onChange={(e) => setFolderId(e.target.value || null)}
                >
                  <option value="">Tanpa Folder</option>
                  {folders.map(f => (
                    <option key={f.id} value={f.id}>{f.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-surface-card border border-hairline-strong rounded-md px-3 py-1.5 focus-within:ring-2 focus-within:ring-ink z-20 relative">
                <Bell className={`w-4 h-4 ${reminderAt ? 'text-ink' : 'text-muted-soft'}`} />
                <DatePicker
                  selected={reminderAt}
                  onChange={(date: Date | null) => setReminderAt(date)}
                  showTimeSelect
                  timeFormat="HH:mm"
                  timeIntervals={15}
                  timeCaption="Waktu"
                  dateFormat="d MMM yyyy, HH:mm"
                  placeholderText="Set pengingat..."
                  className="bg-transparent border-none outline-none text-body cursor-pointer text-sm w-40"
                  isClearable
                />
              </div>
            </div>

            {/* Attachments Section */}
            {attachments.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-muted flex items-center gap-2">
                  <Paperclip className="w-4 h-4" /> Lampiran ({attachments.length})
                </h3>
                <div className="flex flex-wrap gap-3">
                  {attachments.map((att) => (
                    <div key={att.id} className="relative group">
                      {att.file_type.startsWith('image/') ? (
                        <div className="relative">
                          <Image
                            src={att.file_url}
                            alt="Lampiran"
                            width={96}
                            height={96}
                            className="w-24 h-24 object-cover rounded-xl border border-hairline"
                            unoptimized
                          />
                          <button
                            onClick={() => handleRemoveAttachment(att.id)}
                            className="absolute -top-2 -right-2 bg-semantic-error text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 bg-surface-strong px-3 py-2 rounded-lg text-sm">
                          <ImageIcon className="w-4 h-4" />
                          <span className="text-body">Video</span>
                          <button
                            onClick={() => handleRemoveAttachment(att.id)}
                            className="text-semantic-error hover:text-semantic-error/80 ml-1"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upload Attachment Button */}
            <div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploadAttachment}
              >
                {isUploadAttachment ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Paperclip className="w-4 h-4 mr-2" />
                )}
                {isUploadAttachment ? 'Mengunggah...' : 'Tambah Lampiran'}
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                onChange={handleUploadAttachment}
              />
            </div>

            <div className="tiptap-content bg-surface-card p-1 rounded-xl border border-hairline">
              <RichTextEditor
                content={content}
                onChange={setContent}
              />
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        title="Hapus Catatan"
        description="Apakah Anda yakin ingin menghapus catatan ini? Tindakan ini tidak dapat dibatalkan."
        confirmLabel={isDeleting ? 'Menghapus...' : 'Ya, Hapus'}
        cancelLabel="Batal"
        variant="destructive"
        onConfirm={handleDeleteNote}
        isLoading={isDeleting}
      />
    </>
  );
}
