import React, { useState, useSyncExternalStore } from 'react';
import Head from 'next/head';
import { format } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { TapeStrip } from '../components/features/LandingArtwork';
import { PAPER_ACCENTS, useThemePalette } from '../contexts/ThemePaletteContext';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch } from '../utils/apiFetch';
import { Label } from '../components/ui/label';
import { useTheme } from 'next-themes';
import {
  BookText,
  Check,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Monitor,
  Moon,
  OctagonX,
  Plus,
  Sun,
  User,
} from 'lucide-react';
import { toast } from 'sonner';

const DISPLAY_MODES = [
  {
    id: 'light',
    label: 'Mode Terang',
    description: 'Latar kertas ivory hangat untuk penggunaan siang hari.',
    icon: Sun,
  },
  {
    id: 'dark',
    label: 'Mode Gelap',
    description: 'Latar gelap redup yang nyaman untuk ruangan minim cahaya.',
    icon: Moon,
  },
  {
    id: 'system',
    label: 'Ikuti Sistem',
    description: 'Menyesuaikan otomatis dengan pengaturan perangkat Anda.',
    icon: Monitor,
  },
] as const;

const SETTINGS_INPUT_CLASS =
  'h-11 w-full min-w-0 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] px-3.5 py-2 text-base sm:text-sm text-[#1A202C] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] outline-none transition-colors focus-visible:border-[#1A202C] dark:focus-visible:border-[#F1F5F9] focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] disabled:cursor-not-allowed disabled:opacity-65';

