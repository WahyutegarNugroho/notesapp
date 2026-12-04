import type { NextApiRequest, NextApiResponse } from 'next';
import { enforceRateLimit, serializeAuthUser, setAuthCookies } from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { RegisterSchema } from '../../../lib/validations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res, true)) {
    return;
  }

  const parsed = RegisterSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Input pendaftaran tidak valid' });
  }

  try {
    const supabase = createServerSupabaseClient();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.fullName,
        },
      },
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    if (data.session && data.user) {
      setAuthCookies(
        res,
        data.session.access_token,
        data.session.refresh_token,
        data.session.expires_in
      );
      return res.status(201).json({
        sessionCreated: true,
        user: serializeAuthUser(data.user),
      });
    }

    return res.status(201).json({
      sessionCreated: false,
      user: data.user ? serializeAuthUser(data.user) : null,
    });
  } catch (err) {
    console.error('Register API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat mendaftar' });
  }
}
