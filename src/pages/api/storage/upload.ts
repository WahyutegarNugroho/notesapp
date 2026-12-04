import crypto from 'crypto';
import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuthWithToken } from '../../../lib/apiAuth';
import { validateUploadRequestSize } from '../../../lib/serverFileValidator';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { validateFileSignature } from '../../../lib/fileSignature';
import {
  ALLOWED_IMAGE_TYPES,
  ALLOWED_VIDEO_TYPES,
  MAX_FILE_SIZE_BYTES,
} from '../../../utils/fileValidator';

export const config = {
  api: {
    bodyParser: false,
  },
};

const ALLOWED_MIME_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_VIDEO_TYPES];

const MIME_TO_EXTENSION: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
};

const MAX_MULTIPART_OVERHEAD_BYTES = 256 * 1024;

async function readLimitedRequestBody(req: NextApiRequest, maxBytes: number): Promise<Buffer> {
  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const bufferChunk = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += bufferChunk.length;
    if (totalBytes > maxBytes) {
      throw new Error('PAYLOAD_TOO_LARGE');
    }
    chunks.push(bufferChunk);
  }

  return Buffer.concat(chunks);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const auth = await requireAuthWithToken(req, res);
  if (!auth) return;

  try {
    validateUploadRequestSize(req);
  } catch (sizeErr: unknown) {
    const msg =
      sizeErr instanceof Error ? sizeErr.message : 'Ukuran file terlalu besar. Maksimal 10MB.';
    return res.status(413).json({ error: msg });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.toLowerCase().startsWith('multipart/form-data')) {
    return res.status(400).json({ error: 'Content-Type harus multipart/form-data' });
  }

  try {
    const rawBody = await readLimitedRequestBody(
      req,
      MAX_FILE_SIZE_BYTES + MAX_MULTIPART_OVERHEAD_BYTES
    );

    const formData = await new Response(new Uint8Array(rawBody), {
      headers: { 'content-type': contentType },
    }).formData();

    const fileEntry = formData.get('file');
    const rawNoteId = formData.get('noteId');
    const rawOriginalType = formData.get('originalType');

    if (!(fileEntry instanceof File)) {
      return res.status(400).json({ error: 'File wajib dilampirkan' });
    }

    if (fileEntry.size === 0) {
      return res.status(400).json({ error: 'File tidak boleh kosong' });
    }

    if (fileEntry.size > MAX_FILE_SIZE_BYTES) {
      return res.status(413).json({ error: 'Ukuran file terlalu besar. Maksimal 10MB.' });
    }

    const mimeType = fileEntry.type;
    if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
      return res.status(400).json({
        error: 'Tipe file tidak didukung. Harap unggah JPG, PNG, WebP, MP4, atau WebM.',
      });
    }

    const fileExt = MIME_TO_EXTENSION[mimeType];
    const safeNoteId =
      (typeof rawNoteId === 'string' ? rawNoteId : 'draft')
        .replace(/[^a-zA-Z0-9_-]/g, '')
        .slice(0, 64) || 'draft';

    const randomName = crypto.randomBytes(16).toString('hex');
    const filePath = `${auth.user.id}/${safeNoteId}/${randomName}.${fileExt}`;

    const fileBuffer = Buffer.from(await fileEntry.arrayBuffer());
    if (!validateFileSignature(fileBuffer, mimeType)) {
      return res.status(400).json({
        error: 'Isi file tidak sesuai dengan format gambar atau video yang diizinkan.',
      });
    }

    const storageClient = createServerSupabaseClient(auth.accessToken);

    const { error: uploadError } = await storageClient.storage
      .from('attachments')
      .upload(filePath, fileBuffer, {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      console.error('Supabase storage upload error:', uploadError);
      return res.status(502).json({ error: uploadError.message || 'Gagal mengunggah file ke storage' });
    }

    const { data: publicUrlData } = storageClient.storage
      .from('attachments')
      .getPublicUrl(filePath);

    const responseType =
      typeof rawOriginalType === 'string' && ALLOWED_MIME_TYPES.includes(rawOriginalType)
        ? rawOriginalType
        : mimeType;

    return res.status(201).json({
      url: publicUrlData.publicUrl,
      type: responseType,
    });
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
      return res.status(413).json({ error: 'Ukuran file terlalu besar. Maksimal 10MB.' });
    }
    console.error('Upload API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan saat mengunggah file.' });
  }
}
