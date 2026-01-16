export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  duration: Duration
  pricing: Pricing
  availability: Availability
  requirements: Requirements
  seo: Seo
  _id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  packageType: PackageType
  destinations: Destination[]
  itinerary: Itinerary[]
  images: Images
  features: Feature[]
  averageRating: number
  totalReviews: number
  isActive: boolean
  isFeatured: boolean
  isPopular: boolean
  tags: string[]
  tagsAr: string[]
  createdBy: CreatedBy
  hotels: Hotel[]
  reviews: []
  __v: number
  createdAt: string
  updatedAt: string
}

export interface Duration {
  days: number
  nights: number
}

export interface Pricing {
  priceIncludes: []
  priceIncludesAr: []
  priceExcludes: []
  priceExcludesAr: []
  discountPercentage: number
  basePrice: number
  currency: string
}

export interface Availability {
  startDate: string
  endDate: string
  maxGroupSize: number
  minGroupSize: number
  availableDates: []
}

export interface Requirements {
  documents: []
  documentsAr: []
  restrictions: []
  restrictionsAr: []
}

export interface Seo {
  metaTitle: string
  metaTitleAr: string
  metaDescription: string
  metaDescriptionAr: string
  keywords: string
  keywordsAr: string
  slugUrl: string
  priority: string
  changeFrequency: string
  noIndex: boolean
  noFollow: boolean
  noArchive: boolean
  noSnippet: boolean
  ogTitle: string
  ogDescription: string
  ogImage: string
}

export interface PackageType {
  _id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  id: string
}

export interface Destination {
  coordinates: Coordinates
  weather: Weather
  _id: string
  name: string
  nameAr: string
  country: string
  attractions: Attraction[]
}

export interface Coordinates {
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

export interface Attraction {
  coordinates: Coordinates2
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  images: string[]
  _id: string
}

export interface Coordinates2 {
  latitude: number
  longitude: number
}

export interface Itinerary {
  day: number
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  activities: Activity[]
  meals: string[]
  images: []
  _id: string
}

export interface Activity {
  name: string
  nameAr: string
  time: string
  duration: string
  _id: string
}

export interface Images {
  coverImage: CoverImage
  gallery: Gallery[]
  images: []
}

export interface CoverImage {
  _id: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: unknown
  id: string
}

export interface Gallery {
  _id: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: unknown
  id: string
}

export interface Feature {
  name: string
  nameAr: string
  icon: string
  _id: string
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface Hotel {
  hotel: Hotel2
  isIncluded: boolean
  _id: string
}

export interface Hotel2 {
  images: Images2
  priceRange: PriceRange
  rating: Rating
  _id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  country: Country
  city: City
  address: string
  addressAr: string
  category: string
  starRating: number
  phone: string
  email: string
  website: string
  amenities: Amenity[]
  fullAddress: string
  ratingDisplay: RatingDisplay
  id: string
}

export interface Images2 {
  coverImage: CoverImage2
  gallery: Gallery2[]
}

export interface CoverImage2 {
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: unknown
  id: string
}

export interface Gallery2 {
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: unknown
  id: string
}

export interface PriceRange {
  min: number
  max: number
  currency: string
}

export interface Rating {
  average: number
  totalReviews: number
}

export interface Country {
  _id: string
  name: string
  nameAr: string
  code: string
}

export interface City {
  _id: string
  name: string
  nameAr: string
}

export interface Amenity {
  key: string
  name: string
  nameAr: string
  _id: string
  id: string
}

export interface RatingDisplay {
  average: number
  total: number
  stars: number
}
