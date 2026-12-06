import crypto from 'node:crypto';
export function createCspHeader() {
  const nonce = crypto.randomBytes(16).toString('base64');
  return { nonce, header: `default-src 'self'; script-src 'self' 'nonce-${nonce}'; object-src 'none'; frame-ancestors 'none'` };
}
