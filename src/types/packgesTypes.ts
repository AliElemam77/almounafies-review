// // Types based on the API response structure
// export interface LocalizedText {
//   ar: string;
//   en: string;
// }

import { Image } from "./packageCategoriesTypes";

// export interface Price {
//   amount: number;
//   currency: string;
//   discountPercentage: number;
//   pricePerPerson: boolean;
// }

// export interface Duration {
//   days: number;
//   nights: number;
// }

// export interface Accommodation {
//   type: string;
//   rating: number;
// }

// export interface Transportation {
//   included: boolean;
//   type: string;
// }

// export interface Meals {
//   included: boolean;
//   plan: string;
// }

// export interface GroupSize {
//   min: number;
//   max: number;
// }

// export interface ChildDiscount {
//   percentage: number;
//   maxAge: number;
// }

// export interface AgeRestrictions {
//   childDiscount: ChildDiscount;
//   minAge: number;
// }

// export interface SeoData {
//   slug: LocalizedText;
//   keywords: string[];
// }

// export interface Coordinates {
//   latitude: number;
//   longitude: number;
// }

// export interface Temperature {
//   min: number;
//   max: number;
//   average: number;
// }

// export interface TemperatureData {
//   spring: Temperature;
//   summer: Temperature;
//   autumn: Temperature;
//   winter: Temperature;
// }

// export interface Humidity {
//   spring: number;
//   summer: number;
//   autumn: number;
//   winter: number;
//   annual: number;
// }

// export interface RainySeason {
//   name: LocalizedText;
//   description: LocalizedText;
//   startMonth: number;
//   endMonth: number;
//   intensity: string;
//   _id: string;
//   id: string;
// }

// export interface MonthlyRainfall {
//   month: number;
//   rainfall: number;
//   _id: string;
//   id: string;
// }

// export interface Rainfall {
//   annualRainfall: number;
//   rainySeasons: RainySeason[];
//   wettestMonths: MonthlyRainfall[];
//   driestMonths: MonthlyRainfall[];
// }

// export interface Climate {
//   bestTimeToVisit?: LocalizedText;
//   temperature?: TemperatureData;
//   humidity?: Humidity;
//   rainfall?: Rainfall;
//   climateType?: LocalizedText;
//   seasonalTips: [];
// }

// export interface Image {
//   alt: LocalizedText;
//   url: string;
//   isPrimary: boolean;
//   _id: string;
//   id: string;
// }

// export interface Destination {
//   name: LocalizedText;
//   description: LocalizedText;
//   country: LocalizedText;
//   continent: LocalizedText;
//   coordinates?: Coordinates;
//   overview?: LocalizedText;
//   climate?: Climate;
//   _id: string;
//   images?: Image[];
//   primaryImage?: Image | null;
//   id: string;
// }

// export interface PackageDestination {
//   duration: Duration;
//   destination: Destination;
//   order: number;
//   _id: string;
//   id: string;
// }

// export interface CreatedBy {
//   _id: string;
//   name: string;
//   displayName: string;
//   id: string;
// }

// export interface Hotel {
//   name: LocalizedText;
//   description: LocalizedText;
//   pricePerNight: Price;
//   _id: string;
//   rating: number;
//   category: string;
//   images: [];
//   cheapestRoomPrice: number;
//   roomTypesCount: number;
//   id: string;
// }

// export interface PackageHotel {
//   roomType: LocalizedText;
//   hotel: Hotel;
//   destination: Destination;
//   nights: number;
//   isPrimary: boolean;
//   order: number;
//   _id: string;
//   id: string;
// }

// export interface TravelPackage {
//   title: LocalizedText;
//   description: LocalizedText;
//   totalDuration: Duration;
//   price: Price;
//   accommodation: Accommodation;
//   transportation: Transportation;
//   meals: Meals;
//   groupSize: GroupSize;
//   ageRestrictions: AgeRestrictions;
//   seoData: SeoData;
//   _id: string;
//   type: string;
//   destinations: PackageDestination[];
//   difficulty: string;
//   isActive: boolean;
//   isFeatured: boolean;
//   isPopular: boolean;
//   averageRating: number;
//   totalReviews: number;
//   totalBookings: number;
//   createdBy: CreatedBy;
//   images: [];
//   includes: [];
//   excludes: [];
//   hotels: PackageHotel[];
//   availableDates: [];
//   tags: [];
//   createdAt: string;
//   updatedAt: string;
//   __v: number;
//   discountedPrice?: number;
//   savingsAmount?: number;
//   id: string;
// }

