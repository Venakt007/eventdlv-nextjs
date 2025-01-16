// Convert Base64 to File
export const base64ToFile = (base64String, fileName) => {
  const arr = base64String.split(",")
  const mime = arr[0].match(/:(.*?);/)[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return new File([u8arr], fileName, { type: mime })
}

// Trasnform event data for API
export const transformEventData = (data) => {
  return {
    title: data.title || "Untitled Event",
    description: data.description || "No description provided.",
    category: data.category || "general",
    eventStartDate: data.eventDates.startDate
      ? new Date(data.eventDates.startDate).toISOString()
      : null,
    eventEndDate: data.eventDates.endDate
      ? new Date(data.eventDates.endDate).toISOString()
      : null,
    isOffline: data.isOffline ?? true,
    contactPhone: data.contactPhone || "",
    contactEmail: data.contactEmail || "",
    hashtags: Array.isArray(data.hashtags)
      ? [
          ...new Set(
            data.hashtags.map((tag) =>
              tag.toLowerCase().replace(/^#/, "").trim()
            )
          ),
        ]
      : typeof data.hashtags === "string"
      ? [
          ...new Set(
            data.hashtags
              .split(",")
              .map((tag) => tag.toLowerCase().replace(/^#/, "").trim())
          ),
        ]
      : [],
    isPaid: data.isPaid ?? false,
    totalTickets: data.totalTickets || 0,
    minTicketsPerBooking: data.minTicketsPerBooking || 1,
    maxTicketsPerBooking: data.maxTicketsPerBooking || 10,
    saleStartDatetime: data?.salesDatetime?.saleStartDatetime
      ? new Date(data?.salesDatetime?.saleStartDatetime).toISOString()
      : null,
    saleEndDatetime: data?.salesDatetime?.saleEndDatetime
      ? new Date(data.salesDatetime.saleEndDatetime).toISOString()
      : null,
    ticketInfo: data.ticketInfo ? JSON.stringify(data.ticketInfo) : "[]",
    eventVenue: data.eventVenue,
    mapLocation: data?.mapLocation
      ? data?.mapLocation
      : `https://maps.google.com?q=${encodeURIComponent(
          data.eventVenue?.name
        )}`,
    city: data.city || "",
    itemsToCarry: Array.isArray(data.itemsToCarry)
      ? data.itemsToCarry
      : typeof data.itemsToCarry === "string"
      ? data.itemsToCarry.split(",").map((item) => item.trim())
      : [],
    arrangementDetails: Array.isArray(data.arrangementDetails)
      ? data.arrangementDetails
      : typeof data.arrangementDetails === "string"
      ? data.arrangementDetails.split(",").map((detail) => detail.trim())
      : [],
    utilities: Array.isArray(data.utilities)
      ? data.utilities
      : typeof data.utilities === "string"
      ? data.utilities.split(",").map((utility) => utility.trim())
      : [],
  }
}

let usedColors = []

export const getRandomColorClass = () => {
  const colors = [
    "text-red-500",
    "text-blue-500",
    "text-green-500",
    "text-yellow-500",
    "text-purple-500",
    "text-pink-500",
    "text-indigo-500",
    "text-teal-500",
    "text-orange-500",
    "text-gray-500",
    "text-lime-500",
    "text-cyan-500",
  ]

  if (usedColors.length === colors.length) {
    usedColors = []
  }

  let randomColor
  do {
    const randomIndex = Math.floor(Math.random() * colors.length)
    randomColor = colors[randomIndex]
  } while (usedColors.includes(randomColor))

  usedColors.push(randomColor)

  return randomColor
}
