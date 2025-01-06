// redux/slices/authSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import * as authAPI from '@/api/auth'

// Initial state for authentication
const initialState = {
  user: null,
  statusCode: null,
  isAuthenticated: false,
  isRouting: false,
  loading: false,
  error: null,
  globalMessage: null,
  statusCode: null,
  message: null,
  pendingVerificationEmail: null,
  currentLoading: true,
}

// Create async thunks for authentication actions
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await authAPI.login(email, password)
      return data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'An error occurred during login' }
      )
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

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      const data = await authAPI.logout()
      console.log(data)

      return data
    } catch (error) {
      console.log(error)

      return rejectWithValue(error.response?.data)
    }
  }
)

export const verifyOTP = createAsyncThunk(
  'auth/verifyOTP',
  async ({ email, otp }, { rejectWithValue }) => {
    try {
      const data = await authAPI.verifyOTP(email, otp)
      return data
    } catch (error) {
      return rejectWithValue(error.response.data)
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
        error.response.data || { message: 'Failed to send OTP' }
      )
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
        return rejectWithValue({
          message: error.response.data.message,
          clearAuth: true,
        })
      }
      return rejectWithValue(
        error.response?.data || {
          message: 'Failed to fetch user data',
          clearAuth: true,
        }
      )
    }
  }
)

// New async thunk for changing the avatar
export const changeAvatar = createAsyncThunk(
  'auth/changeAvatar',
  async ({ file }, { dispatch, rejectWithValue }) => {
    try {
      const data = await authAPI.changeAvtar({ file })
      // Dispatch fetchUserData to get updated user info
      dispatch(fetchUserData())
      return data
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: 'Failed to change avatar' }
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
      state.globalMessage = null
      state.error = null
      state.statusCode = null
    },
    routingDone: (state) => {
      state.isRouting = true
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.pendingVerificationEmail = null
    },
    updateLikedEvents: (state, action) => {
      state.user.likedEvent = action.payload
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
        state.loading = false
        state.user = action.payload.data.user
        state.message = action.payload.message || 'Login successful'
        if (action.payload.statusCode === 203) {
          state.pendingVerificationEmail = action.payload.data.userEmail
          state.error = action.payload.statusCode
          state.statusCode = action.payload.statusCode
        } else {
          state.isAuthenticated = true
          state.statusCode = action.payload.statusCode
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.globalMessage = action.payload.message
        state.user = null
        state.statusCode = action.payload.statusCode
        state.isAuthenticated = false
        state.pendingVerificationEmail = null
      })
      .addCase(logoutUser.rejected, (state, action) => {
        if (
          action.payload.statusCode === 406 ||
          action.payload.statusCode === 401 ||
          action.payload.statusCode === 403
        ) {
          state.statusCode = 202
          state.globalMessage = 'Logout Successfully'
          state.user = null
          state.isAuthenticated = false
          state.pendingVerificationEmail = null
        }
      })
      .addCase(signupUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.pendingVerificationEmail = action.payload.data.email
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message
        state.loading = false
      })
      .addCase(signupUser.rejected, (state, action) => {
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
        if (!state.isAuthenticated) {
          state.currentLoading = true
        }
      })
      .addCase(fetchUserData.fulfilled, (state, action) => {
        state.currentLoading = false
        state.user = action.payload
        state.isAuthenticated = true
      })
      .addCase(fetchUserData.rejected, (state, action) => {
        console.log(action.payload)
        if (action.payload.statusCode === 401) {
          state.globalMessage = action.payload.message
        }
        state.globalMessage = action.payload.message
        state.message = action.payload.message
        state.currentLoading = false
        state.isAuthenticated = false
        state.user = null
      })
      .addCase(sendOtp.pending, (state) => {
        state.loading = true
      })
      .addCase(sendOtp.fulfilled, (state, action) => {
        state.loading = false
        state.message = action.payload.message
        state.statusCode = action.payload.statusCode
        state.pendingVerificationEmail = action.payload.email
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false
        state.statusCode = action.payload.statusCode
        state.message = action.payload.message || 'Failed to Send OTP'
      })
      .addCase(changeAvatar.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(changeAvatar.fulfilled, (state, action) => {
        console.log(action.payload)

        state.loading = false
        state.message = action.payload.message || 'Avatar changed successfully'
      })
      .addCase(changeAvatar.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.message = action.payload.message || 'Failed to change avatar'
      })
  },
})

export const { clearAuthMessage, logout, routingDone, updateLikedEvents } =
  authSlice.actions
export default authSlice.reducer
