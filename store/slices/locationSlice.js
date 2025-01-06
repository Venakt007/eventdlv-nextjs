import { getLocationByCoords } from '@/api/apiUtils'
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Async thunk to fetch location by coordinates
export const fetchLocationByCoords = createAsyncThunk(
  'location/fetchLocationByCoords',
  async ({ lat, lon }) => {
    const location = await getLocationByCoords(lat, lon)
    return location
  }
)
// redux/slices/locationSlice.js
const locationSlice = createSlice({
  name: 'location',
  initialState: {
    location: 'Pune',
    status: 'idle',
    error: null,
  },
  reducers: {
    setLocation(state, action) {
      state.location = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLocationByCoords.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchLocationByCoords.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.location = action.payload
      })
      .addCase(fetchLocationByCoords.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { setLocation } = locationSlice.actions
export default locationSlice.reducer
