import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { RichTextEditor } from '../../components/features/RichTextEditor';
import { TapeStrip } from '../../components/features/LandingArtwork';
import { ConfirmDialog } from '../../components/ui/confirm-dialog';
import {
  AlertCircle,
  ArrowLeft,
  Bell,
  ChevronDown,
  ExternalLink,
  FileDown,
  FileText,
  Folder,
  Globe,
  ImageIcon,
  Loader2,
  Lock,
  Paperclip,
  RotateCcw,
  Save,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../../contexts/AuthContext';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useNote } from '../../hooks/useNote';
import { useFolders } from '../../hooks/useFolders';
import { useStorage } from '../../hooks/useStorage';
import { nanoid } from 'nanoid';
import { apiFetch } from '../../utils/apiFetch';
import type { FolderWithChildren, NoteWithRelations } from '../../types/frontend';

export default function NoteDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { session, isLoading: authLoading } = useAuth();

  const { note, isLoading: isFetching, error, mutate, updateNote, deleteNote: deleteNoteApi } =
    useNote(id as string);
  const { folders } = useFolders();
  const { uploadFile } = useStorage();

  useEffect(() => {
    if (!authLoading && !session) {
      router.replace('/login');
    }
  }, [session, authLoading, router]);

  if (authLoading || isFetching) {
    return (
      <DashboardLayout>
        <div
          aria-busy="true"
          aria-label="Memuat editor catatan"
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-pulse motion-reduce:animate-none"
        >
          <div className="h-11 rounded-xl bg-[#F3F5F9] dark:bg-[#1B1F2A] w-full" />
          <div className="rounded-2xl border-[1.5px] border-[#1A202C]/20 dark:border-[#94A3B8]/30 bg-white dark:bg-[#232836] p-6 sm:p-8 space-y-5">
            <div className="h-9 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-lg w-2/3" />
            <div className="h-4 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded w-1/3" />
            <div className="flex gap-4">
              <div className="h-11 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-xl w-40" />
              <div className="h-11 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-xl w-48" />
            </div>
            <div className="h-56 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-xl w-full" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Head>
          <title>Gagal Memuat Catatan | MyNotes</title>
          <meta httpEquiv="content-language" content="id" />
        </Head>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div
            role="alert"
            className="rounded-2xl border-[1.5px] border-[#B91C1C] bg-[#FEF2F2] dark:bg-[#450A0A] p-6 sm:p-8 space-y-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="w-6 h-6 text-[#B91C1C] dark:text-[#FCA5A5] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h1 className="text-xl font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                  Gagal memuat catatan
                </h1>
                <p className="text-sm text-[#7F1D1D] dark:text-[#FECACA] mt-1">
                  Terjadi gangguan saat mengambil data catatan. Silakan coba lagi.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => mutate()}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] hover:bg-[#FFFBF4]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Coba lagi</span>
              </button>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-sm font-semibold text-[#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Semua Catatan</span>
              </Link>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!note) {
    return (
      <DashboardLayout>
        <Head>
          <title>Catatan Tidak Ditemukan | MyNotes</title>
          <meta httpEquiv="content-language" content="id" />
        </Head>
        <div className="max-w-md mx-auto px-4 py-16">
          <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-8 text-center shadow-[0_6px_0_rgba(26,32,44,0.08)]">
            <TapeStrip />
            <h1 className="text-xl font-bold text-[#1A202C] mb-2">Catatan tidak ditemukan</h1>
            <p className="text-[15px] text-[#334155] leading-relaxed mb-6">
              Catatan ini mungkin telah dipindahkan ke sampah atau dihapus permanen.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Semua Catatan</span>
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <NoteEditorContent
        key={note.id}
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
  note: NoteWithRelations;
  folders: FolderWithChildren[];
  updateNote: (updates: Partial<NoteWithRelations>) => Promise<NoteWithRelations | undefined>;
  deleteNote: () => Promise<void>;
  uploadFile: (file: File, noteId: string) => Promise<{ url: string; type: string } | undefined>;
}

function NoteEditorContent({
  note,
  folders,
  updateNote,
  deleteNote: deleteNoteApi,
  uploadFile,
}: NoteEditorContentProps) {
  const router = useRouter();
  const { id } = router.query;

  const [title, setTitle] = useState(note.title || '');
  const [content, setContent] = useState(note.content || '');
  const [isPublic, setIsPublic] = useState(note.is_public || false);
  const [publicSlug, setPublicSlug] = useState(note.public_slug || '');
  const [folderId, setFolderId] = useState<string | null>(note.folder_id || null);
  const [reminderAt, setReminderAt] = useState<Date | null>(
    note.reminder_at ? new Date(note.reminder_at) : null
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [attachments, setAttachments] = useState<
    Array<{ id: string; file_url: string; file_type: string }>
  >(note.attachments || []);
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
        reminder_at: reminderAtRef.current ? reminderAtRef.current.toISOString() : null,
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
    const timeoutId = setTimeout(() => {
      if (isSavingRef.current) return;

      const hasChanges =
        title !== note.title ||
        content !== (note.content || '') ||
        isPublic !== (note.is_public || false) ||
        publicSlug !== (note.public_slug || '') ||
        folderId !== (note.folder_id || null) ||
        (reminderAt ? reminderAt.toISOString() : null) !==
          (note.reminder_at ? new Date(note.reminder_at).toISOString() : null);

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
        public_slug: newSlug,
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
          body: JSON.stringify({
            note_id: id,
            file_url: result.url,
            file_type: result.type,
          }),
        });
        setAttachments((prev) => [...prev, newAtt]);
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
      setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
      toast.success('Lampiran berhasil dihapus');
    } catch {
      toast.error('Gagal menghapus lampiran');
    }
  };

  const handleExportMarkdown = async () => {
    const TurndownService = (await import('turndown')).default;
    const turndownService = new TurndownService({ headingStyle: 'atx' });
    const markdown = turndownService.turndown(content || '');
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title || 'catatan'}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Berhasil diekspor ke Markdown!');
  };

  const handleExportPdf = async () => {
    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.querySelector('.tiptap-content');
    if (!element) return;

    const opt = {
      margin: 1,
      filename: `${title || 'catatan'}.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' as const },
    };

    html2pdf().set(opt).from(element as HTMLElement).save();
    toast.success('Mengekspor ke PDF...');
  };

  return (
    <>
      <Head>
        <title>{title || 'Editor Catatan'} | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <h1 className="sr-only">{title || 'Editor Catatan'}</h1>

      <div className="flex flex-col min-h-full bg-[#FFFBF4] dark:bg-[#13161E]">
        {/* Action Bar (sticky on desktop, normal flow below mobile nav on mobile) */}
        <header className="lg:sticky lg:top-0 z-20 bg-[#FFFBF4]/95 dark:bg-[#13161E]/95 backdrop-blur-sm border-b border-[#1A202C]/15 dark:border-[#94A3B8]/25 px-4 py-3 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Kembali</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={handleExportMarkdown}
                aria-label="Ekspor catatan ke Markdown"
                title="Ekspor ke Markdown (.md)"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Ekspor MD</span>
              </button>

              <button
                type="button"
                onClick={handleExportPdf}
                aria-label="Ekspor catatan ke PDF"
                title="Ekspor ke PDF"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] transition-colors whitespace-nowrap"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Ekspor PDF</span>
              </button>

              <button
                type="button"
                onClick={togglePublicStatus}
                aria-pressed={isPublic}
                aria-label={isPublic ? 'Status publik, ubah ke privat' : 'Status privat, ubah ke publik'}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border-[1.5px] text-sm font-semibold transition-colors whitespace-nowrap ${
                  isPublic
                    ? 'border-[#1A202C] bg-[#D4F0DA] text-[#1A202C]'
                    : 'border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C]'
                }`}
              >
                {isPublic ? (
                  <Globe className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Lock className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{isPublic ? 'Publik' : 'Privat'}</span>
              </button>

              <button
                type="button"
                onClick={saveNote}
                disabled={isSaving}
                aria-label="Simpan catatan"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Save className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{isSaving ? 'Menyimpan...' : 'Simpan'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDeleteConfirmOpen(true)}
                aria-label="Hapus catatan"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border-[1.5px] border-[#B91C1C] dark:border-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#450A0A] text-sm font-semibold text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] dark:hover:bg-[#7F1D1D] transition-colors whitespace-nowrap"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Hapus</span>
              </button>
            </div>
          </div>

          {isPublic && (
            <div className="max-w-5xl mx-auto mt-3 rounded-xl border-[1.5px] border-[#1A202C] bg-[#D4F0DA] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-[#1A202C]">
              <div className="flex items-center gap-2 font-medium">
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Catatan ini dapat dibuka oleh siapa saja melalui tautan publik.</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`/p/${publicSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#1A202C]/25 bg-white font-semibold text-[#1A202C] hover:bg-[#FFFBF4]"
                >
                  <span>Lihat Halaman</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(`${window.location.origin}/p/${publicSlug}`);
                    toast.success('Tautan disalin ke clipboard');
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[#1A202C] bg-white font-semibold text-[#1A202C] hover:bg-[#FCE68B]"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </button>
              </div>
            </div>
          )}
        </header>

        {/* Main Note Sheet */}
        <div className="flex-1 px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-5 sm:p-8 shadow-[0_6px_0_rgba(26,32,44,0.08)] dark:shadow-[0_6px_0_rgba(0,0,0,0.35)] space-y-6">
              {/* Editable Title + Status */}
              <div className="space-y-2">
                <label htmlFor="note-title" className="sr-only">
                  Judul catatan
                </label>
                <input
                  id="note-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Judul catatan..."
                  className="w-full rounded-xl px-2 -mx-2 py-1 text-2xl sm:text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.2] bg-transparent text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
                />

                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-wrap items-center gap-2 text-sm text-[#4A5568] dark:text-[#CBD5E1]"
                >
                  <span
                    aria-hidden="true"
                    className={`inline-block w-2 h-2 rounded-full ${
                      isSaving
                        ? 'bg-[#B45309] animate-pulse motion-reduce:animate-none'
                        : 'bg-[#15803D] dark:bg-[#4ADE80]'
                    }`}
                  />
                  <span className="font-medium">{isSaving ? 'Menyimpan...' : 'Tersimpan'}</span>
                  {note.updated_at && (
                    <>
                      <span aria-hidden="true">&bull;</span>
                      <span className="tabular-nums">
                        Terakhir diubah:{' '}
                        {new Intl.DateTimeFormat('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        }).format(new Date(note.updated_at))}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Metadata Controls: Folder Select + Reminder Picker */}
              <div className="flex flex-wrap items-center gap-3 pb-6 border-b border-[#1A202C]/15 dark:border-[#94A3B8]/25">
                <div className="relative flex items-center min-h-[44px] rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] focus-within:border-[#1A202C] focus-within:ring-2 focus-within:ring-[#1A202C] dark:focus-within:ring-[#F1F5F9]">
                  <Folder
                    className="w-4 h-4 text-[#4A5568] dark:text-[#CBD5E1] ml-3.5 pointer-events-none shrink-0"
                    aria-hidden="true"
                  />
                  <label htmlFor="note-folder-select" className="sr-only">
                    Pilih folder catatan
                  </label>
                  <select
                    id="note-folder-select"
                    value={folderId || ''}
                    onChange={(e) => setFolderId(e.target.value || null)}
                    className="appearance-none bg-transparent pl-2.5 pr-9 py-2.5 text-sm font-medium text-[#1A202C] dark:text-[#F1F5F9] outline-none cursor-pointer min-w-[140px] [color-scheme:light] dark:[color-scheme:dark]"
                  >
                    <option value="">Tanpa Folder</option>
                    {folders.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#4A5568] dark:text-[#CBD5E1] absolute right-3 pointer-events-none"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-20 flex items-center gap-2.5 min-h-[44px] rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] px-3.5 focus-within:border-[#1A202C] focus-within:ring-2 focus-within:ring-[#1A202C] dark:focus-within:ring-[#F1F5F9]">
                  <Bell
                    className={`w-4 h-4 shrink-0 ${
                      reminderAt
                        ? 'text-[#1A202C] dark:text-[#F1F5F9]'
                        : 'text-[#4A5568] dark:text-[#CBD5E1]'
                    }`}
                    aria-hidden="true"
                  />
                  <label htmlFor="reminder-picker" className="sr-only">
                    Atur pengingat catatan
                  </label>
                  <DatePicker
                    id="reminder-picker"
                    selected={reminderAt}
                    onChange={(date: Date | null) => setReminderAt(date)}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    timeCaption="Waktu"
                    dateFormat="d MMM yyyy, HH:mm"
                    placeholderText="Set pengingat..."
                    className="bg-transparent border-none outline-none text-sm font-medium text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] cursor-pointer w-40"
                    isClearable
                  />
                </div>
              </div>

              {/* Attachments Section */}
              {attachments.length > 0 && (
                <section aria-label="Lampiran catatan" className="space-y-3">
                  <h2 className="text-sm font-bold text-[#1A202C] dark:text-[#F1F5F9] flex items-center gap-2">
                    <Paperclip className="w-4 h-4" aria-hidden="true" />
                    <span>Lampiran ({attachments.length})</span>
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {attachments.map((att) => (
                      <div key={att.id} className="relative">
                        {att.file_type.startsWith('image/') ? (
                          <div className="relative rounded-xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] overflow-hidden bg-[#F3F5F9] dark:bg-[#1B1F2A]">
                            <Image
                              src={att.file_url}
                              alt="Lampiran gambar catatan"
                              width={112}
                              height={112}
                              className="w-28 h-28 object-cover"
                              unoptimized
                            />
                            <button
                              type="button"
                              onClick={() => handleRemoveAttachment(att.id)}
                              aria-label="Hapus lampiran gambar"
                              className="absolute top-1.5 right-1.5 inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] shadow-sm"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2.5 rounded-xl border-[1.5px] border-[#1A202C]/25 dark:border-[#94A3B8]/40 bg-[#FCE68B] px-3.5 py-2 text-sm font-semibold text-[#1A202C]">
                            <ImageIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Video lampiran</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveAttachment(att.id)}
                              aria-label="Hapus lampiran video"
                              className="inline-flex items-center justify-center min-h-[32px] min-w-[32px] rounded-lg bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2]"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Upload Attachment Button */}
              <div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploadAttachment}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isUploadAttachment ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Paperclip className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{isUploadAttachment ? 'Mengunggah...' : 'Tambah Lampiran'}</span>
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="sr-only"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  onChange={handleUploadAttachment}
                />
              </div>

              {/* Rich Text Editor */}
              <div className="tiptap-content">
                <RichTextEditor content={content} onChange={setContent} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        title="Hapus Catatan"
        description="Apakah Anda yakin ingin memindahkan catatan ini ke sampah?"
        confirmLabel={isDeleting ? 'Menghapus...' : 'Ya, Hapus'}
        cancelLabel="Batal"
        variant="destructive"
        onConfirm={handleDeleteNote}
        isLoading={isDeleting}
      />
    </>
  );
}
