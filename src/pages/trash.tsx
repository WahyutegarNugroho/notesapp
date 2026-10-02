import React, { useState } from 'react';
import Head from 'next/head';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Button } from '../components/ui/button';
import { Loader2, Trash2, RotateCcw } from 'lucide-react';
import { toast } from 'sonner';
import { apiFetch } from '../utils/apiFetch';
import useSWR from 'swr';
import { ConfirmDialog } from '../components/ui/confirm-dialog';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface TrashNote {
  id: string;
  title: string;
  deleted_at: string;
}

export default function TrashPage() {
  const { data, isLoading, mutate } = useSWR<{notes: TrashNote[]}>('/api/notes?trashed=true', apiFetch);
  const notes = data?.notes;
  const [restoringId, setRestoringId] = useState<string | null>(null);
  const [permanentDeleteId, setPermanentDeleteId] = useState<string | null>(null);
  const [isPermanentDeleting, setIsPermanentDeleting] = useState(false);

  const handleRestore = async (id: string) => {
    setRestoringId(id);
    try {
      await apiFetch(`/api/notes/${id}?action=restore`, { method: 'PUT' });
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
        <title>Sampah - NotesApp</title>
      </Head>

      <div className="flex flex-col h-full p-4 sm:p-6 lg:p-8">
        <div className="flex items-center gap-3 mb-6">
          <Trash2 className="w-6 h-6 text-muted" />
          <h1 className="font-heading text-3xl font-light text-ink">Sampah</h1>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-surface-card border border-hairline rounded-xl animate-pulse">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-surface-strong rounded w-1/3" />
                  <div className="h-3 bg-surface-strong rounded w-1/4" />
                </div>
                <div className="flex gap-2 ml-4">
                  <div className="h-8 w-20 bg-surface-strong rounded-pill" />
                  <div className="h-8 w-28 bg-surface-strong rounded-pill" />
                </div>
              </div>
            ))}
          </div>
        ) : !notes || notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-60 text-body">
            <div className="w-16 h-16 rounded-full bg-surface-strong flex items-center justify-center mb-4">
              <Trash2 className="w-8 h-8 text-muted-soft" />
            </div>
            <p className="font-medium text-ink/60">Belum ada catatan yang dihapus</p>
            <p className="text-sm mt-1 text-body">Catatan yang dihapus akan muncul di sini</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map((note) => (
              <div
                key={note.id}
                className="flex items-center justify-between p-4 bg-surface-card border border-hairline rounded-xl"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-ink truncate">{note.title || 'Tanpa Judul'}</h3>
                  <p className="text-xs text-body mt-1">
                    Dihapus {format(new Date(note.deleted_at), 'd MMM yyyy, HH:mm', { locale: id })}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRestore(note.id)}
                    disabled={restoringId === note.id}
                  >
                    {restoringId === note.id ? (
                      <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    ) : (
                      <RotateCcw className="w-4 h-4 mr-1" />
                    )}
                    Pulihkan
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setPermanentDeleteId(note.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Hapus Permanen
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={!!permanentDeleteId}
        onOpenChange={(open) => { if (!open) setPermanentDeleteId(null); }}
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
