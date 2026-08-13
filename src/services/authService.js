import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  onAuthStateChanged 
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from './firebase';

export const authService = {
  register: async (email, password, displayName, role = 'member') => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    
    const userData = {
      uid: userCredential.user.uid,
      email,
      displayName,
      role,
      photoURL: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
    };
    
    await setDoc(doc(db, 'users', userCredential.user.uid), userData);
    return { user: userCredential.user, userData };
  },

  login: async (email, password) => {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    const userData = userDoc.exists() ? userDoc.data() : null;
    
    if (userData && !userData.isActive) {
      await signOut(auth);
      throw new Error('Your account has been deactivated. Please contact an administrator.');
    }
    
    return { user: userCredential.user, userData };
  },

  logout: () => signOut(auth),

  getCurrentUser: () => {
    return new Promise((resolve) => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        unsubscribe();
        if (user) {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const userData = userDoc.exists() ? userDoc.data() : null;
          resolve({ user, userData });
        } else {
          resolve(null);
        }
      });
    });
  },

  updateUserProfile: async (uid, updates) => {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, { ...updates, updatedAt: new Date() });
    const updated = await getDoc(userRef);
    return updated.data();
  },

  getAllUsers: async () => {
    const snapshot = await getDocs(collection(db, 'users'));
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getUsersByRole: async (role) => {
    const q = query(collection(db, 'users'), where('role', '==', role));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getUserById: async (uid) => {
    const userDoc = await getDoc(doc(db, 'users', uid));
    return userDoc.exists() ? { id: userDoc.id, ...userDoc.data() } : null;
  },

  createUserByAdmin: async (email, password, displayName, role) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    
    const userData = {
      uid: userCredential.user.uid,
      email,
      displayName,
      role,
      photoURL: '',
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true,
    };
    
    await setDoc(doc(db, 'users', userCredential.user.uid), userData);
    return { user: userCredential.user, userData };
  },
};