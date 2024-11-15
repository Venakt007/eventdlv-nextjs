import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL + '/api/v1/user'

// Login
export const login = async (email, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`,
      { email, password },
      {
        withCredentials: true,
      }
    )
    return response.data
  } catch (error) {
    console.log('Login error:', error)
    throw error
  }
}

// Signup User
export const signup = async (userData) => {
  try {
    const formData = new FormData()
    Object.keys(userData).forEach((key) => {
      if (key === 'avatar') {
        formData.append('avatar', userData[key])
      } else {
        formData.append(key, userData[key])
      }
    })
    const response = await axios.post(`${API_URL}/register`, formData, {
      withCredentials: true,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  } catch (error) {
    console.error('Signup error:', error)
    throw error
  }
}

// Logout User
export const logout = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/logout`,
      {},
      {
        withCredentials: true,
      }
    )
    console.log(logout)

    return response.data
  } catch (error) {
    console.error('Logout error:', error)
    throw error
  }
}

// Verify OTP
export const verifyOTP = async (email, otp) => {
  try {
    const response = await axios.post(
      `${API_URL}/verifyotp`,
      { email, otp },
      {
        withCredentials: true,
      }
    )
    return response.data
  } catch (error) {
    console.error('OTP verification error:', error)
    throw error
  }
}

// Send Otp on Email For Password Reset
export const sendOtp = async ({ email }) => {
  try {
    const response = await axios.post(`${API_URL}/getotp`, { email })
    return response.data
  } catch (error) {
    console.error(error)
    throw error.response.data
  }
}

// Reset Password
export const resetPassword = async ({
  pendingVerificationEmail,
  otp,
  newPassword,
}) => {
  try {
    const email = pendingVerificationEmail
    console.log(email, otp, newPassword)

    const response = await axios.put(
      `${API_URL}/resetpassword`,
      { email, otp, newPassword },
      {
        withCredentials: true,
      }
    )
    return response.data
  } catch (error) {
    console.error('Reset password error:', error)
    throw error
  }
}

// Refresh Token
export const refreshToken = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/refreshtoken`,
      {},
      {
        withCredentials: true,
      }
    )
    return response.data
  } catch (error) {
    console.error('Error refreshing token:', error)
    throw error
  }
}

// ----------------------------------Secured API's--------------------------------------

// Wrapper function to handle API calls
const handleApiCall = async (apiFunction, ...args) => {
  try {
    return await apiFunction(...args)
  } catch (error) {
    if (error.response?.status === 401) {
      try {
        await refreshToken()
        return await apiFunction(...args)
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError)
        throw refreshError
      }
    }
    throw error
  }
}

// Get user data with token refresh logic
export const getUserData = async () => {
  return await handleApiCall(async () => {
    const response = await axios.get(`${API_URL}/userdata`, {
      withCredentials: true,
    })
    return response.data.data
  })
}

// Change password with token refresh logic
export const changePassword = async ({ oldPassword, newPassword }) => {
  return await handleApiCall(async () => {
    const response = await axios.put(
      `${API_URL}/changepassword`,
      { oldPassword, newPassword },
      { withCredentials: true }
    )
    return response.data
  })
}

// Change User Avatar with token refresh logic
export const changeAvtar = async ({ file }) => {
  const formData = new FormData()
  formData.append('avatar', file)

  const config = {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }

  return await handleApiCall(async () => {
    const response = await axios.put(`${API_URL}/changevavtar`, formData, {
      withCredentials: true,
      ...config,
    })
    return response.data
  })
}

// // Get Current User Data
// export const getUserData = async () => {
//   try {
//     const response = await axios.get(`${API_URL}/userdata`, {
//       withCredentials: true,
//     })

//     console.log('User data fetched: ', response)

//     return response.data.data
//   } catch (error) {
//     console.error('Error fetching user data:', error)
//     throw error
//   }
// }

// // Change Password
// export const changePassword = async ({ oldPassword, newPassword }) => {
//   try {
//     const response = await axios.put(
//       `${API_URL}/changepassword`,
//       { oldPassword, newPassword },
//       {
//         withCredentials: true,
//       }
//     )
//     return response.data
//   } catch (error) {
//     console.error('Change password error:', error)
//     throw error
//   }
// }

//----------------------------------------------------------//
