import { z } from 'zod';
import { ALLOWED_IMAGE_TYPES, ALLOWED_VIDEO_TYPES } from '../utils/fileValidator';

const ALLOWED_MIME_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES] as const;

export const NoteCreateSchema = z.object({
  title: z.string().min(1, 'Judul catatan wajib diisi').max(255, 'Judul terlalu panjang'),
  content: z.string().optional(),
  tags: z.array(z.string().min(1).max(50)).optional().default([]),
  folder_id: z.string().uuid('folder_id harus berupa UUID').nullable().optional(),
});

export const NoteUpdateSchema = z.object({
  title: z.string().min(1, 'Judul catatan wajib diisi').max(255, 'Judul terlalu panjang').optional(),
  content: z.string().optional(),
  is_public: z.boolean().optional(),
  public_slug: z.string().max(100).optional().nullable(),
  folder_id: z.string().uuid().nullable().optional(),
  reminder_at: z.string().datetime().nullable().optional(),
});

export const FolderCreateSchema = z.object({
  name: z.string().min(1, 'Nama folder wajib diisi').max(100, 'Nama folder terlalu panjang'),
  parent_id: z.string().uuid('parent_id harus berupa UUID').nullable().optional(),
});

export const AttachmentCreateSchema = z.object({
  note_id: z.string().uuid('note_id harus berupa UUID'),
  file_url: z.string().url('file_url harus URL yang valid'),
  file_type: z.enum(ALLOWED_MIME_TYPES, { message: 'Tipe file tidak didukung' }),
});

export const LoginSchema = z.object({
  email: z.string().trim().email('Format email tidak valid'),
  password: z.string().min(1, 'Kata sandi wajib diisi'),
});

export const RegisterSchema = z.object({
  fullName: z.string().trim().min(1, 'Nama lengkap wajib diisi').max(120, 'Nama maksimal 120 karakter'),
  email: z.string().trim().email('Format email tidak valid'),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter').max(128, 'Kata sandi terlalu panjang'),
});

export const ForgotPasswordSchema = z.object({
  email: z.string().trim().email('Format email tidak valid'),
});

export const ResetPasswordSchema = z.object({
  password: z.string().min(6, 'Kata sandi minimal 6 karakter').max(128, 'Kata sandi terlalu panjang'),
  code: z.string().min(1).optional(),
  accessToken: z.string().min(1).optional(),
  refreshToken: z.string().min(1).optional(),
});

export const ProfileUpdateSchema = z.object({
  fullName: z.string().trim().min(1, 'Nama lengkap wajib diisi').max(120, 'Nama maksimal 120 karakter'),
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Kata sandi saat ini wajib diisi'),
  newPassword: z.string().min(6, 'Kata sandi baru minimal 6 karakter').max(128, 'Kata sandi terlalu panjang'),
});
