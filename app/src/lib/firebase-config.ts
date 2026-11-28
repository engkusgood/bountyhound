// BountyHound — Firebase web config (from Vite environment variables).
//
// Values come from `.env` (local dev / build machine) — NEVER commit `.env`
// (see app/.gitignore). The deployed build reads the same variables at
// build time. Until the variables are set, the app runs in a
// clearly-labelled "Firebase config not set yet" state: AI calls throw a
// visible "config missing" error and never return invented data.
//
// Firebase web config values are public by design (they identify the
// project; access is enforced by App Check + Firestore rules + API-key
// restrictions in Google Cloud Console), but no secret (API key for a
// private service, token, private key) belongs here.

function envOrPlaceholder(name: string, placeholder: string): string {
  const v = (import.meta.env as Record<string, string | undefined>)[name];
  return v !== undefined && v.trim() !== '' ? v : placeholder;
}

export const firebaseConfig = {
  apiKey: envOrPlaceholder('VITE_FIREBASE_API_KEY', 'YOUR_API_KEY'),
  authDomain: envOrPlaceholder(
    'VITE_FIREBASE_AUTH_DOMAIN',
    'YOUR_AUTH_DOMAIN',
  ),
  projectId: envOrPlaceholder('VITE_FIREBASE_PROJECT_ID', 'YOUR_PROJECT_ID'),
  storageBucket: envOrPlaceholder(
    'VITE_FIREBASE_STORAGE_BUCKET',
    'YOUR_STORAGE_BUCKET',
  ),
  messagingSenderId: envOrPlaceholder(
    'VITE_FIREBASE_MESSAGING_SENDER_ID',
    'YOUR_MESSAGING_SENDER_ID',
  ),
  appId: envOrPlaceholder('VITE_FIREBASE_APP_ID', 'YOUR_APP_ID'),
};

/** True once the real Firebase console config has been provided via .env. */
export const isFirebaseConfigured =
  firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
  firebaseConfig.projectId !== 'YOUR_PROJECT_ID' &&
  firebaseConfig.appId !== 'YOUR_APP_ID';

export const CONFIG_MISSING_ERROR =
  'Firebase config missing: copy app/.env.example to app/.env and fill it with the real web app config from the Firebase console (see app/README.md).';

// reCAPTCHA Enterprise site key for App Check (production). Placeholder
// until the App Check setup in the Firebase console provides one.
// Local dev uses the App Check debug provider instead (see firebase.ts),
// so this value is not needed to run locally.
export const recaptchaEnterpriseSiteKey = envOrPlaceholder(
  'VITE_RECAPTCHA_ENTERPRISE_SITE_KEY',
  'YOUR_RECAPTCHA_ENTERPRISE_SITE_KEY',
);
