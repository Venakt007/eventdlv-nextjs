import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  title: '',
  category: '',
  description: '',
  bannerImage: [],
  eventStartDate: '',
  eventEndDate: '',
  isOffline: false,
  contactPhone: '',
  contactEmail: '',
  isPaid: false,
  totalTickets: 0,
  minTicketsPerBooking: 1,
  maxTicketsPerBooking: 1,
  saleStartDatetime: '',
  saleEndDatetime: '',
  ticketInfo: [],
  eventVenue: {
    name: '',
    streetLine1: '',
    streetLine2: '',
  },
  mapLocation: '',
  city: '',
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
