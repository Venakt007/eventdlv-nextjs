import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL + '/api/v1/user'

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

// Wrapper function to handle API calls
export const handleApiCall = async (apiFunction, ...args) => {
  try {
    return await apiFunction(...args)
  } catch (error) {
    console.log(error)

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

// locationService
export const getLocationByCoords = async (lat, lon) => {
  console.log('Location')

  const url = `https://api.opencagedata.com/geocode/v1/json?q=${lat}%2C${lon}&key=eb88828eefe7485a9547b3fa0da61537`

  try {
    const response = await axios.get(url)
    const city = response.data.results[0].components.city

    return city
  } catch (error) {
    console.error('Error fetching location:', error)
    throw error
  }
}
