import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import projectsReducer from '../features/projects/projectsSlice';
import tasksReducer from '../features/tasks/tasksSlice';
import notificationsReducer from '../features/notifications/notificationsSlice';
import themeReducer from '../features/theme/themeSlice';
export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    projects: projectsReducer,
    tasks: tasksReducer,
    notifications: notificationsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'auth/login/fulfilled',
          'auth/login/rejected',
          'auth/register/fulfilled',
          'auth/register/rejected',
          'auth/check/fulfilled',
          'auth/check/rejected',
          'auth/setUser',
          'auth/clearUser',
        ],
        ignoredPaths: ['auth.user'],
      },
    }),
});