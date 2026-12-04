import React, { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Bell,
  BookText,
  Check,
  Folder as FolderIcon,
  FolderPlus,
  Loader2,
  LogOut,
  Menu,
  Moon,
  Pencil,
  Plus,
  Settings,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';
import { useFolders } from '../hooks/useFolders';
import { FolderWithChildren } from '../types/frontend';
import { handleApiError } from '../utils/errorHandler';
import { apiFetch } from '../utils/apiFetch';
import { ConfirmDialog } from '../components/ui/confirm-dialog';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const router = useRouter();
  const { session, signOut, isLoading: authLoading } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { folders, createFolder, isLoading: foldersLoading, mutateFolders } = useFolders();
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [addingSubfolderParentId, setAddingSubfolderParentId] = useState<string | null>(null);
  const [newSubfolderName, setNewSubfolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [deletingFolderId, setDeletingFolderId] = useState<string | null>(null);

  const activeFolderId = typeof router.query.folder === 'string' ? router.query.folder : null;
  const isRemindersView = router.pathname === '/dashboard' && router.query.view === 'reminders';

  useEffect(() => {
    if (!authLoading && !session) {
      router.replace('/login');
    }
  }, [authLoading, session, router]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    try {
      await createFolder(newFolderName.trim());
      setNewFolderName('');
      setIsCreatingFolder(false);
      toast.success('Folder berhasil dibuat!');
    } catch (err) {
      handleApiError(err, 'Gagal membuat folder');
    }
  };

  const handleCreateSubfolder = async (e: React.FormEvent, parentId: string) => {
    e.preventDefault();
    if (!newSubfolderName.trim()) return;

    try {
      await createFolder(newSubfolderName.trim(), parentId);
      setNewSubfolderName('');
      setAddingSubfolderParentId(null);
      toast.success('Subfolder berhasil dibuat!');
    } catch (err) {
      handleApiError(err, 'Gagal membuat subfolder');
    }
  };

  const handleRenameFolder = async (folderId: string) => {
    if (!editingFolderName.trim()) return;
    try {
      await apiFetch(`/api/folders/${folderId}`, {
        method: 'PUT',
        body: JSON.stringify({ name: editingFolderName.trim() }),
      });
      setEditingFolderId(null);
      setEditingFolderName('');
      toast.success('Folder berhasil diganti nama');
      mutateFolders();
    } catch (err) {
      handleApiError(err, 'Gagal mengganti nama folder');
    }
  };

  const handleDeleteFolder = async (folderId: string) => {
    try {
      await apiFetch(`/api/folders/${folderId}`, { method: 'DELETE' });
      setDeletingFolderId(null);
      toast.success('Folder berhasil dihapus');
      mutateFolders();
      if (activeFolderId === folderId) {
        router.push('/dashboard');
      }
    } catch (err) {
      handleApiError(err, 'Gagal menghapus folder');
    }
  };

  const handleLogout = async () => {
    await signOut();
    router.push('/login');
  };

  if (authLoading || !session) {
    return (
      <div
        lang="id"
        role="status"
        aria-label="Memuat ruang kerja"
        className="min-h-screen flex bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9]"
      >
        <div className="hidden lg:flex lg:w-72 bg-[#F3F5F9] dark:bg-[#1B1F2A] border-r border-[#1A202C]/15 dark:border-[#94A3B8]/25 p-6 flex-col gap-6">
          <div className="h-9 w-36 rounded-xl bg-[#1A202C]/10 dark:bg-[#94A3B8]/20" />
          <div className="space-y-3">
            <div className="h-11 w-full rounded-xl bg-[#B8C7FF]/50" />
            <div className="h-11 w-full rounded-xl bg-[#1A202C]/5 dark:bg-[#232836]" />
            <div className="h-11 w-full rounded-xl bg-[#1A202C]/5 dark:bg-[#232836]" />
          </div>
        </div>
        <div className="flex-1 p-6 sm:p-8 space-y-6">
          <div className="h-10 w-56 rounded-xl bg-[#1A202C]/10 dark:bg-[#232836]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-44 rounded-2xl border-[1.5px] border-[#1A202C]/15 dark:border-[#94A3B8]/25 bg-white dark:bg-[#232836]"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const renderFolderItem = (folder: FolderWithChildren, depth: number = 0) => {
    const isFolderActive = router.pathname === '/dashboard' && activeFolderId === folder.id;
    const clampedDepth = Math.min(depth, 3);

    return (
      <div key={folder.id}>
        {editingFolderId === folder.id ? (
          <div
            className="flex items-center gap-1.5 py-1.5 pr-2"
            style={{ paddingLeft: `${12 + clampedDepth * 14}px` }}
          >
            <input
              type="text"
              value={editingFolderName}
              aria-label={`Ubah nama folder ${folder.name}`}
              onChange={(e) => setEditingFolderName(e.target.value)}
              className="flex-1 min-w-0 h-9 bg-white dark:bg-[#232836] border-[1.5px] border-[#64748B] dark:border-[#94A3B8] rounded-lg px-2.5 text-sm text-[#1A202C] dark:text-[#F1F5F9] focus:outline-none focus-visible:border-[#1A202C] focus-visible:ring-2 focus-visible:ring-[#1A202C]"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRenameFolder(folder.id);
                if (e.key === 'Escape') setEditingFolderId(null);
              }}
            />
            <button
              type="button"
              onClick={() => handleRenameFolder(folder.id)}
              aria-label="Simpan nama folder"
              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg border border-[#15803D]/40 bg-[#F0FDF4] dark:bg-[#232836] text-[#15803D] dark:text-[#86EFAC] hover:bg-[#D4F0DA] transition-colors"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setEditingFolderId(null)}
              aria-label="Batal ubah nama folder"
              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg border border-[#64748B]/40 bg-white dark:bg-[#232836] text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1A202C] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div
            className={`group flex items-center gap-1 pr-1.5 py-0.5 rounded-xl border-[1.5px] transition-colors ${
              isFolderActive
                ? 'bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] border-[#1A202C] shadow-[0_2px_0_#1A202C]'
                : 'border-transparent text-[#1A202C] dark:text-[#F1F5F9] hover:bg-white/80 dark:hover:bg-[#232836]'
            }`}
            style={{ paddingLeft: `${8 + clampedDepth * 14}px` }}
          >
            <Link
              href={`/dashboard?folder=${folder.id}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-1 min-w-0 items-center gap-2.5 min-h-[40px] px-1.5 py-1.5 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
            >
              <FolderIcon
                className={`w-4 h-4 shrink-0 ${
                  isFolderActive ? 'text-[#1A202C]' : 'text-[#4A5568] dark:text-[#CBD5E1]'
                }`}
                aria-hidden="true"
              />
              <span className="flex-1 truncate">{folder.name}</span>
            </Link>
            <div className="flex items-center gap-0.5 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100 transition-opacity shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAddingSubfolderParentId((prev) => (prev === folder.id ? null : folder.id));
                  setNewSubfolderName('');
                }}
                aria-label={`Buat subfolder di ${folder.name}`}
                className={`inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg transition-colors ${
                  isFolderActive
                    ? 'text-[#1A202C] hover:bg-white/60'
                    : 'text-[#4A5568] dark:text-[#CBD5E1] hover:bg-[#B0DEF7] hover:text-[#1A202C]'
                }`}
              >
                <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingFolderId(folder.id);
                  setEditingFolderName(folder.name);
                }}
                aria-label={`Ubah nama folder ${folder.name}`}
                className={`inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg transition-colors ${
                  isFolderActive
                    ? 'text-[#1A202C] hover:bg-white/60'
                    : 'text-[#4A5568] dark:text-[#CBD5E1] hover:bg-[#FCE68B] hover:text-[#1A202C]'
                }`}
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setDeletingFolderId(folder.id)}
                aria-label={`Hapus folder ${folder.name}`}
                className={`inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg transition-colors ${
                  isFolderActive
                    ? 'text-[#1A202C] hover:bg-[#FEF2F2] hover:text-[#B91C1C]'
                    : 'text-[#4A5568] dark:text-[#CBD5E1] hover:bg-[#FEF2F2] hover:text-[#B91C1C] dark:hover:bg-[#450A0A] dark:hover:text-[#FCA5A5]'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {addingSubfolderParentId === folder.id && (
          <form
            onSubmit={(e) => handleCreateSubfolder(e, folder.id)}
            className="flex items-center gap-1.5 py-1.5 pr-2"
            style={{ paddingLeft: `${12 + Math.min(clampedDepth + 1, 3) * 14}px` }}
          >
            <input
              type="text"
              value={newSubfolderName}
              aria-label={`Nama subfolder di ${folder.name}`}
              onChange={(e) => setNewSubfolderName(e.target.value)}
              placeholder="Nama subfolder..."
              className="flex-1 min-w-0 h-9 bg-white dark:bg-[#232836] border-[1.5px] border-[#64748B] dark:border-[#94A3B8] rounded-lg px-2.5 text-sm text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus-visible:border-[#1A202C] focus-visible:ring-2 focus-visible:ring-[#1A202C]"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setAddingSubfolderParentId(null);
                  setNewSubfolderName('');
                }
              }}
            />
            <button
              type="submit"
              aria-label="Simpan subfolder baru"
              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] transition-colors"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setAddingSubfolderParentId(null);
                setNewSubfolderName('');
              }}
              aria-label="Batal buat subfolder"
              className="inline-flex items-center justify-center min-h-[36px] min-w-[36px] rounded-lg border border-[#64748B]/40 bg-white dark:bg-[#232836] text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1A202C] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        )}

        {folder.children.map((child) => renderFolderItem(child, depth + 1))}
      </div>
    );
  };

  const navLinkClass = (active: boolean) =>
    `flex items-center gap-3 min-h-[44px] px-3.5 py-2.5 rounded-xl text-[15px] font-semibold transition-all whitespace-nowrap ${
      active
        ? 'bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] border-[1.5px] border-[#1A202C] shadow-[0_2px_0_#1A202C]'
        : 'text-[#4A5568] dark:text-[#CBD5E1] border-[1.5px] border-transparent hover:bg-white dark:hover:bg-[#232836] hover:text-[#1A202C] dark:hover:text-[#F1F5F9]'
    }`;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#F3F5F9] dark:bg-[#1B1F2A] border-r border-[#1A202C]/15 dark:border-[#94A3B8]/25">
      <div className="px-5 py-5 flex items-center justify-between border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20">
        <Link
          href="/dashboard"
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

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Tutup menu navigasi"
          className="lg:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border-[1.5px] border-[#1A202C]/25 dark:border-[#94A3B8]/40 bg-white dark:bg-[#232836] text-[#1A202C] dark:text-[#F1F5F9]"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-5 px-4">
        <nav aria-label="Menu utama" className="space-y-1.5 mb-8">
          <Link
            href="/dashboard"
            onClick={() => setIsMobileMenuOpen(false)}
            className={navLinkClass(
              router.pathname === '/dashboard' && !activeFolderId && !isRemindersView
            )}
          >
            <BookText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Semua Catatan</span>
          </Link>
          <Link
            href="/dashboard?view=reminders"
            onClick={() => setIsMobileMenuOpen(false)}
            className={navLinkClass(isRemindersView)}
          >
            <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pengingat</span>
          </Link>
          <Link
            href="/settings"
            onClick={() => setIsMobileMenuOpen(false)}
            className={navLinkClass(router.pathname === '/settings')}
          >
            <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Pengaturan</span>
          </Link>
          <Link
            href="/trash"
            onClick={() => setIsMobileMenuOpen(false)}
            className={navLinkClass(router.pathname === '/trash')}
          >
            <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Sampah</span>
          </Link>
        </nav>

        <div className="mb-4">
          <div className="flex items-center justify-between px-2 mb-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#4A5568] dark:text-[#CBD5E1]">
              Folder
            </h2>
            <button
              type="button"
              onClick={() => setIsCreatingFolder((prev) => !prev)}
              aria-label="Buat folder baru"
              aria-expanded={isCreatingFolder}
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl text-[#4A5568] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#232836] hover:text-[#1A202C] dark:hover:text-[#F1F5F9] transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {isCreatingFolder && (
            <form onSubmit={handleCreateFolder} className="px-2 mb-3 flex gap-1.5">
              <input
                type="text"
                value={newFolderName}
                aria-label="Nama folder baru"
                onChange={(e) => setNewFolderName(e.target.value)}
                placeholder="Nama folder baru..."
                className="flex-1 min-w-0 h-10 bg-white dark:bg-[#232836] border-[1.5px] border-[#64748B] dark:border-[#94A3B8] rounded-xl px-3 text-sm text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus-visible:border-[#1A202C] focus-visible:ring-2 focus-visible:ring-[#1A202C]"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsCreatingFolder(false);
                    setNewFolderName('');
                  }
                }}
              />
              <button
                type="submit"
                aria-label="Simpan folder baru"
                className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] transition-colors"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}

          <div className="space-y-1">
            {foldersLoading ? (
              <div className="px-3 py-2 text-sm text-[#4A5568] dark:text-[#CBD5E1] flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Memuat folder...</span>
              </div>
            ) : folders.length === 0 && !isCreatingFolder ? (
              <div className="rounded-xl border border-dashed border-[#64748B]/50 dark:border-[#94A3B8]/40 bg-white/60 dark:bg-[#232836]/60 px-3 py-5 text-center">
                <FolderIcon
                  className="w-7 h-7 text-[#4A5568] dark:text-[#CBD5E1] mx-auto mb-2"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1]">Belum ada folder</p>
                <button
                  type="button"
                  onClick={() => setIsCreatingFolder(true)}
                  className="mt-2 inline-flex items-center min-h-[40px] px-3 text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] underline underline-offset-4 hover:text-[#334155]"
                >
                  Buat folder baru
                </button>
              </div>
            ) : (
              folders.map((folder) => renderFolderItem(folder))
            )}
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-[#1A202C]/10 dark:border-[#94A3B8]/20 space-y-2.5">
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="flex w-full items-center gap-3 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9] transition-colors"
        >
          {mounted && resolvedTheme === 'dark' ? (
            <>
              <Sun className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Mode Terang</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Mode Gelap</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 min-h-[44px] px-4 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#B91C1C] hover:text-[#B91C1C] dark:hover:border-[#FCA5A5] dark:hover:text-[#FCA5A5] transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>

      <ConfirmDialog
        open={!!deletingFolderId}
        onOpenChange={(open) => {
          if (!open) setDeletingFolderId(null);
        }}
        title="Hapus Folder"
        description="Catatan di dalam folder ini akan dipindahkan ke root. Lanjutkan?"
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        variant="destructive"
        onConfirm={() => deletingFolderId && handleDeleteFolder(deletingFolderId)}
      />
    </div>
  );

  return (
    <div
      lang="id"
      className="min-h-screen bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] flex font-sans antialiased"
    >
      <a
        href="#dashboard-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-[#1A202C] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[#1A202C]/40 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Desktop & Mobile */}
      <aside
        id="dashboard-sidebar"
        aria-label="Sidebar navigasi dan folder"
        className={`fixed inset-y-0 left-0 z-50 w-72 shrink-0 transform transition-transform duration-300 ease-in-out motion-reduce:transition-none lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#FFFBF4]/95 dark:bg-[#13161E]/95 border-b border-[#1A202C]/15 dark:border-[#94A3B8]/25 backdrop-blur-sm">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 min-h-[44px] pr-2 rounded-xl"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-[9px] border-[1.5px] border-[#1A202C] bg-[#B8C7FF] flex items-center justify-center -rotate-6 shadow-[0_2px_0_#1A202C]"
            >
              <BookText className="w-4 h-4 text-[#1A202C]" strokeWidth={2} />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
              MyNotes
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="dashboard-sidebar"
            aria-label={isMobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
          >
            {isMobileMenuOpen ? (
              <>
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Tutup</span>
              </>
            ) : (
              <>
                <Menu className="w-4 h-4" aria-hidden="true" />
                <span>Menu</span>
              </>
            )}
          </button>
        </header>

        <main id="dashboard-main" className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};
