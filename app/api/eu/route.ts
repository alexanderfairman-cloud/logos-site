// GET /api/eu   is this visitor in the EU (or Iceland, Liechtenstein, Norway)?
//
// The footer asks once, so the "Purchase withdrawal form" link shows only to EU
// visitors (Alex, 18 December 2026) while every page stays static. Read from the
// country Vercel reports; no country (local development) means not EU.
// The same list as logos-coach-os lib/withdrawals/rules.ts.

const EU = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR',
  'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK',
  'SI', 'ES', 'SE',
  'IS', 'LI', 'NO',
])

export const dynamic = 'force-dynamic'

export function GET(req: Request) {
  const country = req.headers.get('x-vercel-ip-country')?.toUpperCase() ?? ''
  return Response.json({ eu: EU.has(country) }, { headers: { 'cache-control': 'private, no-store' } })
}
