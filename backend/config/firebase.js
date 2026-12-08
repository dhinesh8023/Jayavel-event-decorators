import admin from 'firebase-admin';

let firebaseReady = false;
let db = null;
let auth = null;
let storage = null;

export function initFirebase() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (projectId && clientEmail && privateKey && !admin.apps.length) {
    try {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId,
          clientEmail,
          privateKey: privateKey.replace(/\\n/g, '\n')
        }),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET || undefined
      });
      db = admin.firestore();
      auth = admin.auth();
      storage = admin.storage();
      firebaseReady = true;
    } catch (err) {
      console.error('Firebase initialization failed, falling back to local datastore:', err.message);
    }
  }

  return {
    firebaseReady,
    mode: firebaseReady ? 'firestore' : 'local-json',
    db,
    auth,
    storage
  };
}
