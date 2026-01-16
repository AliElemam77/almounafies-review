import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import { SingleHotelData, Root, Data } from "@/types/singleHotelTypes";

// Async thunk for fetching packages
export const fetchSingleHotel = createAsyncThunk(
  "hotels/fetchPackage",
  async (id: string) => {
    const response = await api.get<Root>(`/hotels/${id}`);
    // 
    return response.data.data;
  }
);

// Initial state
const initialState: Data = {
  data: {} as SingleHotelData,
  loading: false,
  error: "",
};

// Packages slice
const getOneHotelSlice = createSlice({
  name: "getOneHotel",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleHotel.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleHotel.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchSingleHotel.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch packages";
      });
  },
});

export default getOneHotelSlice.reducer;
