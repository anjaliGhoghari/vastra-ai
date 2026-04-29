import admin from 'firebase-admin';
import { logger } from '../utils/logger';
import dotenv from 'dotenv';

// Ensure environment variables are loaded
dotenv.config();

// Initialize Firebase Admin SDK
const initializeFirebase = () => {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length > 0) {
      logger.info('Firebase Admin SDK already initialized');
      return admin.app();
    }

    // For development, use environment variables
    // For production, use service account JSON file
    const serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    };

    // Validate required Firebase configuration
    if (!serviceAccount.projectId || !serviceAccount.privateKey || !serviceAccount.clientEmail) {
      logger.warn('Firebase configuration not found. Authentication endpoints will not work. Please configure Firebase credentials in .env file.');
      logger.warn('See FIREBASE_SETUP.md for instructions.');
      return null;
    }

    // Check for placeholder values
    if (serviceAccount.projectId === 'your-firebase-project-id' || 
        serviceAccount.privateKey === 'your-firebase-private-key' ||
        serviceAccount.clientEmail === 'your-firebase-client-email') {
      logger.warn('Firebase credentials are still set to placeholder values. Please update backend/.env with actual Firebase credentials.');
      logger.warn('See FIREBASE_SETUP.md for instructions.');
      return null;
    }

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });

    logger.info('Firebase Admin SDK initialized successfully');
    return admin.app();
  } catch (error) {
    logger.error('Failed to initialize Firebase Admin SDK', { error });
    logger.warn('Backend will start but authentication endpoints will not work.');
    return null;
  }
};

// Initialize Firebase on module load (non-blocking)
const firebaseApp = initializeFirebase();

export const firebaseAdmin = admin;
export const firebaseAuth = firebaseApp ? admin.auth() : null as any;
export const isFirebaseConfigured = () => firebaseApp !== null;
