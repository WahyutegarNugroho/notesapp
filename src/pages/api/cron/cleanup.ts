import crypto from 'crypto';
import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../../lib/prisma';
import { supabase } from '../../../services/supabase';
import { extractStoragePathFromUrl, extractStoragePathsFromContent } from '../../../utils/extractUrls';

const MAX_LIST_DEPTH = 3;

async function collectUserStorageFiles(prefix: string, depth = 0): Promise<string[]> {
  if (depth > MAX_LIST_DEPTH) return [];

  const collected: string[] = [];
  let offset = 0;
  const limit = 100;
  let hasMore = true;

  while (hasMore) {
    const { data: entries, error: listError } = await supabase.storage
      .from('attachments')
      .list(prefix, { limit, offset, sortBy: { column: 'name', order: 'asc' } });

    if (listError) {
      console.error(`Error listing storage for prefix ${prefix}:`, listError);
      break;
    }

    if (!entries || entries.length === 0) {
      hasMore = false;
      continue;
    }

    for (const entry of entries) {
      if (entry.name === '.emptyFolderPlaceholder') continue;
      const fullPath = `${prefix}/${entry.name}`;
      if (entry.id === null) {
        const nested = await collectUserStorageFiles(fullPath, depth + 1);
        collected.push(...nested);
      } else {
        collected.push(fullPath);
      }
    }

    offset += entries.length;
    if (entries.length < limit) {
      hasMore = false;
    }
  }

  return collected;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const expectedSecret = process.env.CRON_SECRET;
  if (!expectedSecret) {
    return res.status(500).json({ error: 'CRON_SECRET is not configured' });
  }

  const expectedHeader = `Bearer ${expectedSecret}`;
  const authHeader = req.headers.authorization || '';
  const isAuthorized =
    authHeader.length === expectedHeader.length &&
    crypto.timingSafeEqual(Buffer.from(authHeader), Buffer.from(expectedHeader));

  if (!isAuthorized) {
    return res.status(401).json({ error: 'Unauthorized Cron Trigger' });
  }

  try {
    const allNotes = await prisma.note.findMany({
      select: { id: true, content: true, user_id: true },
    });

    const allAttachments = await prisma.attachment.findMany({
      select: { id: true, file_url: true, note_id: true },
    });

    const dbPaths = new Set(
      allAttachments
        .map((a) => extractStoragePathFromUrl(a.file_url))
        .filter(Boolean) as string[]
    );

    const inlinePaths = new Set<string>();
    for (const note of allNotes) {
      const paths = extractStoragePathsFromContent(note.content);
      for (const p of paths) inlinePaths.add(p);
    }

    const activePaths = new Set([...dbPaths, ...inlinePaths]);
    const userIds = [...new Set(allNotes.map((n) => n.user_id))];

    const storagePaths: string[] = [];
    for (const userId of userIds) {
      const files = await collectUserStorageFiles(userId);
      storagePaths.push(...files);
    }

    const orphanPaths = storagePaths.filter((p) => !activePaths.has(p));

    const deletedPaths: string[] = [];
    if (orphanPaths.length > 0) {
      const batchSize = 100;
      for (let i = 0; i < orphanPaths.length; i += batchSize) {
        const batch = orphanPaths.slice(i, i + batchSize);
        const { error: removeError } = await supabase.storage
          .from('attachments')
          .remove(batch);

        if (removeError) {
          console.error(`Error removing batch starting at index ${i}:`, removeError);
        } else {
          deletedPaths.push(...batch);
        }
      }
    }

    return res.status(200).json({
      success: true,
      totalStorageFiles: storagePaths.length,
      totalActivePaths: activePaths.size,
      orphansFound: orphanPaths.length,
      deletedCount: deletedPaths.length,
      deletedPaths: deletedPaths.slice(0, 20),
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Internal Server Error';
    return res.status(500).json({ error: msg });
  }
}
