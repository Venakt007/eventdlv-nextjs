// Convert Base64 to File
export const base64ToFile = (base64String, fileName) => {
  const arr = base64String.split(',')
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
    title: data.title || 'Untitled Event',
    description: data.description || 'No description provided.',
    category: data.category || 'general',
    eventStartDate: data.eventStartDate
      ? new Date(data.eventStartDate).toISOString()
      : null,
    eventEndDate: data.eventEndDate
      ? new Date(data.eventEndDate).toISOString()
      : null,
    isOffline: data.isOffline ?? true,
    contactPhone: data.contactPhone || '',
    contactEmail: data.contactEmail || '',
    hashtags: Array.isArray(data.eventHashtags)
      ? data.eventHashtags.map((hashtag) => hashtag.value.trim())
      : [],
    isPaid: data.isPaid ?? false,
    totalTickets: data.totalTickets || 0,
    minTicketsPerBooking: data.minTicketsPerBooking || 1,
    maxTicketsPerBooking: data.maxTicketsPerBooking || 10,
    saleStartDatetime: data.saleStartDatetime
      ? new Date(data.saleStartDatetime).toISOString()
      : null,
    saleEndDatetime: data.saleEndDatetime
      ? new Date(data.saleEndDatetime).toISOString()
      : null,
    ticketInfo: data.ticketInfo ? JSON.stringify(data.ticketInfo) : '[]',
    eventVenue: data.eventVenue,
    mapLocation: data.mapLocation || '',
    city: data.city || '',
    itemsToCarry: Array.isArray(data.itemsToCarry)
      ? data.itemsToCarry
      : typeof data.itemsToCarry === 'string'
      ? data.itemsToCarry.split(',').map((item) => item.trim())
      : [],
    arrangementDetails: Array.isArray(data.arrangementDetails)
      ? data.arrangementDetails
      : typeof data.arrangementDetails === 'string'
      ? data.arrangementDetails.split(',').map((detail) => detail.trim())
      : [],
    utilities: Array.isArray(data.utilities)
      ? data.utilities
      : typeof data.utilities === 'string'
      ? data.utilities.split(',').map((utility) => utility.trim())
      : [],
  }
}
