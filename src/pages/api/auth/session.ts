import type { NextApiRequest, NextApiResponse } from 'next';
import {
  enforceRateLimit,
  resolveSessionUser,
  serializeAuthUser,
} from '../../../lib/apiAuth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res)) {
    return;
  }

  res.setHeader('Cache-Control', 'no-store, private');

  try {
    const resolved = await resolveSessionUser(req, res);
    if (!resolved) {
      return res.status(200).json({ user: null });
    }

    return res.status(200).json({ user: serializeAuthUser(resolved.user) });
  } catch (err) {
    console.error('Session API error:', err);
    return res.status(200).json({ user: null });
  }
}
