import { FirebaseApp, getApps, initializeApp } from "firebase/app";
import { addDoc, collection, Firestore, getFirestore } from "firebase/firestore";
import APP_CONFIG from "../config/app-config";
import { HistoryItem } from "./history-store";

const PLACEHOLDER_MARKERS = ["[FROM", "template"];

export const isFirebaseConfigured = () => {
  const values = [
    APP_CONFIG.FIREBASE_API_KEY,
    APP_CONFIG.FIREBASE_AUTH_DOMAIN,
    APP_CONFIG.FIREBASE_PROJECT_ID,
    APP_CONFIG.FIREBASE_APP_ID,
  ];

  return values.every(
    (value) => value && !PLACEHOLDER_MARKERS.some((marker) => value.includes(marker)),
  );
};

let app: FirebaseApp | null = null;
let firestore: Firestore | null = null;

export const getFirebaseApp = () => {
  if (!isFirebaseConfigured()) return null;
  if (app) return app;

  app =
    getApps()[0] ??
    initializeApp({
      apiKey: APP_CONFIG.FIREBASE_API_KEY,
      authDomain: APP_CONFIG.FIREBASE_AUTH_DOMAIN,
      projectId: APP_CONFIG.FIREBASE_PROJECT_ID,
      storageBucket: APP_CONFIG.FIREBASE_STORAGE_BUCKET,
      messagingSenderId: APP_CONFIG.FIREBASE_MESSAGING_SENDER_ID,
      appId: APP_CONFIG.FIREBASE_APP_ID,
      measurementId: APP_CONFIG.FIREBASE_MEASUREMENT_ID,
    });

  return app;
};

export const getAppFirestore = () => {
  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) return null;
  firestore ??= getFirestore(firebaseApp);
  return firestore;
};

export const saveGenerationToFirestore = async (item: HistoryItem) => {
  const db = getAppFirestore();
  if (!db) return;
  await addDoc(collection(db, "generations"), item);
};

