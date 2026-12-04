import type { NextApiRequest, NextApiResponse } from 'next';
import {
  ACCESS_COOKIE,
  enforceRateLimit,
  getCookies,
  REFRESH_COOKIE,
  serializeAuthUser,
  setAuthCookies,
} from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { ResetPasswordSchema } from '../../../lib/validations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res, true)) {
    return;
  }

  const parsed = ResetPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Input kata sandi tidak valid' });
  }

  const { password, code, accessToken, refreshToken } = parsed.data;

  try {
    const supabase = createServerSupabaseClient();

    if (code) {
      const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
      if (exchangeError) {
        return res.status(400).json({
          error: 'Tautan reset kata sandi tidak valid atau telah kedaluwarsa.',
        });
      }
    } else if (accessToken && refreshToken) {
      const { error: sessionError } = await supabase.auth.setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      });
      if (sessionError) {
        return res.status(401).json({
          error: 'Sesi reset kata sandi tidak valid atau telah kedaluwarsa.',
        });
      }
    } else {
      const cookies = getCookies(req);
      const cookieAccess = cookies[ACCESS_COOKIE];
      const cookieRefresh = cookies[REFRESH_COOKIE];

      if (cookieAccess && cookieRefresh) {
        const { error: cookieSessionError } = await supabase.auth.setSession({
          access_token: cookieAccess,
          refresh_token: cookieRefresh,
        });
        if (cookieSessionError) {
          return res.status(401).json({
            error: 'Sesi reset kata sandi tidak valid atau telah kedaluwarsa.',
          });
        }
      } else {
        return res.status(401).json({
          error: 'Sesi pemulihan tidak ditemukan. Silakan buka ulang tautan dari email Anda.',
        });
      }
    }

    const { data: updateData, error: updateError } = await supabase.auth.updateUser({
      password,
    });

    if (updateError || !updateData.user) {
      return res.status(400).json({
        error: updateError?.message || 'Gagal memperbarui kata sandi.',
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

    return res.status(200).json({
      ok: true,
      user: serializeAuthUser(updateData.user),
    });
  } catch (err) {
    console.error('Reset password API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat mereset kata sandi' });
  }
}
