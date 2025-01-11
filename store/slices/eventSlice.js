import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  title: '',
  category: '',
  description: '',
  hashtags: [],
  bannerImage: [],
  eventDates: {
    startDate: '',
    endDate: '',
  },
  isOffline: false,
  isPaid: false,
  contactPhone: '',
  contactEmail: '',
  totalTickets: 0,
  minTicketsPerBooking: 1,
  maxTicketsPerBooking: 1,
  salesDatetime: {
    saleStartDatetime: '',
    saleEndDatetime: '',
  },
  ticketInfo: [],
  eventVenue: {
    name: '',
    streetLine1: '',
    streetLine2: '',
  },
  mapLocation: '',
  city: '',
  eventUrl: '',
  itemsToCarry: [],
  arrangementDetails: [],
  utilities: [],
}

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    setEventData: (state, action) => {
      return { ...state, ...action.payload }
    },
    clearEventData: () => initialState,
  },
})

export const { setEventData, clearEventData } = eventSlice.actions
export default eventSlice.reducer
