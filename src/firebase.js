import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
	apiKey: 'AIzaSyCoODZmon-XLKCdz1JHCiG90XbfUM5uN-c',
	authDomain: 'pashusahayak-d8db5.firebaseapp.com',
	projectId: 'pashusahayak-d8db5',
	storageBucket: 'pashusahayak-d8db5.firebasestorage.app',
	messagingSenderId: '538947987269',
	appId: '1:538947987269:web:1b7ffde363f428f1be002c',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();


