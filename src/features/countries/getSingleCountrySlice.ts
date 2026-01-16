import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import { Data, Root } from "@/types/singleCityTypes";

// Async thunk for fetching packages
export const fetchSingleCountry = createAsyncThunk(
  "countries/fetchPackage",
  async (id: string) => {
    const response = await api.get<Root>(`/countries/${id}`);
    
    return response.data;
  }
);

// Initial state
const initialState: Data = {
  data: null ,
  loading: false,
  error: "",
};

// Packages slice
const getSingleCountrySlice = createSlice({
  name: "getSingleCountry",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleCountry.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleCountry.fulfilled, (state, action) => {
        state.data = action.payload.data;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchSingleCountry.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch packages";
      });
  },
});

export default getSingleCountrySlice.reducer;
