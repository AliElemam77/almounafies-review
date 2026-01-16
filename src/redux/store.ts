import { configureStore } from "@reduxjs/toolkit";

import getOneHotelReducer from "@/features/hotels/getSingleHotelSlice";

import getSingleCityReducer from "@/features/cities/getSingleCitySlice";
import cityToursReducer from "@/features/cityTours/cityToursSlice";
import getSingleCityTourReducer from "@/features/cityTours/getSingleCityTourSlice";

import getSingleCountrySlice from '../features/countries/getSingleCountrySlice';
export const store = configureStore({
  reducer: {
    getOneHotel: getOneHotelReducer,
    getOneCountry: getSingleCountrySlice,
    getOneCity: getSingleCityReducer,
    cityTours: cityToursReducer,
    getOneCityTour: getSingleCityTourReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
