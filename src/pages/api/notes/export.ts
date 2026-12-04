import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuth } from '../../../lib/apiAuth';
import { prisma } from '../../../lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const user = await requireAuth(req, res);
  if (!user) return;

  try {
    const [folders, notes] = await Promise.all([
      prisma.folder.findMany({
        where: { user_id: user.id },
        orderBy: { created_at: 'asc' },
        select: {
          id: true,
          name: true,
          parent_id: true,
          created_at: true,
          updated_at: true,
        },
      }),
      prisma.note.findMany({
        where: { user_id: user.id, deleted_at: null },
        orderBy: { updated_at: 'desc' },
        include: {
          attachments: {
            select: {
              id: true,
              file_url: true,
              file_type: true,
              created_at: true,
            },
          },
          note_tags: {
            include: {
              tag: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
      }),
    ]);

    const exportPayload = {
      exportedAt: new Date().toISOString(),
      account: {
        email: user.email ?? null,
        fullName:
          typeof user.user_metadata?.full_name === 'string'
            ? user.user_metadata.full_name
            : null,
      },
      folders: folders.map((f) => ({
        ...f,
        created_at: f.created_at.toISOString(),
        updated_at: f.updated_at.toISOString(),
      })),
      notes: notes.map((n) => ({
        id: n.id,
        title: n.title,
        content: n.content,
        folder_id: n.folder_id,
        is_public: n.is_public,
        public_slug: n.public_slug,
        reminder_at: n.reminder_at ? n.reminder_at.toISOString() : null,
        created_at: n.created_at.toISOString(),
        updated_at: n.updated_at.toISOString(),
        tags: n.note_tags.map((nt) => nt.tag.name),
        attachments: n.attachments.map((att) => ({
          id: att.id,
          file_url: att.file_url,
          file_type: att.file_type,
          created_at: att.created_at.toISOString(),
        })),
      })),
    };

    const dateStamp = new Date().toISOString().slice(0, 10);
    res.setHeader('Cache-Control', 'no-store, private');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="mynotes-backup-${dateStamp}.json"`
    );

    return res.status(200).send(JSON.stringify(exportPayload, null, 2));
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Internal Server Error';
    return res.status(500).json({ error: msg });
  }
}
