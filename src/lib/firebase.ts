import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { FirebaseStorage, getStorage } from 'firebase/storage';
import { Analytics, getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const REQUIRED_ENV_KEYS: Array<keyof FirebaseOptions> = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
];

function validateFirebaseConfig(config: FirebaseOptions): void {
  const missing = REQUIRED_ENV_KEYS.filter((key) => !config[key]);
  if (missing.length > 0) {
    throw new Error(
      `[Firebase] Missing required configuration keys in .env.local: ${missing.join(', ')}`
    );
  }
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;
let analyticsInstance: Analytics | null = null;
let initializationError: Error | null = null;

try {
  validateFirebaseConfig(firebaseConfig);

  // Singleton pattern: reuse existing Firebase app instance across HMR reloads
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} catch (err) {
  initializationError = err instanceof Error ? err : new Error(String(err));
  console.error('[Firebase] Initialization failed:', initializationError.message);
}

/**
 * Lazily initializes Firebase Analytics only in supported browser environments.
 */
export async function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (!app || analyticsInstance) return analyticsInstance;
  try {
    const supported = await isSupported();
    if (supported) {
      analyticsInstance = getAnalytics(app);
    }
  } catch (err) {
    console.warn('[Firebase] Analytics unavailable in this environment:', err);
  }
  return analyticsInstance;
}

export { app, auth, db, storage, initializationError };
