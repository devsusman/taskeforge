import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  serverTimestamp,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { db } from './firebase';

const projectsRef = collection(db, 'projects');

export const projectService = {
  createProject: async (projectData) => {
    const docRef = await addDoc(projectsRef, {
      ...projectData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      progress: 0,
      completedTasks: 0,
      totalTasks: 0,
    });
    return { id: docRef.id, ...projectData };
  },

  updateProject: async (projectId, updates) => {
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, { ...updates, updatedAt: serverTimestamp() });
    const updated = await getDoc(projectRef);
    return { id: updated.id, ...updated.data() };
  },

  deleteProject: async (projectId) => {
    await deleteDoc(doc(db, 'projects', projectId));
    return projectId;
  },

  getProjectById: async (projectId) => {
    const projectDoc = await getDoc(doc(db, 'projects', projectId));
    return projectDoc.exists() ? { id: projectDoc.id, ...projectDoc.data() } : null;
  },

  getAllProjects: async () => {
    const q = query(projectsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getProjectsByManager: async (managerId) => {
    const q = query(projectsRef, where('managerId', '==', managerId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getProjectsByMember: async (memberId) => {
    const q = query(projectsRef, where('memberIds', 'array-contains', memberId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  addMemberToProject: async (projectId, memberId) => {
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      memberIds: arrayUnion(memberId),
      updatedAt: serverTimestamp(),
    });
  },

  removeMemberFromProject: async (projectId, memberId) => {
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      memberIds: arrayRemove(memberId),
      updatedAt: serverTimestamp(),
    });
  },

  updateProjectProgress: async (projectId) => {
    const tasksQuery = query(collection(db, 'tasks'), where('projectId', '==', projectId));
    const tasksSnapshot = await getDocs(tasksQuery);
    const tasks = tasksSnapshot.docs.map(doc => doc.data());
    
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      totalTasks,
      completedTasks,
      progress,
      updatedAt: serverTimestamp(),
    });
  },
};