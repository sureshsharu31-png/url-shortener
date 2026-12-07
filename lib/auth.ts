// HTTP Basic auth for the single admin who can list and delete links.

export const ADMIN_USER = 'admin';

/** Fails closed: with no ADMIN_PASSWORD set, nobody is an admin. */
export function isAdmin(authorization: string | null): boolean {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !authorization?.startsWith('Basic ')) return false;
  const expected = 'Basic ' + btoa(`${ADMIN_USER}:${password}`);
  if (authorization.length !== expected.length) return false;
  // Compare every character so timing does not reveal how much matched.
  let difference = 0;
  for (let i = 0; i < expected.length; i++) {
    difference |= authorization.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return difference === 0;
}
