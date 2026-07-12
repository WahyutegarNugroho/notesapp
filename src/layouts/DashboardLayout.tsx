import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { BookText, LogOut, Moon, Sun, Menu, X, Settings, Folder as FolderIcon, Plus, Loader2, Trash2, Pencil, Check, X as XIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useTheme } from 'next-themes';
import { toast } from 'sonner';
import { useFolders } from '../hooks/useFolders';
import { FolderWithChildren } from '../types/frontend';
import { handleApiError } from '../utils/errorHandler';
import { apiFetch } from '../utils/apiFetch';
import { supabase } from '../services/supabase';
import { ConfirmDialog } from '../components/ui/confirm-dialog';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const { folders, createFolder, isLoading: foldersLoading, mutateFolders } = useFolders();
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingFolderName, setEditingFolderName] = useState('');
  const [deletingFolderId, setDeletingFolderId] = useState<string | null>(null);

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

  const handleRenameFolder = async (folderId: string) => {
    if (!editingFolderName.trim()) return;
    try {
      await apiFetch(`/api/folders/${folderId}`, {
        method: 'PUT',
        body: JSON.stringify({ name: editingFolderName.trim() })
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
    } catch (err) {
      handleApiError(err, 'Gagal menghapus folder');
    }
  };

  const renderFolderItem = (folder: FolderWithChildren, depth: number = 0) => (
    <div key={folder.id}>
      {editingFolderId === folder.id ? (
        <div className="flex items-center gap-1 px-3 py-1" style={{ paddingLeft: `${12 + depth * 16}px` }}>
          <input
            type="text"
            value={editingFolderName}
            onChange={e => setEditingFolderName(e.target.value)}
            className="flex-1 bg-surface-card border border-hairline-strong rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-ink"
            autoFocus
            onKeyDown={e => {
              if (e.key === 'Enter') handleRenameFolder(folder.id);
              if (e.key === 'Escape') setEditingFolderId(null);
            }}
          />
          <button onClick={() => handleRenameFolder(folder.id)} className="text-semantic-success hover:text-semantic-success/80">
            <Check className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setEditingFolderId(null)} className="text-muted-soft hover:text-body">
            <XIcon className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div
          className="group flex items-center gap-3 px-3 py-2 rounded-pill text-sm font-medium text-body hover:bg-surface-strong hover:text-ink cursor-pointer"
          style={{ paddingLeft: `${12 + depth * 16}px` }}
        >
          <FolderIcon className="w-4 h-4 text-muted-soft shrink-0" />
          <span className="flex-1 truncate">{folder.name}</span>
          <button
            onClick={(e) => { e.stopPropagation(); setEditingFolderId(folder.id); setEditingFolderName(folder.name); }}
            className="opacity-0 group-hover:opacity-100 text-muted-soft hover:text-ink transition-opacity"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setDeletingFolderId(folder.id); }}
            className="opacity-0 group-hover:opacity-100 text-muted-soft hover:text-semantic-error transition-opacity"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      {folder.children.map(child => renderFolderItem(child, depth + 1))}
    </div>
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-canvas border-r border-hairline">
      <div className="p-6 flex items-center gap-3 border-b border-hairline">
        <BookText className="w-5 h-5 text-ink" />
        <span className="font-heading text-xl font-light tracking-tight text-ink">Notes App</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-1 mb-8">
          <Link href="/dashboard">
            <span className={`flex items-center gap-3 px-3 py-2.5 rounded-pill text-sm font-medium transition-colors ${
              router.pathname === '/dashboard' 
                ? 'bg-surface-strong text-ink' 
                : 'text-body hover:bg-surface-strong hover:text-ink'
            }`}>
              <BookText className="w-4 h-4" />
              Semua Catatan
            </span>
          </Link>
          <Link href="/settings">
            <span className={`flex items-center gap-3 px-3 py-2.5 rounded-pill text-sm font-medium transition-colors ${
              router.pathname === '/settings' 
                ? 'bg-surface-strong text-ink' 
                : 'text-body hover:bg-surface-strong hover:text-ink'
            }`}>
              <Settings className="w-4 h-4" />
              Pengaturan
            </span>
          </Link>
          <Link href="/trash">
            <span className={`flex items-center gap-3 px-3 py-2.5 rounded-pill text-sm font-medium transition-colors ${
              router.pathname === '/trash' 
                ? 'bg-surface-strong text-ink' 
                : 'text-body hover:bg-surface-strong hover:text-ink'
            }`}>
              <Trash2 className="w-4 h-4" />
              Sampah
            </span>
          </Link>
        </nav>

        <div className="mb-4">
          <div className="flex items-center justify-between px-3 mb-2">
            <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">
              Folder
            </h3>
            <button onClick={() => setIsCreatingFolder(!isCreatingFolder)} className="text-muted-soft hover:text-ink">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {isCreatingFolder && (
            <form onSubmit={handleCreateFolder} className="px-3 mb-2">
              <input 
                type="text" 
                value={newFolderName}
                onChange={e => setNewFolderName(e.target.value)}
                placeholder="Nama folder baru..."
                className="w-full bg-surface-card border border-hairline-strong rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ink"
                autoFocus
                onBlur={() => !newFolderName && setIsCreatingFolder(false)}
              />
            </form>
          )}

          <nav className="space-y-0.5">
            {foldersLoading ? (
              <div className="px-3 py-2 text-xs text-muted-soft flex items-center gap-2">
                <Loader2 className="w-3 h-3 animate-spin" /> Memuat...
              </div>
            ) : folders.length === 0 && !isCreatingFolder ? (
              <div className="flex flex-col items-center px-3 py-6 text-center">
                <FolderIcon className="w-8 h-8 text-muted-soft/40 mb-2" />
                <p className="text-xs text-muted-soft">Belum ada folder</p>
                <button 
                  onClick={() => setIsCreatingFolder(true)} 
                  className="text-xs text-ink hover:underline mt-2"
                >
                  Buat folder baru
                </button>
              </div>
            ) : (
              folders.map(folder => renderFolderItem(folder))
            )}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-hairline space-y-2">
        <Button 
          variant="outline" 
          className="w-full justify-start text-body border-hairline-strong bg-transparent"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {mounted && theme === 'dark' ? (
            <><Sun className="w-4 h-4 mr-3" /> Terang</>
          ) : (
            <><Moon className="w-4 h-4 mr-3" /> Gelap</>
          )}
        </Button>
        <Button 
          variant="outline" 
          className="w-full justify-start border-hairline-strong bg-transparent"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-3" />
          Keluar
        </Button>
      </div>

      <ConfirmDialog
        open={!!deletingFolderId}
        onOpenChange={(open) => { if (!open) setDeletingFolderId(null); }}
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
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-ink/30 z-40 lg:hidden backdrop-blur-sm animate-in fade-in-0 duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Desktop & Mobile */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {sidebarContent}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-canvas border-b border-hairline">
          <div className="flex items-center gap-2">
            <BookText className="w-4 h-4 text-ink" />
            <span className="font-heading text-lg font-light text-ink">Notes App</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-pill text-muted-soft hover:bg-surface-strong"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
