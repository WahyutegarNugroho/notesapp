import type { NextApiRequest, NextApiResponse } from 'next';
import { enforceRateLimit } from '../../../lib/apiAuth';
import { createServerSupabaseClient } from '../../../lib/supabaseServer';
import { ForgotPasswordSchema } from '../../../lib/validations';

function resolveSafeOrigin(req: NextApiRequest): string {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    return configuredSiteUrl.replace(/\/+$/, '');
  }

  const host = req.headers.host || '';
  if (/^[a-zA-Z0-9.-]+(:\d+)?$/.test(host)) {
    const protoHeader = req.headers['x-forwarded-proto'];
    const proto =
      typeof protoHeader === 'string' && (protoHeader === 'http' || protoHeader === 'https')
        ? protoHeader
        : host.startsWith('localhost') || host.startsWith('127.0.0.1')
          ? 'http'
          : 'https';
    return `${proto}://${host}`;
  }

  return 'http://localhost:3000';
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  if (!enforceRateLimit(req, res, true)) {
    return;
  }

  const parsed = ForgotPasswordSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0]?.message || 'Format email tidak valid' });
  }

  try {
    const supabase = createServerSupabaseClient();
    const redirectTo = `${resolveSafeOrigin(req)}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo,
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Forgot password API error:', err);
    return res.status(500).json({ error: 'Terjadi kesalahan server saat mengirim email reset' });
  }
}
