import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import { CityTour } from "@/types/cityToursTypes";

interface SingleCityTourResponse {
  success: boolean;
  message: string;
  data: CityTour;
}

interface SingleCityTourState {
  tour: CityTour | null;
  loading: boolean;
  error: string | null;
}

// Async thunk for fetching a single city tour
export const fetchSingleCityTour = createAsyncThunk(
  "singleCityTour/fetchSingleCityTour",
  async (id: string) => {
    const response = await api.get<SingleCityTourResponse>(`/city-tours/${id}`);
    return response.data.data;
  }
);

// Initial state
const initialState: SingleCityTourState = {
  tour: null,
  loading: false,
  error: null,
};

// Single city tour slice
const getSingleCityTourSlice = createSlice({
  name: "singleCityTour",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearTour: (state) => {
      state.tour = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleCityTour.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleCityTour.fulfilled, (state, action) => {
        state.tour = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchSingleCityTour.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch city tour";
      });
  },
});

export const { clearError, clearTour, setLoading } = getSingleCityTourSlice.actions;
export default getSingleCityTourSlice.reducer;
