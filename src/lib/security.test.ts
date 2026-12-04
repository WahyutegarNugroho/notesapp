import { describe, it, expect, vi, afterEach } from 'vitest';
import { sanitizeNoteHtml, isAllowedAttachmentStorageUrl } from './sanitizeHtml';
import { validateFileSignature } from './fileSignature';
import {
  LoginSchema,
  RegisterSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema,
  ProfileUpdateSchema,
  ChangePasswordSchema,
  NoteCreateSchema,
} from './validations';

describe('sanitizeNoteHtml', () => {
  it('preserves Tiptap headings, lists, task items, mentions, links, and images', () => {
    const html =
      '<h1>Judul</h1><p>Teks <strong>tebal</strong> <a href="https://example.com" target="_blank">link</a></p>' +
      '<ul data-type="taskList"><li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked="checked" /><span></span></label><div>Selesai</div></li></ul>' +
      '<span data-type="mention" data-id="abc" data-label="Catatan" class="mention">[[Catatan]]</span>' +
      '<img src="https://vkwpffzftvsqfswkixav.supabase.co/storage/v1/object/public/attachments/u1/img.jpg" alt="Foto" />';

    const clean = sanitizeNoteHtml(html);
    expect(clean).toContain('<h1>Judul</h1>');
    expect(clean).toContain('<strong>tebal</strong>');
    expect(clean).toContain('rel="noopener noreferrer"');
    expect(clean).toContain('data-type="taskList"');
    expect(clean).toContain('type="checkbox"');
    expect(clean).toContain('data-type="mention"');
    expect(clean).toContain('<img src="https://vkwpffzftvsqfswkixav.supabase.co/');
  });

  it('strips script tags, event handlers, javascript URLs, iframes, and non-checkbox inputs', () => {
    const dirty =
      '<script>alert(1)</script>' +
      '<p onclick="alert(2)">Halo</p>' +
      '<img src="x" onerror="alert(3)" />' +
      '<a href="javascript:alert(4)">Klik</a>' +
      '<iframe src="https://evil.test"></iframe>' +
      '<svg onload="alert(5)"></svg>' +
      '<input type="text" value="phish" />';

    const clean = sanitizeNoteHtml(dirty);
    expect(clean).not.toContain('<script');
    expect(clean).not.toContain('alert(');
    expect(clean).not.toContain('onclick');
    expect(clean).not.toContain('onerror');
    expect(clean).not.toContain('javascript:');
    expect(clean).not.toContain('<iframe');
    expect(clean).not.toContain('<svg');
    expect(clean).not.toContain('type="text"');
    expect(clean).toContain('<p>Halo</p>');
  });
});

describe('validateFileSignature', () => {
  it('accepts valid JPEG, PNG, WebP, WebM, and MP4 signatures', () => {
    const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00]);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]);
    const webp = Buffer.from('RIFF\x00\x00\x00\x00WEBP', 'binary');
    const webm = Buffer.from([0x1a, 0x45, 0xdf, 0xa3, 0x01]);
    const mp4 = Buffer.from('\x00\x00\x00\x18ftypmp42', 'binary');

    expect(validateFileSignature(jpeg, 'image/jpeg')).toBe(true);
    expect(validateFileSignature(png, 'image/png')).toBe(true);
    expect(validateFileSignature(webp, 'image/webp')).toBe(true);
    expect(validateFileSignature(webm, 'video/webm')).toBe(true);
    expect(validateFileSignature(mp4, 'video/mp4')).toBe(true);
  });

  it('rejects disguised HTML, SVG, or executable payloads', () => {
    const svg = Buffer.from('<svg onload="alert(1)">');
    const html = Buffer.from('<!DOCTYPE html><html></html>');
    const exe = Buffer.from('MZ\x90\x00\x03\x00\x00\x00', 'binary');

    expect(validateFileSignature(svg, 'image/jpeg')).toBe(false);
    expect(validateFileSignature(html, 'image/png')).toBe(false);
    expect(validateFileSignature(exe, 'video/mp4')).toBe(false);
  });
});

describe('isAllowedAttachmentStorageUrl', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('accepts valid Supabase attachment URLs matching configured project host', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://project123.supabase.co');
    expect(
      isAllowedAttachmentStorageUrl(
        'https://project123.supabase.co/storage/v1/object/public/attachments/user-1/note-1/abc.jpg'
      )
    ).toBe(true);
  });

  it('rejects external URLs, http downgrade, wrong bucket path, and traversal', () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://project123.supabase.co');
    expect(isAllowedAttachmentStorageUrl('https://evil.example.com/payload.jpg')).toBe(false);
    expect(
      isAllowedAttachmentStorageUrl(
        'http://project123.supabase.co/storage/v1/object/public/attachments/user-1/a.jpg'
      )
    ).toBe(false);
    expect(
      isAllowedAttachmentStorageUrl(
        'https://project123.supabase.co/storage/v1/object/public/other/user-1/a.jpg'
      )
    ).toBe(false);
    expect(
      isAllowedAttachmentStorageUrl(
        'https://project123.supabase.co/storage/v1/object/public/attachments/../secret/a.jpg'
      )
    ).toBe(false);
  });
});

describe('Auth Zod schemas', () => {
  it('validates login, register, forgot-password, and reset-password payloads', () => {
    expect(LoginSchema.safeParse({ email: 'user@example.com', password: 'secret' }).success).toBe(true);
    expect(LoginSchema.safeParse({ email: 'bad-email', password: '' }).success).toBe(false);

    expect(
      RegisterSchema.safeParse({ fullName: 'Budi', email: 'budi@example.com', password: 'password123' }).success
    ).toBe(true);
    expect(
      RegisterSchema.safeParse({ fullName: '', email: 'budi@example.com', password: '123' }).success
    ).toBe(false);

    expect(ForgotPasswordSchema.safeParse({ email: 'user@example.com' }).success).toBe(true);
    expect(ResetPasswordSchema.safeParse({ password: 'newpassword1', code: 'abc' }).success).toBe(true);
    expect(ResetPasswordSchema.safeParse({ password: '123' }).success).toBe(false);

    expect(ProfileUpdateSchema.safeParse({ fullName: 'Siti Rahma' }).success).toBe(true);
    expect(ProfileUpdateSchema.safeParse({ fullName: '   ' }).success).toBe(false);

    expect(
      ChangePasswordSchema.safeParse({ currentPassword: 'oldpass', newPassword: 'newpassword1' }).success
    ).toBe(true);
    expect(
      ChangePasswordSchema.safeParse({ currentPassword: '', newPassword: '123' }).success
    ).toBe(false);

    expect(
      NoteCreateSchema.safeParse({
        title: 'Dalam Folder',
        folder_id: '550e8400-e29b-41d4-a716-446655440000',
      }).success
    ).toBe(true);
    expect(NoteCreateSchema.safeParse({ title: 'Bad', folder_id: 'not-a-uuid' }).success).toBe(false);
  });
});
