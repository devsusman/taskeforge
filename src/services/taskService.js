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
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

const tasksRef = collection(db, 'tasks');

export const taskService = {
  createTask: async (taskData) => {
    const docRef = await addDoc(tasksRef, {
      ...taskData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      comments: [],
    });
    return { id: docRef.id, ...taskData };
  },

  updateTask: async (taskId, updates) => {
    const taskRef = doc(db, 'tasks', taskId);
    await updateDoc(taskRef, { ...updates, updatedAt: serverTimestamp() });
    const updated = await getDoc(taskRef);
    return { id: updated.id, ...updated.data() };
  },

  deleteTask: async (taskId) => {
    await deleteDoc(doc(db, 'tasks', taskId));
    return taskId;
  },

  getTaskById: async (taskId) => {
    const taskDoc = await getDoc(doc(db, 'tasks', taskId));
    return taskDoc.exists() ? { id: taskDoc.id, ...taskDoc.data() } : null;
  },

  getTasksByProject: async (projectId) => {
    const q = query(tasksRef, where('projectId', '==', projectId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getTasksByAssignee: async (assigneeId) => {
    const q = query(tasksRef, where('assigneeId', '==', assigneeId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  getTasksByProjectAndAssignee: async (projectId, assigneeId) => {
    const q = query(
      tasksRef, 
      where('projectId', '==', projectId),
      where('assigneeId', '==', assigneeId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  updateTaskStatus: async (taskId, status) => {
    const taskRef = doc(db, 'tasks', taskId);
    await updateDoc(taskRef, { 
      status, 
      updatedAt: serverTimestamp(),
      completedAt: status === 'completed' ? serverTimestamp() : null,
    });
    const updated = await getDoc(taskRef);
    return { id: updated.id, ...updated.data() };
  },

  addComment: async (taskId, comment) => {
    const taskRef = doc(db, 'tasks', taskId);
    const taskDoc = await getDoc(taskRef);
    const comments = taskDoc.data().comments || [];
    const newComment = {
      id: Date.now().toString(),
      ...comment,
      createdAt: new Date().toISOString(),
    };
    await updateDoc(taskRef, {
      comments: [...comments, newComment],
      updatedAt: serverTimestamp(),
    });
    return newComment;
  },

  getOverdueTasks: async () => {
    const now = Timestamp.now();
    const q = query(
      tasksRef,
      where('dueDate', '<', now),
      where('status', '!=', 'completed')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },
};