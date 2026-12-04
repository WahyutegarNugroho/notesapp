import type { NextApiRequest, NextApiResponse } from 'next';
import {
  ACCESS_COOKIE,
  clearAuthCookies,
  enforceRateLimit,
  getCookies,
} from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res)) {
    return;
  }

  try {
    const cookies = getCookies(req);
    const token = cookies[ACCESS_COOKIE];
    if (token) {
      const supabase = createServerSupabaseClient(token);
      await supabase.auth.signOut().catch(() => {});
    }
  } finally {
    clearAuthCookies(res);
  }

  return res.status(200).json({ ok: true });
}
