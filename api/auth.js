import axios from 'axios'
import Cookies from 'js-cookie'

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1/user'

export const login = async (email, password) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`,
      { email, password },
      {
        withCredentials: true, // This is crucial for receiving and sending cookies
      }
    )
    return response.data
  } catch (error) {
    console.log('Login error:', error)
    throw error
  }
}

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

export const logout = async () => {
  try {
    const response = await axios.post(
      `${API_URL}/logout`,
      {},
      {
        withCredentials: true,
      }
    )
    return response.data
  } catch (error) {
    console.error('Logout error:', error)
    throw error
  }
}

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

export const getUserData = async () => {
  try {
    const response = await axios.get(`${API_URL}/userdata`, {
      withCredentials: true,
    })
    console.log('User data fetched successfully')
    console.log(response.data)

    return response.data.data
  } catch (error) {
    console.error('Error fetching user data:', error.message)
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

    const response = await axios.patch(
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
