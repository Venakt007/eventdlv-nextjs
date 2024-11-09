// redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authAPI from '@/api/auth'

// Initial state for authentication
const initialState = {
  user: null,
  statusCode: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  statusCode: null,
  message: null,
  lastChecked: null,
  pendingVerificationEmail: null,
}

// Create async thunks for authentication actions
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await authAPI.login(email, password)
      console.log(data)

      return data // Only return the user data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'An error occurred during login' }
      )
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
      console.log(email, otp)
      const data = await authAPI.verifyOTP(email, otp)
      console.log(data)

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
      const response = await authAPI.getUserData()
      return response
    } catch (error) {
      if (error.response?.status === 401) {
        return rejectWithValue({ message: 'Session expired', clearAuth: true })
      }
      return rejectWithValue(
        error.response?.data || { message: 'Failed to fetch user data' }
      )
    }
  }
)

export const sendOtp = createAsyncThunk(
  'auth/sendOtp',
  async ({ email }, { rejectWithValue }) => {
    try {
      const data = await authAPI.sendOtp({ email })
      return { ...data, email }
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'Failed to send OTP' }
      )
    }
  }
)

// Create the authentication slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthMessage: (state) => {
      state.message = null
      state.error = null
      state.statusCode = null
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.pendingVerificationEmail = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.statusCode = null
        state.message = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.data.user
        state.message = action.payload.message || 'Login successful'
        if (action.payload.statusCode === 203) {
          console.log(action.payload.data)
          state.pendingVerificationEmail = action.payload.data.userEmail
          state.error = action.payload.statusCode
          state.statusCode = action.payload.statusCode
        } else {
          state.isAuthenticated = true
          state.statusCode = action.payload.statusCode
          state.accessToken = action.payload.accessToken
          state.refreshToken = action.payload.refreshToken
        }
        state.loading = false
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message
        state.loading = false
      })
      .addCase(refreshUserToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.isAuthenticated = false
        state.pendingVerificationEmail = null
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        console.log(action.payload)
        state.pendingVerificationEmail = action.payload.data.email
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message
        state.loading = false
      })
      .addCase(signupUser.rejected, (state, action) => {
        console.log(action.payload)

        state.loading = false
        state.error = action.payload
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message || 'Signup failed'
      })
      .addCase(verifyOTP.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(verifyOTP.fulfilled, (state, action) => {
        console.log(action.payload)
        state.loading = false
        state.user = action.payload.data
        state.isAuthenticated = true
        state.pendingVerificationEmail = null
        state.message = action.payload.message || 'Email verified successfully'
        state.error = null
      })
      .addCase(verifyOTP.rejected, (state, action) => {
        console.log(action.payload.message)
        state.loading = false
        state.error = action.payload.error
        state.message = action.payload.message
      })
      .addCase(fetchUserData.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.user = action.payload
        state.isAuthenticated = true
        state.lastChecked = Date.now()
        state.loading = false
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        console.log('rejected')
        state.loading = false
        state.message = action.payload.message || 'Session Expired'
        state.isAuthenticated = false
        state.lastChecked = Date.now()
        state.user = null
      })
      .addCase(sendOtp.pending, (state) => {
        state.loading = true
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        console.log(action.payload)
        state.loading = false
        state.message = action.payload.message
        state.pendingVerificationEmail = action.payload.email
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message || 'Failed to Send OTP'
      })
  },
})

// Export actions and reducer
export const { clearAuthMessage, logout } = authSlice.actions
export default authSlice.reducer
