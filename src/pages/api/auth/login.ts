import type { NextApiRequest, NextApiResponse } from 'next';
import { enforceRateLimit, serializeAuthUser, setAuthCookies } from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { LoginSchema } from '../../../lib/validations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res, true)) {
    return;
  }

  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Input login tidak valid' });
  }

  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.session || !data.user) {
      return res.status(401).json({
        error: error?.message || 'Invalid login credentials',
      });
    }

    setAuthCookies(
      res,
      data.session.access_token,
      data.session.refresh_token,
      data.session.expires_in
    );

    return res.status(200).json({ user: serializeAuthUser(data.user) });
  } catch (err) {
    console.error('Login API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat login' });
  }
}