// export interface Pagination {
//   page: number;
//   limit: number;
//   pages: number;
// }

// export interface ApiResponse {
//   success: boolean;
//   count: number;
//   total: number;
//   pagination: Pagination;
//   data: TravelPackage{};
// }

// export interface PackagesState {
//   packages: TravelPackage[];
//   loading: boolean;
//   error: string | null;
//   pagination: Pagination | null;
// }

export interface Root {
  success: boolean;
  message: string;
  data: Data;
}

export interface Data {
  packages: Package[];
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
}

export interface Package {
  duration: Duration;
  pricing: Pricing;
  availability: Availability;
  requirements: Requirements;
  _id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  packageType: PackageType;
  destinations: Destination[];
  images: Images;
  averageRating: number;
  totalReviews: number;
  isActive: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  tags: string[];
  tagsAr: string[];
  createdBy: CreatedBy;
  itinerary: Itinerary[];
  features: Feature[];
  reviews: unknown[];
  __v: number;
  createdAt: string;
  updatedAt: string;
  hotels: HotelList[];
}

export interface HotelsImages {
  gallery: Gallery[];
  coverImage: CoverImage;
}

export interface HotelList {
  hotel: Hotel;
  isIncluded: boolean;
  _id: string;
}

export interface Hotel {
  hotel: Hotel;
  priceRange: PriceRange;
  rating: Rating;
  _id: string;
  name: string;
  nameAr: string;
  country: Country;
  city: City;
  description: string;
  descriptionAr: string;
  address: string;
  addressAr: string;
  category: string;
  starRating: number;
  phone: string;
  email: string;
  website: string;
  amenities: string[];
  fullAddress: string;
  ratingDisplay: RatingDisplay;
  id: string;
  images: HotelsImages;
}

export interface PriceRange {
  min: number;
  max: number;
  currency: string;
}

export interface Rating {
  average: number;
  totalReviews: number;
}

export interface Country {
  _id: string;
  name: string;
  nameAr: string;
  code: string;
}

export interface City {
  _id: string;
  name: string;
  nameAr: string;
}

export interface RatingDisplay {
  average: number;
  total: number;
  stars: number;
}

export interface Duration {
  days: number;
  nights: number;
}

export interface Pricing {
  priceIncludes: string[];
  priceIncludesAr: string[];
  priceExcludes: string[];
  priceExcludesAr: string[];
  discountPercentage: number;
  basePrice: number;
  currency: string;
}

export interface Availability {
  startDate: string;
  endDate: string;
  maxGroupSize: number;
  minGroupSize: number;
  availableDates: unknown[];
}

export interface Requirements {
  documents: unknown[];
  documentsAr: unknown[];
  restrictions: unknown[];
  restrictionsAr: unknown[];
}

export interface PackageType {
  _id: string;
  name: string;
  nameAr: string;
  category?: string;
  features?: Feature[];
  description: string;
  descriptionAr: string;
  image: Image;
}

export interface Destination {
  coordinates?: Coordinates;
  weather?: Weather;
  _id: string;
  name: string;
  nameAr: string;
  country: string;
  slugUrl: string;
  coverImage: string;
  attractions?: Attraction[];
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Weather {
  currentTemp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  lastUpdated: string;
}

export interface Attraction {
  coordinates: Coordinates2;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  images: Images;
  _id: string;
}

export interface Coordinates2 {
  latitude: number;
  longitude: number;
}

export interface Images {
  coverImage?: CoverImage;
  gallery: Gallery[];
  images: unknown[];
}

export interface CoverImage {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt: string;
  altAr: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: unknown;
  id: string;
}

export interface Gallery {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: unknown;
  id: string;
}

export interface CreatedBy {
  _id: string;
  name: string;
  email: string;
}

export interface Itinerary {
  day: number;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  activities: Activity[];
  meals: string[];
  images: unknown[];
  _id: string;
}

export interface Activity {
  name: string;
  nameAr: string;
  time: string;
  duration: string;
  _id: string;
}

export interface Feature {
  name: string;
  nameAr: string;
  icon: string;
  _id: string;
}

export interface Pagination {
  current: number;
  pages: number;
  total: number;
}
