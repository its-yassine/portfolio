/**
 * Returns the public base URL of the website (no trailing slash).
 *
 * Priority:
 * 1. NEXT_PUBLIC_SITE_URL – set this when you add a custom domain.
 * 2. VERCEL_PROJECT_PRODUCTION_URL – provided automatically by Vercel.
 * 3. http://localhost:3000 – used for local development.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
