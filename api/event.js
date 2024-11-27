import axios from 'axios'
import { handleApiCall } from './apiUtils'

const API_URL = process.env.NEXT_PUBLIC_API_URL + '/api/v1/event'

//-----------------------------Public Apis-------------------------------------

// All Events (Published/not Disabled)
export const getAllPublishedEvents = async (filters) => {
  const queryParams = new URLSearchParams(filters).toString()

  return await handleApiCall(async () => {
    const response = await axios.get(
      `${API_URL}/allPublishedEvents?${queryParams}`,
      {
        withCredentials: true,
      }
    )

    return response.data.data
  })
}

// Get Event By Id
export const getEventById = async (id) => {
  try {
    const response = await axios.post(`${API_URL}/eventById/${id}`)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

// Get Event By Hashtag
export const getEventByTag = async (hashtag) => {
  try {
    const response = await axios.post(`${API_URL}/hashtag/${hashtag}`)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

// Get Event By OrganiserId
export const getEventByOrgId = async (organiserId) => {
  try {
    const response = await axios.post(`${API_URL}/orgEvents/${organiserId}`)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

// --------------------------Secured API's---------------------------------
