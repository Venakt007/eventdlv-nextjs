// redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authAPI from '@/api/auth'

// Initial state for authentication
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  lastChecked: null,
  pendingVerificationEmail: null
}

// Create async thunks for authentication actions
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await authAPI.login(email, password);
      return data; // Only return the user data
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'An error occurred during login' });
    }
  }
)

export const refreshUserToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { getState, rejectWithValue }) => {
    try {
      const { refreshToken } = getState().auth
      const data = await authAPI.refreshToken(refreshToken)
      return data
    } catch (error) {
      return rejectWithValue(error.response.data)
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authAPI.logout()
    } catch (error) {
      return rejectWithValue(error.response?.data)
    }
  }
)

export const signupUser = createAsyncThunk(
  'auth/signup',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authAPI.signup(userData)
      return data
    } catch (error) {
      return rejectWithValue(error.response.data)
    }
  }
)

export const verifyOTP = createAsyncThunk(
  'auth/verifyOTP',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      console.log(email, otp);
      const data = await authAPI.verifyOTP(email, otp)
      console.log(data);
      
      return data
    } catch (error) {
      return rejectWithValue(error.response.data)
    }
  }
)

// Update the fetchUserData action
export const fetchUserData = createAsyncThunk(
  'auth/fetchUserData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authAPI.getUserData();
      return response;
    } catch (error) {
      if (error.response?.status === 401) {
        console.log(error.response?.status);
        
        return rejectWithValue({ message: 'Session expired', clearAuth: true });
      }
      return rejectWithValue(error.response?.data || { message: 'Failed to fetch user data' });
    }
  }
);

// Create the authentication slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthMessage: (state) => {
      state.message = null;
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        console.log(action);
        
        state.loading = false;
        state.user = action.payload;
        if (action.payload.statusCode === 203) {
          state.pendingVerificationEmail = action.payload.data.userEmail;
          state.message = 'User not verified';
          state.error = 203;
        } else {
          state.isAuthenticated = true;
        }
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Login failed';
      })
      .addCase(refreshUserToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.pendingVerificationEmail = null;
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingVerificationEmail = action.payload.email;
        state.error = null;
        state.message = 'Signup successful. Please verify your email.';
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.message = action.payload || 'Signup failed';
      })
      .addCase(verifyOTP.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
        state.refreshToken = action.payload.refreshToken;
        state.isAuthenticated = true;
        state.pendingVerificationEmail = null;
        state.message = 'Email verified successfully';
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'OTP verification failed';
      })
      .addCase(fetchUserData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.lastChecked = Date.now();
      })
      .addCase(fetchUserData.rejected, (state, action) => {        
        state.loading = false;
        state.error = action.payload.message;
        state.lastChecked = Date.now();
      });
  },
})

// Export actions and reducer
export const { clearAuthMessage, logout } = authSlice.actions
export default authSlice.reducer
