import type { NextApiRequest, NextApiResponse } from 'next';
import type { User } from '@supabase/supabase-js';
import { createServerSupabaseClient } from './supabaseServer';
import { apiLimiter, authLimiter } from './rateLimiter';

export const ACCESS_COOKIE = 'sb-access-token';
export const REFRESH_COOKIE = 'sb-refresh-token';

const AUTH_PATHS = [
  '/api/login',
  '/api/register',
  '/api/forgot-password',
  '/api/reset-password',
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/forgot-password',
  '/api/auth/reset-password',
  '/api/auth/change-password',
];

export interface AuthSessionContext {
  user: User;
  accessToken: string;
}

export interface AuthUserSummary {
  id: string;
  email: string | null;
  user_metadata: Record<string, unknown>;
  created_at?: string;
}

export function serializeAuthUser(user: User): AuthUserSummary {
  return {
    id: user.id,
    email: user.email ?? null,
    user_metadata: (user.user_metadata as Record<string, unknown>) || {},
    created_at: user.created_at,
  };
}

export function getIp(req: NextApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
  return req.socket?.remoteAddress || '127.0.0.1';
}

export function verifySameOrigin(req: NextApiRequest, res: NextApiResponse): boolean {
  const method = (req.method || 'GET').toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }

  const originHeader = req.headers.origin;
  if (!originHeader) {
    return true;
  }

  let originHost: string;
  try {
    originHost = new URL(originHeader).host;
  } catch {
    res.status(403).json({ error: 'Forbidden: Invalid origin' });
    return false;
  }

  const allowedHosts = new Set<string>();
  const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
  if (typeof requestHost === 'string' && requestHost.trim()) {
    allowedHosts.add(requestHost.split(',')[0].trim());
  }

  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) {
    try {
      allowedHosts.add(new URL(configuredSiteUrl).host);
    } catch {
      // Ignore malformed env URL
    }
  }

  if (allowedHosts.size > 0 && !allowedHosts.has(originHost)) {
    res.status(403).json({ error: 'Forbidden: Cross-origin request blocked' });
    return false;
  }

  return true;
}

export function enforceRateLimit(
  req: NextApiRequest,
  res: NextApiResponse,
  forceAuthLimiter = false
): boolean {
  if (!verifySameOrigin(req, res)) {
    return false;
  }

  const ip = getIp(req);
  const path = req.url || '';
  const isAuthPath = forceAuthLimiter || AUTH_PATHS.some((p) => path.startsWith(p));
  const limiter = isAuthPath ? authLimiter : apiLimiter;
  const { allowed } = limiter(ip);

  if (!allowed) {
    res.status(429).json({ error: 'Too many requests. Silakan coba lagi nanti.' });
    return false;
  }

  return true;
}

export function getCookies(req: NextApiRequest): Record<string, string> {
  const parsed: Record<string, string> = {};
  if (req.cookies) {
    for (const [key, value] of Object.entries(req.cookies)) {
      if (typeof value === 'string') {
        parsed[key] = value;
      }
    }
  }

  const rawCookie = req.headers.cookie;
  if (typeof rawCookie === 'string' && rawCookie.length > 0 && Object.keys(parsed).length === 0) {
    for (const part of rawCookie.split(';')) {
      const idx = part.indexOf('=');
      if (idx === -1) continue;
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      if (key) {
        try {
          parsed[key] = decodeURIComponent(val);
        } catch {
          parsed[key] = val;
        }
      }
    }
  }

  return parsed;
}

function appendSetCookieHeader(res: NextApiResponse, cookiesToAdd: string[]): void {
  const existing = res.getHeader('Set-Cookie');
  const existingList = Array.isArray(existing)
    ? existing.map(String)
    : existing
      ? [String(existing)]
      : [];
  res.setHeader('Set-Cookie', [...existingList, ...cookiesToAdd]);
}

function serializeCookie(name: string, value: string, maxAgeSeconds: number): string {
  const isProd = process.env.NODE_ENV === 'production';
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.max(0, Math.floor(maxAgeSeconds))}`,
  ];
  if (isProd) {
    parts.push('Secure');
  }
  return parts.join('; ');
}

export function setAuthCookies(
  res: NextApiResponse,
  accessToken: string,
  refreshToken: string,
  expiresInSeconds = 3600
): void {
  const accessCookie = serializeCookie(ACCESS_COOKIE, accessToken, expiresInSeconds);
  const refreshCookie = serializeCookie(REFRESH_COOKIE, refreshToken, 60 * 60 * 24 * 30);
  appendSetCookieHeader(res, [accessCookie, refreshCookie]);
}

export function clearAuthCookies(res: NextApiResponse): void {
  const clearedAccess = serializeCookie(ACCESS_COOKIE, '', 0);
  const clearedRefresh = serializeCookie(REFRESH_COOKIE, '', 0);
  appendSetCookieHeader(res, [clearedAccess, clearedRefresh]);
}

export async function resolveSessionUser(
  req: NextApiRequest,
  res: NextApiResponse
): Promise<AuthSessionContext | null> {
  const serverSupabase = createServerSupabaseClient();
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const match = authHeader.match(/^Bearer\s+(.+)$/i);
    if (!match || !match[1]) {
      return null;
    }

    const token = match[1].trim();
    const {
      data: { user },
      error: authError,
    } = await serverSupabase.auth.getUser(token);

    if (authError || !user) {
      return null;
    }

    return { user, accessToken: token };
  }

  const cookies = getCookies(req);
  const accessToken = cookies[ACCESS_COOKIE];
  const refreshToken = cookies[REFRESH_COOKIE];

  if (accessToken) {
    const {
      data: { user },
      error,
    } = await serverSupabase.auth.getUser(accessToken);

    if (!error && user) {
      return { user, accessToken };
    }
  }

  if (refreshToken) {
    const { data, error } = await serverSupabase.auth.refreshSession({
      refresh_token: refreshToken,
    });

    if (!error && data.session && data.user) {
      setAuthCookies(
        res,
        data.session.access_token,
        data.session.refresh_token,
        data.session.expires_in
      );
      return {
        user: data.user,
        accessToken: data.session.access_token,
      };
    }

    clearAuthCookies(res);
  }

  return null;
}

export async function requireAuthWithToken(
  req: NextApiRequest,
  res: NextApiResponse
): Promise<AuthSessionContext | null> {
  if (!enforceRateLimit(req, res)) {
    return null;
  }

  const resolved = await resolveSessionUser(req, res);
  if (!resolved) {
    res.status(401).json({ error: 'Unauthorized' });
    return null;
  }

  return resolved;
}

export async function requireAuth(req: NextApiRequest, res: NextApiResponse): Promise<User | null> {
  const resolved = await requireAuthWithToken(req, res);
  return resolved ? resolved.user : null;
}
