import type { NextApiRequest, NextApiResponse } from 'next';
import type { User } from '@supabase/supabase-js';
import {
  ACCESS_COOKIE,
  getCookies,
  REFRESH_COOKIE,
  requireAuthWithToken,
  serializeAuthUser,
  setAuthCookies,
} from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { ProfileUpdateSchema } from '../../../lib/validations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT' && req.method !== 'PATCH') {
    res.setHeader('Allow', ['PUT', 'PATCH']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const auth = await requireAuthWithToken(req, res);
  if (!auth) return;

  const parsed = ProfileUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Nama lengkap tidak valid' });
  }

  const fullName = parsed.data.fullName;

  try {
    const cookies = getCookies(req);
    const cookieAccess = cookies[ACCESS_COOKIE] || auth.accessToken;
    const cookieRefresh = cookies[REFRESH_COOKIE];

    if (cookieAccess && cookieRefresh) {
      const supabase = createServerSupabaseClient();
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: cookieAccess,
        refresh_token: cookieRefresh,
      });

      if (!sessionError) {
        const { data: updateData, error: updateError } = await supabase.auth.updateUser({
          data: { full_name: fullName },
        });

        if (updateError || !updateData.user) {
          return res.status(400).json({
            error: updateError?.message || 'Gagal memperbarui profil.',
          });
        }

        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData.session) {
          setAuthCookies(
            res,
            sessionData.session.access_token,
            sessionData.session.refresh_token,
            sessionData.session.expires_in
          );
        }

        return res.status(200).json({ user: serializeAuthUser(updateData.user) });
      }
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseAnonKey) {
      return res.status(500).json({ error: 'Konfigurasi autentikasi server belum lengkap.' });
    }

    const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${auth.accessToken}`,
      },
      body: JSON.stringify({ data: { full_name: fullName } }),
    });

    const body = (await response.json().catch(() => null)) as (User & { msg?: string; error?: string }) | null;
    if (!response.ok || !body) {
      return res.status(response.status || 400).json({
        error: body?.msg || body?.error || 'Gagal memperbarui profil.',
      });
    }

    return res.status(200).json({ user: serializeAuthUser(body) });
  } catch (err) {
    console.error('Profile update API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat memperbarui profil.' });
  }
}
