import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchHCPs = createAsyncThunk(
  'hcps/fetchHCPs',
  async () => {
    const response = await axios.get('/api/hcps')
    return response.data
  }
)

const hcpSlice = createSlice({
  name: 'hcps',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHCPs.fulfilled, (state, action) => {
        state.items = action.payload
      })
  },
})

export default hcpSlice.reducer
