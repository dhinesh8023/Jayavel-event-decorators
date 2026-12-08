import crypto from 'crypto';
import { initFirebase } from '../config/firebase.js';

const { firebaseReady, auth } = initFirebase();

const getSecret = () =>
  process.env.ADMIN_SESSION_SECRET || 'jayavel_ephemeral_fallback_secret_change_in_env';

export function signAdminToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      role: 'admin',
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 12 // 12h session
    })
  ).toString('base64url');

  const sig = crypto
    .createHmac('sha256', getSecret())
    .update(`${header}.${body}`)
    .digest('base64url');

  return `${header}.${body}.${sig}`;
}

export function verifySignedAdminToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSecret())
    .update(`${header}.${body}`)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) return null;
    if (decoded.role !== 'admin') return null;
    return decoded;
  } catch {
    return null;
  }
}

export async function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please log in as Admin.' });
  }

  // 1. Check backend-signed HMAC session token
  const verifiedLocal = verifySignedAdminToken(token);
  if (verifiedLocal) {
    req.adminUser = verifiedLocal;
    return next();
  }

  // 2. If Firebase Admin is active, verify Firebase ID token & admin custom claim
  if (firebaseReady && auth) {
    try {
      const decoded = await auth.verifyIdToken(token);
      if (decoded.role === 'admin') {
        req.adminUser = decoded;
        return next();
      }
    } catch {
      // Fall through to 401
    }
  }

  return res.status(403).json({ error: 'Invalid or expired admin session.' });
}
