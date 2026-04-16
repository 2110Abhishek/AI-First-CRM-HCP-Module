import { configureStore } from '@reduxjs/toolkit'
import interactionReducer from './interactionSlice'
import hcpReducer from './hcpSlice'

export const store = configureStore({
  reducer: {
    interactions: interactionReducer,
    hcps: hcpReducer,
  },
})
