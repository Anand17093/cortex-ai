import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBTQqEjV9qJWp-tkdK3YC6fNSAOIXl9ggQ",
  authDomain: "cortex-ai-a9a67.firebaseapp.com",
  projectId: "cortex-ai-a9a67",
  storageBucket: "cortex-ai-a9a67.firebasestorage.app",
  messagingSenderId: "587927169304",
  appId: "1:587927169304:web:638a2789a5070824b3d66d",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();

export const githubProvider = new GithubAuthProvider();