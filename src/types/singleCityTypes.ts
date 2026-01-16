export interface Root {
  success: boolean
  message: string
  data: SingleCityData
}

export interface Data {
  loading: boolean;
  error: string | null;
  data: SingleCityData | null;
}

export interface SingleCityData {
  images: Images
  coordinates: Coordinates
  averageRating: number
  totalRatings: number
  data: InnerData | null;
  _id: string
  name: string
  nameAr: string
  code: string
  continent: string
  currency: string
  language: string
  description: string
  descriptionAr: string
  timezone: string
  isActive: boolean
  isPopular: boolean
  createdBy: CreatedBy
  __v: number
  createdAt: string
  updatedAt: string
  ratings: []
  cities: City[]
  id: string
}

export interface InnerData{
  images: Images
  coordinates: Coordinates
  averageRating: number
  totalRatings: number
  _id: string
  name: string
  nameAr: string
  code: string
  continent: string
  currency: string
  language: string
  description: string
  descriptionAr: string
  timezone: string
  isActive: boolean
  isPopular: boolean
  createdBy: CreatedBy
  __v: number
  createdAt: string
  updatedAt: string
  ratings: []
  cities: City[]
  id: string
}

export interface Images {
  coverImage: CoverImage
  gallery: Gallery[]
}

export interface CoverImage {
  metadata: Metadata
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
  id: string
}

export interface Metadata {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface Gallery {
  metadata: Metadata2
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
  id: string
}

export interface Metadata2 {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface Coordinates {
  latitude: number
  longitude: number
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface City {
  coordinates: Coordinates2
  weather: Weather
  bestTimeToVisit: BestTimeToVisit
  _id: string
  name: string
  nameAr: string
  country: string
  description: string
  descriptionAr: string
  images: []
  attractions: Attraction[]
  isActive: boolean
  isPopular: boolean
  isFeatured: boolean
  createdBy: string
  __v: number
  createdAt: string
  updatedAt: string
  id: string
}

export interface Coordinates2 {
  latitude: number
  longitude: number
}

export interface Weather {
  currentTemp: number
  condition: string
  humidity: number
  windSpeed: number
  lastUpdated: string
}

export interface BestTimeToVisit {
  months: string[]
  description: string
  descriptionAr: string
}

export interface Attraction {
  coordinates: Coordinates3
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  images: []
  _id: string
  id: string
}

export interface Coordinates3 {
  latitude: number
  longitude: number
}
