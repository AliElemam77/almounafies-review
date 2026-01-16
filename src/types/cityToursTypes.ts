export interface Root {
  success: boolean;
  message: string;
  data: Data;
}

export interface Data {
  tours: CityTour[];
  total: number;
  pagination: Pagination;
  loading: boolean;
  error: string | null;
}

export interface CityTour {
  _id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  duration: Duration;
  seo: Seo;
  city: City;
  meetingPoint: MeetingPoint;
  packages: Package[];
  guide: Guide;
  itinerary: ItineraryItem[];
  requirements: Requirements;
  availability: Availability;
  images: Images;
  highlights: string[];
  highlightsAr: string[];
  averageRating: number;
  totalReviews: number;
  isActive: boolean;
  isFeatured: boolean;
  isPopular: boolean;
  tags: string[];
  tagsAr: string[];
  reviews: Review[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}
export interface Seo {
  title: string;
  titleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  priority: number | string;
  changeFrequency: string;
  slugUrl: string;
}

export interface Duration {
  hours: number;
  type: string;
}

export interface City {
  _id: string;
  name: string;
  nameAr: string;
  coordinates: Coordinates;
  country: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface MeetingPoint {
  coordinates: Coordinates;
  name: string;
  nameAr: string;
  address: string;
  addressAr: string;
  instructions: string;
  instructionsAr: string;
}

export interface Package {
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  price: number;
  currency: string;
  maxGroupSize: number;
  minGroupSize: number;
  includes: string[];
  includesAr: string[];
  excludes: string[];
  excludesAr: string[];
  isPopular: boolean;
}

export interface Guide {
  name: string;
  nameAr: string;
  rating: number;
  experience: number;
  languages: string[];
  bio: string;
  bioAr: string;
  avatar?: Avatar;
}

export interface Avatar {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}

export interface ItineraryItem {
  _id: string;
  order: number;
  duration: number;
  description: string;
  descriptionAr: string;
  customLocation: CustomLocation;
  activities: Activity[];
  images: string[];
}

export interface CustomLocation {
  coordinates: Coordinates;
  name: string;
  nameAr: string;
}

export interface Activity {
  _id: string;
  name: string;
  nameAr: string;
  duration: number;
}

export interface Requirements {
  ageLimit: AgeLimit;
  fitnessLevel: string;
  specialRequirements: string[];
  specialRequirementsAr: string[];
  restrictions: string[];
  restrictionsAr: string[];
}

export interface AgeLimit {
  min: number;
  max: number;
}

export interface Availability {
  daysOfWeek: string[];
  timeSlots: TimeSlot[];
  seasonalAvailability: SeasonalAvailability[];
}

export interface TimeSlot {
  _id: string;
  startTime: string;
  endTime: string;
  maxBookings: number;
}

export interface SeasonalAvailability {
  _id: string;
  season: string;
  available: boolean;
  notes: string;
  notesAr: string;
}

export interface Images {
  coverImage: CoverImage;
  gallery: GalleryImage[];
}

export interface CoverImage {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  fullUrl: string;
  alt: string;
  altAr: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}

export interface GalleryImage {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}

export interface Review {
  _id: string;
  user: string;
  rating: number;
  comment: string;
  commentAr: string;
  date: string;
}

export interface Pagination {
  current: number;
  total: number;
  limit: number;
  pages: number;
}
