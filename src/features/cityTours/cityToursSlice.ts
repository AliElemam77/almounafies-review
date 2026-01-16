import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/axios";
import { Data, Root } from "@/types/cityToursTypes";

// Async thunk for fetching city tours
export const fetchCityTours = createAsyncThunk(
  "cityTours/fetchCityTours",
  async (
    params: {
      limit?: number;
      page?: number;
      isFeatured?: boolean;
      isPopular?: boolean;
      city?: string;
      search?: string;
    } = {}
  ) => {
    const paramsObj = {
      limit: params.limit,
      page: params.page,
      isFeatured: params.isFeatured,
      isPopular: params.isPopular,
      city: params.city,
      search: params.search
    };

    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(paramsObj)) {
      if (value !== undefined && value !== null && value !== "") {
        query.append(key, String(value));
      }
    }

    const response = await api.get<Root>(`/city-tours?${query.toString()}`);
    return response.data.data;
  }
);

// Initial state
const initialState: Data = {
  tours: [],
  total: 0,
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 10
  },
  loading: false,
  error: null,
};

// City tours slice
const cityToursSlice = createSlice({
  name: "cityTours",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCityTours: (state) => {
      state.tours = [];
      state.total = 0;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCityTours.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCityTours.fulfilled, (state, action) => {
        state.tours = action.payload.tours;
        state.total = action.payload.total;
        state.pagination = action.payload.pagination;
        state.loading = false;
        state.error = null;
      })
      .addCase(fetchCityTours.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch city tours";
      });
  },
});

export const { clearError, clearCityTours, setLoading } = cityToursSlice.actions;
export default cityToursSlice.reducer;
