import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../../services/authService';
import { doc, setDoc, getFirestore } from 'firebase/firestore';
import { db } from '../../services/firebase';
import toast from 'react-hot-toast';

// Helper to extract serializable user data
const serializeUser = (firebaseUser) => {
  if (!firebaseUser) return null;
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email,
    displayName: firebaseUser.displayName,
    photoURL: firebaseUser.photoURL,
    emailVerified: firebaseUser.emailVerified,
  };
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const result = await authService.login(email, password);
      
      // If Firestore doc is missing (registered before rules fix), create it
      if (!result.userData && result.user) {
        const userData = {
          uid: result.user.uid,
          email: result.user.email,
          displayName: result.user.displayName || 'User',
          role: 'member',
          photoURL: '',
          createdAt: new Date(),
          updatedAt: new Date(),
          isActive: true,
        };
        await setDoc(doc(db, 'users', result.user.uid), userData);
        return { user: serializeUser(result.user), userData };
      }
      
      return { user: serializeUser(result.user), userData: result.userData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ email, password, displayName, role }, { rejectWithValue }) => {
    try {
      const result = await authService.register(email, password, displayName, role);
      return { user: serializeUser(result.user), userData: result.userData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const checkAuth = createAsyncThunk(
  'auth/check',
  async (_, { rejectWithValue }) => {
    try {
      const result = await authService.getCurrentUser();
      if (!result) return null;
      return { user: serializeUser(result.user), userData: result.userData };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async () => {
    await authService.logout();
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    userData: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.userData = action.payload.userData;
      state.isAuthenticated = true;
    },
    clearUser: (state) => {
      state.user = null;
      state.userData = null;
      state.isAuthenticated = false;
    },
    updateUserData: (state, action) => {
      state.userData = { ...state.userData, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.userData = action.payload.userData;
        state.isAuthenticated = true;
        toast.success('Welcome back!');
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload || 'Login failed');
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.userData = action.payload.userData;
        state.isAuthenticated = true;
        toast.success('Account created successfully!');
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        toast.error(action.payload || 'Registration failed');
      })
      .addCase(checkAuth.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) {
          state.user = action.payload.user;
          state.userData = action.payload.userData;
          state.isAuthenticated = true;
        }
      })
      .addCase(checkAuth.rejected, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.userData = null;
        state.isAuthenticated = false;
        toast.success('Logged out successfully');
      });
  },
});

export const { setUser, clearUser, updateUserData } = authSlice.actions;
export default authSlice.reducer;