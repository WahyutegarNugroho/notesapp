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
    const tags = await prisma.tag.findMany({
      where: {
        user_id: user.id,
        note_tags: {
          some: {
            note: {
              deleted_at: null,
            },
          },
        },
      },
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(200).json({ tags });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Internal Server Error';
    return res.status(500).json({ error: msg });
  }
}
