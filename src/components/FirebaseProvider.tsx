import React, { useEffect, useState, createContext, useContext } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useAuthStore } from '../store';

const FirebaseContext = createContext<{ isReady: boolean }>({ isReady: false });

export const useFirebase = () => useContext(FirebaseContext);

export default function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const { login, logout } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        login(user.email || '', user.displayName || user.email?.split('@')[0] || 'User', user.uid);
      } else {
        logout();
      }
      setIsReady(true);
    });

    return () => unsubscribe();
  }, [login, logout]);

  return (
    <FirebaseContext.Provider value={{ isReady }}>
      {children}
    </FirebaseContext.Provider>
  );
}
