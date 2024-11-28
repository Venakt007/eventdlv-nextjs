import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL + '/api/v1/event'

//-----------------------------Public Apis-------------------------------------

// All Events (Published/not Disabled)
export const getAllPublishedEvents = async (filters) => {
  const queryParams = new URLSearchParams(filters).toString()
  const response = await axios.get(
    `${API_URL}/allPublisedEvents?${queryParams}`,
    {
      withCredentials: true,
    }
  )
  return response.data
}

// Get Event By Id
export const getEventById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/eventById/${id}`, {
      withCredentials: true,
    })
    return response.data.data.event
  } catch (error) {
    console.error(error)
    throw error
  }
}

// Get Event By Hashtag
export const getEventByTag = async (hashtag) => {
  try {
    const response = await axios.get(`${API_URL}/hashtag/${hashtag}`)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

// Get Event By OrganiserId
export const getEventByOrgId = async (organiserId) => {
  try {
    const response = await axios.get(`${API_URL}/orgEvents/${organiserId}`)
    return response.data
  } catch (error) {
    console.error(error)
    throw error
  }
}

// --------------------------Secured API's---------------------------------
