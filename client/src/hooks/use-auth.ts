import { useState, useEffect } from 'react';
import { 
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '@/lib/firebase';
import type { User } from '@shared/schema';

export interface AuthState {
  user: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    firebaseUser: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Try to get user data from Firestore
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          
          let userData: User;
          if (userDoc.exists()) {
            userData = userDoc.data() as User;
          } else {
            // Create minimal user data from Firebase Auth if Firestore fails
            userData = {
              id: firebaseUser.uid,
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || 'Usuário',
              accountType: 'atleta',
              firebaseUid: firebaseUser.uid,
              photoURL: firebaseUser.photoURL,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            
            // Try to save to Firestore but don't fail if it doesn't work
            try {
              await setDoc(doc(db, 'users', firebaseUser.uid), userData);
            } catch (firestoreError) {
              console.warn('Failed to save user to Firestore:', firestoreError);
            }
          }
          
          setState({
            user: userData,
            firebaseUser,
            loading: false,
            error: null,
          });
        } catch (error) {
          // If Firestore fails completely, create user from Firebase Auth
          const userData: User = {
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || 'Usuário',
            accountType: 'atleta',
            firebaseUid: firebaseUser.uid,
            photoURL: firebaseUser.photoURL,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          setState({
            user: userData,
            firebaseUser,
            loading: false,
            error: null,
          });
        }
      } else {
        setState({
          user: null,
          firebaseUser: null,
          loading: false,
          error: null,
        });
      }
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      await signInWithEmailAndPassword(auth, email, password);
      // Authentication state change will be handled by onAuthStateChanged
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      }));
      throw error;
    }
  };

  const loginWithGoogle = async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;

      // Try to check if user exists in Firestore, but don't fail if it doesn't work
      try {
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        
        if (!userDoc.exists()) {
          // Create user document for new Google user
          const userData = {
            id: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || 'Usuário Google',
            accountType: 'atleta' as const,
            firebaseUid: firebaseUser.uid,
            photoURL: firebaseUser.photoURL,
            createdAt: new Date(),
            updatedAt: new Date(),
          };

          try {
            await setDoc(doc(db, 'users', firebaseUser.uid), userData);

            // Initialize user stats
            await setDoc(doc(db, 'userStats', firebaseUser.uid), {
              id: firebaseUser.uid,
              userId: firebaseUser.uid,
              totalWorkouts: '0',
              totalMinutes: '0',
              currentStreak: '0',
              weeklyWorkouts: '0',
              weeklyMinutes: '0',
              weeklyCalories: '0',
              updatedAt: new Date(),
            });
          } catch (firestoreError) {
            console.warn('Failed to save Google user to Firestore:', firestoreError);
          }
        }
      } catch (firestoreError) {
        console.warn('Failed to check user in Firestore:', firestoreError);
      }
      
      // Authentication state change will be handled by onAuthStateChanged
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Google login failed',
      }));
      throw error;
    }
  };

  const signup = async (email: string, password: string, name: string, accountType: 'atleta' | 'personal') => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const firebaseUser = userCredential.user;

      // Update Firebase Auth profile
      await updateProfile(firebaseUser, { displayName: name });

      // Create user document in Firestore (try but don't fail if it doesn't work)
      const userData = {
        id: firebaseUser.uid,
        email,
        name,
        accountType,
        firebaseUid: firebaseUser.uid,
        photoURL: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      try {
        await setDoc(doc(db, 'users', firebaseUser.uid), userData);

        // Initialize user stats
        await setDoc(doc(db, 'userStats', firebaseUser.uid), {
          id: firebaseUser.uid,
          userId: firebaseUser.uid,
          totalWorkouts: '0',
          totalMinutes: '0',
          currentStreak: '0',
          weeklyWorkouts: '0',
          weeklyMinutes: '0',
          weeklyCalories: '0',
          updatedAt: new Date(),
        });
      } catch (firestoreError) {
        console.warn('Failed to save user data to Firestore:', firestoreError);
        // Continue anyway - the user will be created from Firebase Auth
      }

      // The onAuthStateChanged will handle the user state update
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Signup failed',
      }));
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: error instanceof Error ? error.message : 'Logout failed',
      }));
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error) {
      throw error;
    }
  };

  const updateUserProfile = async (updates: Partial<Pick<User, 'name' | 'accountType' | 'photoURL'>>) => {
    if (!state.user || !state.firebaseUser) {
      throw new Error('User not authenticated');
    }

    try {
      setState(prev => ({ ...prev, loading: true, error: null }));

      // Update Firestore document
      await updateDoc(doc(db, 'users', state.firebaseUser.uid), {
        ...updates,
        updatedAt: new Date(),
      });

      // Update Firebase Auth profile if name or photo changed
      if (updates.name || updates.photoURL) {
        await updateProfile(state.firebaseUser, {
          displayName: updates.name || state.firebaseUser.displayName,
          photoURL: updates.photoURL || state.firebaseUser.photoURL,
        });
      }

      // Update local state
      setState(prev => ({
        ...prev,
        user: prev.user ? { ...prev.user, ...updates } : null,
        loading: false,
      }));

    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Profile update failed',
      }));
      throw error;
    }
  };

  return {
    ...state,
    login,
    loginWithGoogle,
    signup,
    logout,
    resetPassword,
    updateUserProfile,
  };
}
