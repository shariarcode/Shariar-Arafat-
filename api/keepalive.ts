import type { VercelRequest, VercelResponse } from '@vercel/node';

// Supabase free plan pauses a project after ~7 days of low database
// activity. Vercel Cron calls this endpoint daily (see vercel.json
// "crons"), and it makes a real database query so the project stays
// active and the website never goes down for inactivity.
const SITE_URL = 'https://shariar-arafat-portfolio.vercel.app/';
const FALLBACK_SUPABASE_URL = 'https://wwsmtyiriukvyzbaikma.supabase.co';

async function extractAnonKeyFromBundle(): Promise<string | null> {
  const html = await (await fetch(SITE_URL)).text();
  const bundles = Array.from(
    new Set(
      Array.from(html.matchAll(/(?:src|href)="([^"]+\.js)"/g)).map((m) => m[1]),
    ),
  );
  for (const b of bundles) {
    const url = b.startsWith('http')
      ? b
      : new URL(b, SITE_URL).toString();
    try {
      const js = await (await fetch(url)).text();
      const publishable = js.match(/sb_publishable_[A-Za-z0-9_-]+/);
      if (publishable) return publishable[0];
      const jwt = js.match(/eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/);
      if (jwt) return jwt[0];
    } catch {
      // try next bundle
    }
  }
  return null;
}

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  try {
    const supabaseUrl =
      process.env.VITE_SUPABASE_URL ||
      process.env.SUPABASE_URL ||
      FALLBACK_SUPABASE_URL;
    const anonKey =
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      (await extractAnonKeyFromBundle());

    if (!anonKey) {
      return res.status(500).json({ ok: false, error: 'anon key not found' });
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/settings?select=*&limit=1`,
      {
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
      },
    );

    if (!response.ok) {
      return res
        .status(502)
        .json({ ok: false, supabaseStatus: response.status });
    }

    return res.status(200).json({
      ok: true,
      supabaseStatus: response.status,
      at: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : 'unknown error',
    });
  }
}
