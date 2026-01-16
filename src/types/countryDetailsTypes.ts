// Country Details Page Types

export interface CountryImage {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt: string;
  altAr: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  metadata: {
    width: number;
    height: number;
    format: string;
    colorSpace: string;
    hasAlpha: boolean;
  };
}

export interface CountryImages {
  coverImage: CountryImage;
  gallery: CountryImage[];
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

export interface BestTimeToVisit {
  months: string[];
  description: string;
  descriptionAr: string;
}

export interface Attraction {
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  coordinates: Coordinates;
  images?: CountryImage[];
}

export interface City {
  _id: string;
  name: string;
  nameAr: string;
  country: string;
  seo: Seo;
  description: string;
  descriptionAr: string;
  coordinates: Coordinates;
  weather?: Weather;
  bestTimeToVisit?: BestTimeToVisit;
  images?: CountryImage[];
  attractions?: Attraction[];
  isActive: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  id: string;
}

export interface Seo {
  title: string;
  titleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  keywords: string;
  keywordsAr: string;
  slugUrl: string;
  ogTitle: string;
  ogTitleAr: string;
  ogDescription: string;
  ogDescriptionAr: string;
  ogImage: string;
  twitterTitle: string;
  twitterTitleAr: string;
  metaTitleAr: string;
  metaTitle: string;
}

export interface CountryDetails {
  _id: string;
  name: string;
  nameAr: string;
  code: string;
  continent: string;
  currency: string;
  language: string;
  seo: Seo;
  description: string;
  descriptionAr: string;
  images: CountryImages;
  coordinates?: Coordinates;
  timezone: string;
  isActive: boolean;
  isPopular: boolean;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
  cities?: City[];
  averageRating: number;
  totalRatings: number;
  ratings: [];
  id: string;
}

export interface CountryDetailsResponse {
  success: boolean;
  message: string;
  data: CountryDetails;
}

export interface CountryDetailsState {
  data: CountryDetails | null;
  loading: boolean;
  error: string | null;
}

// Component Props Types

export interface CityCardProps {
  city: City;
}

export interface AttractionCardProps {
  attraction: Attraction;
}

export interface WeatherCardProps {
  city: {
    _id: string;
    name: string;
    nameAr: string;
    weather: Weather;
  };
}

// Tab Types
export interface TabItem {
  id: string;
  labelEn: string;
  labelAr: string;
  icon: React.ElementType; // Lucide React icon component
  color: string;
}

// Weather Condition Types
export type WeatherCondition = 
  | 'sunny' 
  | 'clear' 
  | 'cloudy' 
  | 'overcast' 
  | 'rainy' 
  | 'stormy' 
  | 'snowy' 
  | 'foggy' 
  | 'windy' 
  | 'hot' 
  | 'cold';

// Temperature Range Types
export interface TemperatureRange {
  min: number;
  max: number;
  unit: 'celsius' | 'fahrenheit';
}

// Gallery Types
export interface GalleryImage {
  url: string;
  alt?: string;
  caption?: string;
  captionAr?: string;
}

// Animation Types
export interface AnimationConfig {
  initial: object;
  animate: object;
  transition: object;
  delay?: number;
}

// Responsive Breakpoints
export interface Breakpoints {
  mobile: number;
  tablet: number;
  desktop: number;
  wide: number;
}

// Theme Types
export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  accent: string;
}

// Language Types
export type Language = 'en' | 'ar';

// Loading State Types
export interface LoadingState {
  isLoading: boolean;
  loadingText?: string;
  loadingTextAr?: string;
}

// Error State Types
export interface ErrorState {
  hasError: boolean;
  errorMessage?: string;
  errorMessageAr?: string;
  errorCode?: string | number;
}

// Share Types
export interface ShareData {
  title: string;
  text: string;
  url: string;
}

// Navigation Types
export interface NavigationItem {
  id: string;
  label: string;
  labelAr: string;
  href: string;
  icon?: React.ElementType;
}

// Statistics Types
export interface CountryStatistic {
  icon: React.ElementType;
  value: string | number;
  label: string;
  labelAr: string;
  bgColor: string;
  iconColor: string;
  iconBg: string;
}

// Filter Types
export interface FilterOptions {
  continent?: string;
  language?: string;
  currency?: string;
  isPopular?: boolean;
  hasWeatherData?: boolean;
}

// Sort Types
export interface SortOptions {
  field: 'name' | 'createdAt' | 'updatedAt' | 'averageRating';
  order: 'asc' | 'desc';
}

// Pagination Types
export interface PaginationInfo {
  current: number;
  pages: number;
  total: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: PaginationInfo;
}

// Form Types
export interface CountryForm {
  name: string;
  nameAr: string;
  code: string;
  continent: string;
  currency: string;
  language: string;
  description: string;
  descriptionAr: string;
  coordinates: Coordinates;
  timezone: string;
  isActive: boolean;
  isPopular: boolean;
}

// Validation Types
export interface ValidationError {
  field: string;
  message: string;
  messageAr: string;
}

// User Interaction Types
export interface UserInteraction {
  type: 'click' | 'hover' | 'focus' | 'scroll';
  target: string;
  timestamp: number;
  data?: Record<string, unknown>;
}

// Performance Metrics Types
export interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  interactionTime: number;
  memoryUsage: number;
}

// Accessibility Types
export interface AccessibilityOptions {
  reducedMotion: boolean;
  highContrast: boolean;
  largeText: boolean;
  screenReader: boolean;
}
