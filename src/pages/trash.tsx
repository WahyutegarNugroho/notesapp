import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { TapeStrip } from '../components/features/LandingArtwork';
import { ConfirmDialog } from '../components/ui/confirm-dialog';
import { apiFetch } from '../utils/apiFetch';
import useSWR from 'swr';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { AlertCircle, ArrowLeft, Loader2, RotateCcw, Trash2 } from 'lucide-react';

interface TrashNote {
  id: string;
  title: string;
  deleted_at: string;
}

export default function TrashPage() {
  const { data, error, isLoading, mutate } = useSWR<{ notes: TrashNote[] }>(
    '/api/notes?trashed=true',
    apiFetch
  );
  const notes = data?.notes ?? [];
  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [permanentDeleteId, setPermanentDeleteId] = useState<string | null>(null);
  const [isPermanentDeleting, setIsPermanentDeleting] = useState(false);

  const handleRestore = async (noteId: string) => {
    setRestoringId(noteId);
    try {
      await apiFetch(`/api/notes/${noteId}?action=restore`, { method: 'PUT' });
      toast.success('Catatan berhasil dipulihkan');
      mutate();
    } catch {
      toast.error('Gagal memulihkan catatan');
    } finally {
      setRestoringId(null);
    }
  };

  const handlePermanentDelete = async () => {
    if (!permanentDeleteId) return;
    setIsPermanentDeleting(true);
    try {
      await apiFetch(`/api/notes/${permanentDeleteId}?permanent=true`, { method: 'DELETE' });
      toast.success('Catatan berhasil dihapus permanen');
      mutate();
    } catch {
      toast.error('Gagal menghapus catatan');
    } finally {
      setIsPermanentDeleting(false);
      setPermanentDeleteId(null);
    }
  };

  return (
    <DashboardLayout>
      <Head>
        <title>Sampah | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20">
          <div>
            <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] dark:text-[#F1F5F9]">
              Sampah
            </h1>
            <p className="mt-1 text-sm text-[#4A5568] dark:text-[#CBD5E1] tabular-nums">
              {isLoading
                ? 'Memuat daftar sampah...'
                : `${notes.length} catatan di sampah. Anda dapat memulihkan atau menghapusnya secara permanen.`}
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Semua Catatan</span>
          </Link>
        </div>

        {/* States: Loading -> Error -> Empty -> Data */}
        {isLoading ? (
          <div
            aria-busy="true"
            aria-label="Memuat catatan yang dihapus"
            className="space-y-3"
          >
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border-[1.5px] border-[#1A202C]/20 dark:border-[#94A3B8]/30 bg-white dark:bg-[#232836] animate-pulse motion-reduce:animate-none"
              >
                <div className="flex-1 space-y-2.5">
                  <div className="h-5 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-lg w-1/2" />
                  <div className="h-4 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded w-1/3" />
                </div>
                <div className="flex gap-3">
                  <div className="h-11 w-28 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-xl" />
                  <div className="h-11 w-36 bg-[#F3F5F9] dark:bg-[#1B1F2A] rounded-xl" />
                </div>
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
                  Gagal memuat daftar sampah
                </h2>
                <p className="text-sm text-[#7F1D1D] dark:text-[#FECACA] mt-1">
                  Periksa koneksi internet Anda lalu coba muat ulang.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => mutate()}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-white text-sm font-semibold text-[#1A202C] hover:bg-[#FFFBF4] shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Coba lagi</span>
            </button>
          </div>
        ) : notes.length === 0 ? (
          <div className="py-8 flex justify-center">
            <div className="relative w-full max-w-md rounded-2xl border-[1.5px] border-[#1A202C] bg-[#B0DEF7] p-8 text-center shadow-[0_6px_0_rgba(26,32,44,0.08)]">
              <TapeStrip />
              <div className="w-12 h-12 rounded-xl border-[1.5px] border-[#1A202C] bg-white flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-[#1A202C]" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-[#1A202C] mb-2">Sampah kosong</h2>
              <p className="text-[15px] text-[#334155] leading-relaxed mb-6">
                Catatan yang Anda hapus sementara akan muncul di sini sebelum dihapus permanen.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px transition-all whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Semua Catatan</span>
              </Link>
            </div>
          </div>
        ) : (
          <ul className="space-y-3" aria-label="Daftar catatan di sampah">
            {notes.map((note) => (
              <li
                key={note.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] shadow-[0_4px_0_rgba(26,32,44,0.08)] dark:shadow-[0_4px_0_rgba(0,0,0,0.35)]"
              >
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9] truncate">
                    {note.title || 'Tanpa Judul'}
                  </h2>
                  <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] mt-1 tabular-nums">
                    Dihapus pada{' '}
                    {format(new Date(note.deleted_at), 'd MMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleRestore(note.id)}
                    disabled={restoringId === note.id}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:bg-[#FCE68B] dark:hover:bg-[#FCE68B] dark:hover:text-[#1A202C] dark:hover:border-[#1A202C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                  >
                    {restoringId === note.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{restoringId === note.id ? 'Memulihkan...' : 'Pulihkan'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPermanentDeleteId(note.id)}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#B91C1C] dark:border-[#FCA5A5] bg-[#FEF2F2] dark:bg-[#450A0A] text-sm font-semibold text-[#B91C1C] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] dark:hover:bg-[#7F1D1D] transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>Hapus Permanen</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ConfirmDialog
        open={!!permanentDeleteId}
        onOpenChange={(open) => {
          if (!open) setPermanentDeleteId(null);
        }}
        title="Hapus Permanen"
        description="Catatan yang dihapus permanen tidak dapat dipulihkan kembali. Lanjutkan?"
        confirmLabel={isPermanentDeleting ? 'Menghapus...' : 'Ya, Hapus Permanen'}
        cancelLabel="Batal"
        variant="destructive"
        onConfirm={handlePermanentDelete}
        isLoading={isPermanentDeleting}
      />
    </DashboardLayout>
  );
}
