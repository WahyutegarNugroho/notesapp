import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { useNotes } from '../hooks/useNotes';
import { useFolders } from '../hooks/useFolders';
import { useTags } from '../hooks/useTags';
import { useDebounce } from '../hooks/useDebounce';
import type { FolderWithChildren } from '../types/frontend';
import { NoteCard } from '../components/features/NoteCard';
import { NoteEditor } from '../components/features/NoteEditor';
import { TapeStrip } from '../components/features/LandingArtwork';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { TagBadge } from '../components/features/TagBadge';
import { AlertCircle, Bell, BookText, Folder as FolderIcon, Plus, RotateCcw, Search, X } from 'lucide-react';

function findFolderById(folders: FolderWithChildren[], targetId: string | null): FolderWithChildren | null {
  if (!targetId) return null;
  for (const folder of folders) {
    if (folder.id === targetId) return folder;
    const nested = findFolderById(folder.children, targetId);
    if (nested) return nested;
  }
  return null;
}

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const debouncedSearch = useDebounce(searchQuery, 300);
  const router = useRouter();

  const activeFolderId = typeof router.query.folder === 'string' ? router.query.folder : null;
  const isRemindersView = router.query.view === 'reminders';

  const { folders } = useFolders();
  const { tags: userTags } = useTags();
  const activeFolder = useMemo(
    () => findFolderById(folders, activeFolderId),
    [folders, activeFolderId]
  );

  const {
    notes,
    error,
    isLoading,
    isLoadingMore,
    isReachingEnd,
    loadMore,
    createNote,
    addAttachment,
    fetchNotes,
  } = useNotes(debouncedSearch, activeTag, activeFolderId, isRemindersView);

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveNote = async (
    title: string,
    content: string,
    attachments: Array<{ url: string; type: string }>,
    tags: string[]
  ) => {
    setIsSaving(true);
    const newNote = await createNote(title, content, tags, activeFolderId);

    if (newNote && attachments.length > 0) {
      for (const att of attachments) {
        await addAttachment(newNote.id, att.url, att.type);
      }
    }

    setIsSaving(false);
    setIsEditorOpen(false);
  };

  const allTags = useMemo(() => {
    const tags = new Set<string>(userTags.map((t) => t.name));
    notes.forEach((note) => {
      note.tags.forEach((t) => tags.add(t.name));
    });
    return Array.from(tags).sort();
  }, [userTags, notes]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || activeTag || activeFolderId || isRemindersView
  );
  const filteredNotes = notes;

  const pageTitle = activeFolder
    ? `Folder: ${activeFolder.name}`
    : activeFolderId
      ? 'Folder Terpilih'
      : isRemindersView
        ? 'Pengingat'
        : 'Semua Catatan';

  return (
    <DashboardLayout>
      <Head>
        <title>Dashboard | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Top Page Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] dark:text-[#F1F5F9]">
                {pageTitle}
              </h1>
              {(activeFolderId || isRemindersView) && (
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#1A202C]/25 bg-[#FCE68B] px-3 py-1 text-xs font-semibold text-[#1A202C] hover:bg-[#F7DC6F] transition-colors"
                >
                  {activeFolderId ? (
                    <FolderIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>Tampilkan semua</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-[#4A5568] dark:text-[#CBD5E1] tabular-nums">
              {isLoading && notes.length === 0
                ? 'Memuat catatan...'
                : `${filteredNotes.length} catatan ditampilkan`}
              {activeTag ? ` untuk tag #${activeTag}` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsEditorOpen(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px transition-all whitespace-nowrap shrink-0"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
            <span>Catatan Baru</span>
          </button>
        </div>

        {/* Search & Tag Filter Strip */}
        <section aria-label="Pencarian dan filter catatan" className="space-y-4">
          <div className="relative max-w-md">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4A5568] dark:text-[#CBD5E1] pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Cari catatan berdasarkan judul atau isi"
              placeholder="Cari judul atau isi catatan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] pl-10 pr-11 text-base sm:text-sm text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] outline-none transition-colors focus-visible:border-[#1A202C] dark:focus-visible:border-[#F1F5F9] focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata kunci pencarian"
                className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1A202C] dark:hover:text-[#F1F5F9]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#4A5568] dark:text-[#CBD5E1] mr-1">
              Filter tag:
            </span>
            <TagBadge
              name="Semua"
              isActive={activeTag === null}
              onClick={() => setActiveTag(null)}
            />
            {allTags.map((tag) => (
              <TagBadge
                key={tag}
                name={tag}
                isActive={activeTag === tag}
                onClick={() => setActiveTag(tag)}
              />
            ))}
          </div>
        </section>

        {/* Main Content States: Loading -> Error -> Empty -> Data */}
        {isLoading && notes.length === 0 ? (
          <div
            aria-busy="true"
            aria-label="Memuat daftar catatan"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border-[1.5px] border-[#1A202C]/20 dark:border-[#94A3B8]/30 bg-white dark:bg-[#232836] p-5 space-y-3 animate-pulse motion-reduce:animate-none"
              >
                <div className="h-6 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-lg w-3/4" />
                <div className="h-4 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded w-full" />
                <div className="h-4 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded w-5/6" />
                <div className="h-4 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded w-1/2 mt-4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-2xl border-[1.5px] border-[#B91C1C] bg-[#FEF2F2] dark:bg-[#450A0A] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="w-5 h-5 text-[#B91C1C] dark:text-[#FCA5A5] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-lg font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                  Gagal memuat catatan
                </h2>
                <p className="text-sm text-[#7F1D1D] dark:text-[#FECACA] mt-1">
                  Periksa koneksi internet Anda lalu muat ulang daftar catatan.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fetchNotes()}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] hover:bg-[#FFFBF4] shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Coba lagi</span>
            </button>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="py-8 flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] p-8 text-center shadow-[0_6px_0_rgba(26,32,44,0.08)]">
              <TapeStrip />
              <div className="w-12 h-12 rounded-xl border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center mx-auto mb-4">
                <BookText className="w-6 h-6 text-[#1A202C]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#1A202C] mb-2">
                {searchQuery.trim() || activeTag
                  ? 'Tidak ada catatan yang cocok'
                  : isRemindersView
                    ? 'Belum ada pengingat'
                    : activeFolderId
                      ? 'Folder masih kosong'
                      : 'Belum ada catatan'}
              </h2>
              <p className="text-[15px] text-[#334155] leading-relaxed mb-6">
                {searchQuery.trim() || activeTag
                  ? 'Ubah kata kunci pencarian atau hapus filter tag untuk melihat catatan lainnya.'
                  : isRemindersView
                    ? 'Tambahkan tanggal pengingat saat mengedit catatan agar muncul di sini.'
                    : activeFolderId
                      ? 'Buat catatan baru atau pindahkan catatan yang sudah ada ke folder ini.'
                      : 'Tulis catatan pertama Anda untuk menyusun ide maupun daftar tugas.'}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveTag(null);
                    if (activeFolderId || isRemindersView) {
                      router.push('/dashboard');
                    }
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[#FFFBF4] transition-all whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{searchQuery.trim() || activeTag ? 'Reset filter' : 'Lihat semua catatan'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px transition-all whitespace-nowrap"
                >
                  <Plus className="w-5 h-5" aria-hidden="true" />
                  <span>Buat Catatan Baru</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8 pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 auto-rows-fr">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onClick={() => router.push(`/note/${note.id}`)}
                />
              ))}
            </div>

            {!isReachingEnd && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={isLoadingMore}
                  className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-8 rounded-xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-base font-semibold text-[#1A202C] dark:text-[#F1F5F9] shadow-[0_3px_0_rgba(26,32,44,0.12)] hover:bg-[#F3F5F9] dark:hover:bg-[#1B1F2A] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoadingMore ? 'Memuat...' : 'Muat Lebih Banyak'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <Dialog open={isEditorOpen} onOpenChange={(open) => !isSaving && setIsEditorOpen(open)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
              Catatan Baru
            </DialogTitle>
            <DialogDescription className="text-[15px] text-[#4A5568] dark:text-[#CBD5E1]">
              Tulis isi catatan, tambahkan tag, atau sisipkan lampiran media.
            </DialogDescription>
          </DialogHeader>
          <NoteEditor
            onSave={handleSaveNote}
            onCancel={() => setIsEditorOpen(false)}
            isSaving={isSaving}
          />
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
