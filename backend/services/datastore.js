import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { initFirebase } from '../config/firebase.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUNDLED_STORE_PATH = path.join(__dirname, '..', 'data', 'store.json');
const DATA_DIR = process.env.VERCEL ? '/tmp' : path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, process.env.VERCEL ? 'jayavel-store.json' : 'store.json');

const { firebaseReady, db } = initFirebase();

const DEFAULT_STORE = {
  bookings: [],
  blockedDates: [],
  reviews: [],
  auditLogs: [],
  siteConfig: null
};

async function readLocalStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      blockedDates: Array.isArray(parsed.blockedDates) ? parsed.blockedDates : [],
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
      siteConfig: parsed.siteConfig && typeof parsed.siteConfig === 'object' ? parsed.siteConfig : null
    };
  } catch {
    await fs.writeFile(STORE_PATH, JSON.stringify(DEFAULT_STORE, null, 2), 'utf8');
    return { ...DEFAULT_STORE };
  }
}

async function writeLocalStore(store) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmpPath = `${STORE_PATH}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(store, null, 2), 'utf8');
  await fs.rename(tmpPath, STORE_PATH);
}

export function getStorageMode() {
  return firebaseReady ? 'firestore' : 'local-json';
}

export function generateBookingId() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `JSD-${y}${m}${day}-${suffix}`;
}

export async function listBookings() {
  if (firebaseReady && db) {
    const snap = await db.collection('bookings').orderBy('createdAt', 'desc').get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
  const store = await readLocalStore();
  return [...store.bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getBookingById(id) {
  if (firebaseReady && db) {
    const doc = await db.collection('bookings').doc(id).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  }
  const store = await readLocalStore();
  return store.bookings.find((b) => b.id === id) || null;
}

export async function createBookingRecord(record) {
  if (firebaseReady && db) {
    await db.collection('bookings').doc(record.id).set(record);
    return record;
  }
  const store = await readLocalStore();
  store.bookings.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateBookingRecord(id, patch) {
  if (firebaseReady && db) {
    const ref = db.collection('bookings').doc(id);
    await ref.update(patch);
    const updated = await ref.get();
    return updated.exists ? { id: updated.id, ...updated.data() } : null;
  }
  const store = await readLocalStore();
  const idx = store.bookings.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  store.bookings[idx] = { ...store.bookings[idx], ...patch };
  await writeLocalStore(store);
  return store.bookings[idx];
}

export async function deleteBookingRecord(id) {
  if (firebaseReady && db) {
    await db.collection('bookings').doc(id).delete();
    return true;
  }
  const store = await readLocalStore();
  const before = store.bookings.length;
  store.bookings = store.bookings.filter((b) => b.id !== id);
  if (store.bookings.length === before) return false;
  await writeLocalStore(store);
  return true;
}

export async function listBlockedDates() {
  if (firebaseReady && db) {
    const snap = await db.collection('blockedDates').get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
  const store = await readLocalStore();
  return store.blockedDates;
}

export async function setBlockedDateRecord(dateStr, reason, blocked) {
  if (firebaseReady && db) {
    const ref = db.collection('blockedDates').doc(dateStr);
    if (!blocked) {
      await ref.delete();
      return listBlockedDates();
    }
    await ref.set({ date: dateStr, reason: reason || 'Unavailable', updatedAt: new Date().toISOString() });
    return listBlockedDates();
  }
  const store = await readLocalStore();
  store.blockedDates = store.blockedDates.filter((d) => d.date !== dateStr);
  if (blocked) {
    store.blockedDates.push({
      date: dateStr,
      reason: reason || 'Unavailable',
      updatedAt: new Date().toISOString()
    });
  }
  await writeLocalStore(store);
  return store.blockedDates;
}

export async function appendAuditLog(action, details = {}) {
  const entry = {
    id: `LOG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
    action,
    details,
    timestamp: new Date().toISOString()
  };
  if (firebaseReady && db) {
    await db.collection('auditLogs').doc(entry.id).set(entry);
    return entry;
  }
  const store = await readLocalStore();
  store.auditLogs.unshift(entry);
  store.auditLogs = store.auditLogs.slice(0, 250);
  await writeLocalStore(store);
  return entry;
}

export async function listAuditLogs() {
  if (firebaseReady && db) {
    const snap = await db.collection('auditLogs').orderBy('timestamp', 'desc').limit(100).get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
  const store = await readLocalStore();
  return store.auditLogs;
}

export async function purgeExpiredReviews() {
  const nowMs = Date.now();
  if (firebaseReady && db) {
    const snap = await db.collection('reviews').get();
    const expired = snap.docs.filter((doc) => new Date(doc.data().expiresAt).getTime() <= nowMs);
    if (expired.length > 0) {
      const batch = db.batch();
      expired.forEach((doc) => batch.delete(doc.ref));
      await batch.commit();
    }
    return expired.length;
  }
  const store = await readLocalStore();
  const active = store.reviews.filter((r) => new Date(r.expiresAt).getTime() > nowMs);
  const removedCount = store.reviews.length - active.length;
  if (removedCount > 0) {
    store.reviews = active;
    await writeLocalStore(store);
  }
  return removedCount;
}

export async function listActiveReviews() {
  await purgeExpiredReviews();
  if (firebaseReady && db) {
    const snap = await db.collection('reviews').orderBy('createdAt', 'desc').get();
    return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  }
  const store = await readLocalStore();
  return [...store.reviews].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createReviewRecord(review) {
  if (firebaseReady && db) {
    await db.collection('reviews').doc(review.id).set(review);
    return review;
  }
  const store = await readLocalStore();
  store.reviews.unshift(review);
  await writeLocalStore(store);
  return review;
}

export async function deleteReviewRecord(id) {
  if (firebaseReady && db) {
    await db.collection('reviews').doc(id).delete();
    return true;
  }
  const store = await readLocalStore();
  const before = store.reviews.length;
  store.reviews = store.reviews.filter((r) => r.id !== id);
  if (store.reviews.length === before) return false;
  await writeLocalStore(store);
  return true;
}

export async function getSiteConfigRecord() {
  if (firebaseReady && db) {
    const doc = await db.collection('settings').doc('siteConfig').get();
    return doc.exists ? doc.data() : null;
  }
  const store = await readLocalStore();
  return store.siteConfig || null;
}

export async function saveSiteConfigRecord(config) {
  const payload = {
    ...config,
    updatedAt: new Date().toISOString()
  };
  if (firebaseReady && db) {
    await db.collection('settings').doc('siteConfig').set(payload);
    return payload;
  }
  const store = await readLocalStore();
  store.siteConfig = payload;
  await writeLocalStore(store);
  return payload;
}
