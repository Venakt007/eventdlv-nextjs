import axios from "axios"
import { handleApiCall } from "./apiUtils"
import { base64ToFile, transformEventData } from "@/utils/shared"

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api/v1/event"

//-----------------------Public Apis------------------------------

// All Events (Published/not Disabled)
export const getAllPublishedEvents = async (filters) => {
  const queryParams = new URLSearchParams(filters).toString()
  const response = await axios.get(`${API_URL}/getevents?${queryParams}`, {
    withCredentials: true,
  })
  return response.data
}

// Get Event By Id
export const getEventById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/getevents?id=${id}`, {
      withCredentials: true,
    })
    return response.data.data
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

// ---------------------Secured API's--------------------------

// CreateEvent
export const createEvent = async (data) => {
  const transformedData = transformEventData(data)

  console.log(transformedData)

  const formData = new FormData()
  Object.keys(transformedData).forEach((key) => {
    if (Array.isArray(transformedData[key])) {
      if (
        transformedData[key] === "arrangementDetails" ||
        transformedData[key] === "itemsToCarry" ||
        transformedData[key] === "utilities"
      ) {
        formData.append(key, transformedData[key])
      } else {
        formData.append(key, JSON.stringify(transformedData[key]))
      }
    } else if (
      typeof transformedData[key] === "object" &&
      transformedData[key] !== null
    ) {
      formData.append(key, JSON.stringify(transformedData[key]))
    } else {
      formData.append(key, transformedData[key])
    }
  })

  console.log(formData)

  const storedImage = localStorage.getItem("bannerImage")
  if (!storedImage) {
    alert("No image in local storage!")
    return
  }
  const imageFile = base64ToFile(storedImage, "uploaded-image.png")
  formData.append("bannerImage", imageFile)

  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }

  return await handleApiCall(async () => {
    const response = await axios.post(`${API_URL}/createEvent`, formData, {
      withCredentials: true,
      ...config,
    })
    return response.data
  })
}

// Like an event
export const likeEvent = async (eventId) => {
  return await handleApiCall(async () => {
    const response = await axios.put(
      `${API_URL}/like/${eventId}`,
      {},
      {
        withCredentials: true,
      }
    )
    return response.data
  })
}

export const getAllPublishedEventByOrgId = async (id) => {
  const queryParams = new URLSearchParams(id).toString()
  return await handleApiCall(async () => {
    const response = await axios.get(`${API_URL}/getevents?${queryParams}`, {
      withCredentials: true,
    })
    return {
      events: response.data.data.events,
      totalEvents: response.data.data.totalEvents,
      currentPage: response.data.data.currentPage,
      totalPages: response.data.data.totalPages,
    }
  })
}
