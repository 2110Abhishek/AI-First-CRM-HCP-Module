import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchInteractions = createAsyncThunk(
  'interactions/fetchInteractions',
  async () => {
    const response = await axios.get('/api/interactions')
    return response.data
  }
)

export const logInteraction = createAsyncThunk(
  'interactions/logInteraction',
  async (interactionData) => {
    const response = await axios.post('/api/interactions', interactionData)
    return response.data
  }
)

const interactionSlice = createSlice({
  name: 'interactions',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    addInteractionLocal: (state, action) => {
      state.items.push(action.payload)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInteractions.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchInteractions.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(logInteraction.fulfilled, (state, action) => {
        state.items.push(action.payload)
      })
  },
})

export const { addInteractionLocal } = interactionSlice.actions
export default interactionSlice.reducer
