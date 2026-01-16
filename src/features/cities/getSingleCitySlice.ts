import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import { City } from "@/types/citiesTypes";

interface SingleCityResponse {
  success: boolean;
  message: string;
  data: City;
}

interface SingleCityState {
  city: City | null;
  loading: boolean;
  error: string | null;
}

// Async thunk for fetching a single city
export const fetchSingleCity = createAsyncThunk(
  "singleCity/fetchSingleCity",
  async (id: string) => {
    const response = await api.get<SingleCityResponse>(`/cities/${id}`);
    return response.data.data;
  }
);

// Initial state
const initialState: SingleCityState = {
  city: null,
  loading: false,
  error: null,
};

// Single city slice
const getSingleCitySlice = createSlice({
  name: "singleCity",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCity: (state) => {
      state.city = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleCity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleCity.fulfilled, (state, action) => {
        state.city = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchSingleCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch city";
      });
  },
});

export const { clearError, clearCity, setLoading } = getSingleCitySlice.actions;
export default getSingleCitySlice.reducer;