function SettingsPasswordInput({
  className = '',
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={showPassword ? 'text' : 'password'}
        className={`${SETTINGS_INPUT_CLASS} pr-12 ${className}`}
      />
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        aria-pressed={showPassword}
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[#4A5568] dark:text-[#CBD5E1] hover:text-[#1A202C] dark:hover:text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9]"
      >
        {showPassword ? (
          <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { palette, setPalette } = useThemePalette();
  const { user, refreshSession } = useAuth();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const serverFullName =
    typeof user?.user_metadata?.full_name === 'string'
      ? user.user_metadata.full_name
      : '';
  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const fullNameValue = nameDraft !== null ? nameDraft : serverFullName;
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [isExportingBackup, setIsExportingBackup] = useState(false);

  const activeMode = mounted ? theme ?? 'system' : 'system';
  const activeAccent = PAPER_ACCENTS.find((item) => item.id === palette) ?? PAPER_ACCENTS[0];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    const trimmedName = fullNameValue.trim();
    if (!trimmedName) {
      setProfileError('Nama lengkap wajib diisi.');
      return;
    }

    setIsSavingProfile(true);
    try {
      await apiFetch('/api/auth/profile', {
        method: 'PUT',
        body: JSON.stringify({ fullName: trimmedName }),
      });
      await refreshSession();
      setNameDraft(null);
      toast.success('Profil akun berhasil diperbarui.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memperbarui profil.';
      setProfileError(msg);
      toast.error(msg);
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (!currentPassword) {
      setPasswordError('Kata sandi saat ini wajib diisi.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('Kata sandi baru harus terdiri dari minimal 6 karakter.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }
    if (currentPassword === newPassword) {
      setPasswordError('Kata sandi baru harus berbeda dari kata sandi saat ini.');
      return;
    }

    setIsSavingPassword(true);
    try {
      await apiFetch('/api/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      toast.success('Kata sandi berhasil diperbarui.');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mengganti kata sandi.';
      setPasswordError(msg);
      toast.error(msg);
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleExportBackup = async () => {
    setIsExportingBackup(true);
    try {
      const response = await fetch('/api/notes/export', {
        method: 'GET',
        credentials: 'include',
      });
      if (!response.ok) {
        let errorMsg = 'Gagal mengunduh cadangan catatan.';
        try {
          const data = await response.json();
          errorMsg = data.error || errorMsg;
        } catch {
          // Ignore invalid JSON error payload
        }
        throw new Error(errorMsg);
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mynotes-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success('Cadangan catatan (.json) berhasil diunduh.');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Gagal mengunduh cadangan.');
    } finally {
      setIsExportingBackup(false);
    }
  };

  return (
    <DashboardLayout>
      <Head>
        <title>Pengaturan | MyNotes</title>
        <meta httpEquiv="content-language" content="id" />
      </Head>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Page Header */}
        <div className="pb-5 border-b border-[#1A202C]/10 dark:border-[#94A3B8]/20">
          <h1 className="text-[1.75rem] font-bold tracking-[-0.025em] leading-[1.15] text-[#1A202C] dark:text-[#F1F5F9]">
            Pengaturan Akun &amp; Tampilan
          </h1>
          <p className="mt-1.5 text-[15px] text-[#4A5568] dark:text-[#CBD5E1]">
            Kelola profil akun, keamanan kata sandi, cadangan data, dan tampilan ruang kerja Anda.
          </p>
        </div>

        {/* Section 1: Account Profile */}
        <section
          aria-labelledby="heading-account-profile"
          className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-lg border-[1.5px] border-[#1A202C] bg-[#B0DEF7] flex items-center justify-center text-[#1A202C]"
              >
                <User className="w-4 h-4" />
              </span>
              <div>
                <h2
                  id="heading-account-profile"
                  className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9]"
                >
                  Profil Akun
                </h2>
                <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                  Perbarui nama tampilan yang terhubung dengan akun Anda.
                </p>
              </div>
            </div>
            {user?.created_at && (
              <span className="rounded-full border border-[#1A202C]/20 dark:border-[#94A3B8]/30 bg-[#FFFBF4] dark:bg-[#1B1F2A] px-3 py-1 text-xs font-semibold text-[#4A5568] dark:text-[#CBD5E1] tabular-nums">
                Bergabung{' '}
                {format(new Date(user.created_at), 'd MMMM yyyy', { locale: idLocale })}
              </span>
            )}
          </div>

          {profileError && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/40 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#B91C1C]"
            >
              <OctagonX className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{profileError}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-email"
                  className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
                >
                  Email Akun
                </Label>
                <input
                  id="profile-email"
                  type="email"
                  value={user?.email ?? ''}
                  disabled
                  readOnly
                  className={SETTINGS_INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="profile-full-name"
                  className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
                >
                  Nama Lengkap
                </Label>
                <input
                  id="profile-full-name"
                  type="text"
                  maxLength={120}
                  value={fullNameValue}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder="Nama lengkap Anda..."
                  className={SETTINGS_INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSavingProfile}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)] active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {isSavingProfile && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{isSavingProfile ? 'Menyimpan...' : 'Simpan Profil'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Section 2: Security & Password */}
        <section
          aria-labelledby="heading-account-password"
          className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)]"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-lg border-[1.5px] border-[#1A202C] bg-[#FCE68B] flex items-center justify-center text-[#1A202C]"
            >
              <KeyRound className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="heading-account-password"
                className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9]"
              >
                Ganti Kata Sandi
              </h2>
              <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                Masukkan kata sandi saat ini untuk memverifikasi perubahan kata sandi baru.
              </p>
            </div>
          </div>

          {passwordError && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-xl border border-[#B91C1C]/40 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#B91C1C]"
            >
              <OctagonX className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{passwordError}</span>
            </div>
          )}

          <form onSubmit={handleChangePassword} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="current-password"
                className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
              >
                Kata sandi saat ini
              </Label>
              <SettingsPasswordInput
                id="current-password"
                autoComplete="current-password"
                placeholder="Masukkan kata sandi saat ini"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label
                  htmlFor="new-password"
                  className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
                >
                  Kata sandi baru
                </Label>
                <SettingsPasswordInput
                  id="new-password"
                  autoComplete="new-password"
                  placeholder="Minimal 6 karakter"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="confirm-new-password"
                  className="text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9]"
                >
                  Konfirmasi kata sandi baru
                </Label>
                <SettingsPasswordInput
                  id="confirm-new-password"
                  autoComplete="new-password"
                  placeholder="Ulangi kata sandi baru"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSavingPassword}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] bg-[#FCE68B] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[#F7DC6F] active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                {isSavingPassword && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{isSavingPassword ? 'Memperbarui...' : 'Perbarui Kata Sandi'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* Section 3: Backup Data */}
        <section
          aria-labelledby="heading-data-backup"
          className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h2
              id="heading-data-backup"
              className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9]"
            >
              Cadangan Data Catatan
            </h2>
            <p className="mt-1 text-sm text-[#4A5568] dark:text-[#CBD5E1]">
              Unduh seluruh catatan aktif, struktur folder, tag, dan tautan lampiran Anda dalam satu file JSON.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportBackup}
            disabled={isExportingBackup}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] text-sm font-semibold text-[#1A202C] dark:text-[#F1F5F9] shadow-[0_2px_0_#1A202C] dark:shadow-[0_2px_0_rgba(0,0,0,0.4)] hover:bg-[#D4F0DA] hover:text-[#1A202C] active:translate-y-px disabled:opacity-60 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0"
          >
            {isExportingBackup ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isExportingBackup ? 'Menyiapkan...' : 'Unduh Cadangan (.json)'}</span>
          </button>
        </section>

        {/* Section 4: Display Mode */}
        <section
          aria-labelledby="heading-display-mode"
          className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)]"
        >
          <h2
            id="heading-display-mode"
            className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9] mb-1.5"
          >
            Mode Tampilan
          </h2>
          <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] mb-5">
            Pilihan ini berlaku untuk seluruh halaman ruang kerja Anda.
          </p>

          <div
            role="radiogroup"
            aria-labelledby="heading-display-mode"
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {DISPLAY_MODES.map((mode) => {
              const Icon = mode.icon;
              const isSelected = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setTheme(mode.id);
                    toast.success(`${mode.label} diaktifkan`);
                  }}
                  className={`flex flex-col items-start text-left min-h-[44px] rounded-xl border-[1.5px] p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] ${
                    isSelected
                      ? 'border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] shadow-[0_3px_0_#1A202C]'
                      : 'border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#1B1F2A] text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] dark:hover:border-[#F1F5F9]'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-2 mb-2.5">
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-lg border-[1.5px] flex items-center justify-center ${
                        isSelected
                          ? 'border-[#1A202C] bg-white text-[#1A202C]'
                          : 'border-[#1A202C]/25 dark:border-[#94A3B8]/40 bg-white dark:bg-[#232836] text-[#1A202C] dark:text-[#F1F5F9]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1A202C] text-white">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className="text-base font-bold">{mode.label}</span>
                  <span
                    className={`mt-1 text-sm leading-snug ${
                      isSelected ? 'text-[#334155]' : 'text-[#4A5568] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {mode.description}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 5: Paper & Sticky-Note Accent */}
        <section
          aria-labelledby="heading-accent-color"
          className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-white dark:bg-[#232836] p-6 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)]"
        >
          <h2
            id="heading-accent-color"
            className="text-lg font-bold text-[#1A202C] dark:text-[#F1F5F9] mb-1.5"
          >
            Warna Aksen Sticky Note
          </h2>
          <p className="text-sm text-[#4A5568] dark:text-[#CBD5E1] mb-5">
            Mengubah warna tombol utama, penanda menu aktif, dan tombol format aktif di editor.
          </p>

          <div
            role="radiogroup"
            aria-labelledby="heading-accent-color"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {PAPER_ACCENTS.map((accent) => {
              const isSelected = palette === accent.id;
              return (
                <button
                  key={accent.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setPalette(accent.id);
                    toast.success(`Warna aksen ${accent.name} diterapkan`);
                  }}
                  className={`flex flex-col items-start text-left min-h-[44px] rounded-xl border-[1.5px] p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A202C] dark:focus-visible:ring-[#F1F5F9] ${
                    isSelected
                      ? 'border-[#1A202C] bg-[#FFFBF4] dark:bg-[#1B1F2A] shadow-[0_3px_0_#1A202C] dark:border-[#F1F5F9]'
                      : 'border-[#64748B] dark:border-[#94A3B8] bg-[#FFFBF4]/60 dark:bg-[#1B1F2A]/60 hover:border-[#1A202C] dark:hover:border-[#F1F5F9]'
                  }`}
                >
                  <div className="w-full flex items-center justify-between gap-2 mb-3">
                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-xl border-[1.5px] border-[#1A202C] shadow-[0_2px_0_#1A202C]"
                      style={{ backgroundColor: accent.color }}
                    />
                    {isSelected && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#1A202C] text-white">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <span className="text-base font-bold text-[#1A202C] dark:text-[#F1F5F9]">
                    {accent.name}
                  </span>
                  <span className="mt-0.5 text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                    {accent.note}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 6: Live Component Preview */}
        <section aria-labelledby="heading-preview">
          <h2
            id="heading-preview"
            className="text-sm font-bold uppercase tracking-wider text-[#4A5568] dark:text-[#CBD5E1] mb-3"
          >
            Pratinjau Komponen ({activeAccent.name})
          </h2>
          <div className="relative rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#F3F5F9] dark:bg-[#1B1F2A] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_5px_0_rgba(26,32,44,0.08)] dark:shadow-[0_5px_0_rgba(0,0,0,0.35)]">
            <TapeStrip />
            <div className="flex items-center gap-3">
              <div
                aria-hidden="true"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border-[1.5px] border-[#1A202C] text-sm font-semibold text-[#1A202C] shadow-[0_2px_0_#1A202C]"
                style={{ backgroundColor: activeAccent.color }}
              >
                <BookText className="w-4 h-4" />
                <span>Semua Catatan</span>
              </div>
              <span className="text-sm text-[#4A5568] dark:text-[#CBD5E1]">
                Menu aktif di sidebar
              </span>
            </div>

            <div
              aria-hidden="true"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#1A202C] text-base font-semibold text-[#1A202C] shadow-[0_3px_0_#1A202C]"
              style={{ backgroundColor: activeAccent.color }}
            >
              <Plus className="w-5 h-5" />
              <span>Catatan Baru</span>
            </div>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
