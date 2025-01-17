import axios from "axios"
import { handleApiCall } from "./apiUtils"

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api/v1/org"

// Secure APIs
export const applyOrganiser = async (data) => {
  console.log(data)

  const formData = new FormData()
  Object.keys(data).forEach((key) => {
    if (key === "organiserLogo") {
      formData.append("companyLogo", data[key])
    } else if (key === "socialLinks") {
      const socialLinksArray = Object.entries(data.socialLinks)
        .filter(([platform, url]) => url.trim() !== "")
        .map(([platform, url]) => ({
          platform: platform.charAt(0).toUpperCase() + platform.slice(1),
          url,
        }))
      formData.append("socialLinks", JSON.stringify(socialLinksArray))
    } else {
      formData.append(key, data[key])
    }
  })

  console.log(formData)

  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }

  return await handleApiCall(async () => {
    const response = await axios.post(`${API_URL}/register`, formData, {
      withCredentials: true,
      ...config,
    })
    return response.data
  })
}

// Get All Events By Organiser ID
export const getAllEventByOrgId = async (id, datetype) => {
  return await handleApiCall(async () => {
    const response = await axios.get(
      `${API_URL}/getevents?organiserId=${id}&datetype=${datetype}`,
      {
        withCredentials: true,
      }
    )
    console.log(response)

    return response.data.data.events
  })
}

export const getAllEventByOrgIdPaginated = async (id, page = 1, limit = 10) => {
  return await handleApiCall(async () => {
    const response = await axios.get(
      `${API_URL}/getevents?organiserId=${id}&page=${page}&limit=${limit}`,
      {
        withCredentials: true,
      }
    )
    // console.log(response.data.data);

    return {
      events: response.data.data.events,
      totalEvents: response.data.data.totalEvents,
      currentPage: response.data.data.currentPage,
      totalPages: response.data.data.totalPages,
    }
  })
}

export const getOrganiserById = async (id) => {
  return await handleApiCall(async () => {
    const response = await axios.get(`${API_URL}/getorg?organiserId=${id}`, {
      withCredentials: true,
    })
    return response.data.data
  })
}
