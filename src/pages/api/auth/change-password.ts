import type { NextApiRequest, NextApiResponse } from 'next';
import { requireAuthWithToken, setAuthCookies } from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { ChangePasswordSchema } from '../../../lib/validations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const auth = await requireAuthWithToken(req, res);
  if (!auth) return;

  const parsed = ChangePasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Input kata sandi tidak valid' });
  }

  const { currentPassword, newPassword } = parsed.data;
  if (currentPassword === newPassword) {
    return res.status(400).json({
      error: 'Kata sandi baru harus berbeda dari kata sandi saat ini.',
    });
  }

  const email = auth.user.email;
  if (!email) {
    return res.status(400).json({ error: 'Akun ini tidak memiliki alamat email terhubung.' });
  }

  try {
    const supabase = createServerSupabaseClient();
    const { data: verifyData, error: verifyError } = await supabase.auth.signInWithPassword({
      email,
      password: currentPassword,
    });

    if (verifyError || !verifyData.session) {
      return res.status(401).json({
        error: 'Kata sandi saat ini tidak cocok.',
      });
    }

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      return res.status(400).json({
        error: updateError.message || 'Gagal mengganti kata sandi.',
      });
    }

    const { data: refreshedSession } = await supabase.auth.getSession();
    const sessionToPersist = refreshedSession.session || verifyData.session;
    setAuthCookies(
      res,
      sessionToPersist.access_token,
      sessionToPersist.refresh_token,
      sessionToPersist.expires_in
    );

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Change password API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat mengganti kata sandi.' });
  }
}
