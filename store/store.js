import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import locationReducer from './slices/locationSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authReducer,
      location: locationReducer,
    },
  })
}

export const store = makeStore()
