export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  duration: Duration
  meetingPoint: MeetingPoint
  availability: Availability
  requirements: Requirements
  guide: Guide
  seo: Seo
  _id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  city: unknown
  packages: Package[]
  itinerary: Itinerary[]
  highlights: string[]
  highlightsAr: string[]
  images: Images
  coverImage: CoverImage2
  gallery: Gallery2[]
  averageRating: number
  totalReviews: number
  isActive: boolean
  isFeatured: boolean
  isPopular: boolean
  tags: string[]
  tagsAr: string[]
  createdBy: string
  reviews: Review[]
  __v: number
  createdAt: string
  updatedAt: string
}

export interface Duration {
  hours: number
  type: string
}

export interface MeetingPoint {
  coordinates: Coordinates
  name: string
  nameAr: string
  address: string
  addressAr: string
  instructions: string
  instructionsAr: string
}

export interface Coordinates {
  latitude: number
  longitude: number
}

export interface Availability {
  daysOfWeek: string[]
  timeSlots: TimeSlot[]
  seasonalAvailability: SeasonalAvailability[]
}

export interface TimeSlot {
  startTime: string
  endTime: string
  maxBookings: number
  _id: string
}

export interface SeasonalAvailability {
  season: string
  available: boolean
  notes: string
  notesAr: string
  _id: string
}

export interface Requirements {
  ageLimit: AgeLimit
  fitnessLevel: string
  specialRequirements: string[]
  specialRequirementsAr: string[]
  restrictions: string[]
  restrictionsAr: string[]
}

export interface AgeLimit {
  min: number
  max: number
}

export interface Guide {
  name: string
  nameAr: string
  languages: string[]
  experience: number
  rating: number
  bio: string
  bioAr: string
  avatar: Avatar
}

export interface Avatar {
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

export interface Seo {
  priority: string
  changeFrequency: string
  noIndex: boolean
  noFollow: boolean
  noArchive: boolean
  noSnippet: boolean
}

export interface Package {
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  price: number
  currency: string
  maxGroupSize: number
  minGroupSize: number
  includes: string[]
  includesAr: string[]
  excludes: string[]
  excludesAr: string[]
  isPopular: boolean
  _id: string
}

export interface Itinerary {
  customLocation: CustomLocation
  order: number
  duration: number
  description: string
  descriptionAr: string
  activities: Activity[]
  images: Image[]
  _id: string
}

export interface CustomLocation {
  coordinates: Coordinates2
  name: string
  nameAr: string
}

export interface Coordinates2 {
  latitude: number
  longitude: number
}

export interface Activity {
  name: string
  nameAr: string
  duration: number
  _id: string
}

export interface Image {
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

export interface Images {
  coverImage: CoverImage
  gallery: Gallery[]
  additional: Additional[]
}

export interface CoverImage {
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

export interface Gallery {
  metadata: Metadata3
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

export interface Metadata3 {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface Additional {
  metadata: Metadata4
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

export interface Metadata4 {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface CoverImage2 {
  metadata: Metadata5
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

export interface Metadata5 {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface Gallery2 {
  metadata: Metadata6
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

export interface Metadata6 {
  width: number
  height: number
  format: string
  colorSpace: string
  hasAlpha: boolean
}

export interface Review {
  user: string
  rating: number
  comment: string
  commentAr: string
  date: string
  _id: string
}
