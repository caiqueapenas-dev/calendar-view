import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCPDA6j7EGle0N0WrTPFlKxmt3LT5UcyWQ",
  authDomain: "instagram-calendar-d4ddf.firebaseapp.com",
  projectId: "instagram-calendar-d4ddf",
  storageBucket: "instagram-calendar-d4ddf.firebasestorage.app",
  messagingSenderId: "81221316917",
  appId: "1:81221316917:web:7c39eff900e6c420905c7c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// Função para garantir autenticação anônima
export const ensureAuth = async () => {
  return new Promise((resolve, reject) => {
    // Verificar se já está autenticado
    if (auth.currentUser) {
      resolve(auth.currentUser);
      return;
    }

    // Se não estiver, fazer login anônimo
    signInAnonymously(auth)
      .then((userCredential) => {
        resolve(userCredential.user);
      })
      .catch((error) => {
        console.error('Erro ao fazer login anônimo:', error);
        reject(error);
      });
  });
};

export { signInAnonymously, onAuthStateChanged };