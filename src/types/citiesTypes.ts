export interface Root {
  success: boolean;
  message: string;
  data: Data;
}

export interface Data {
  cities: City[];
  total: number;
  pagination?: Pagination;
  loading: boolean;
  error: string | null;
}

export interface City {
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  seo: Seo;
  coordinates: Coordinates;
  weather?: Weather;
  bestTimeToVisit?: BestTimeToVisit;
  images: Image[];
  gallery: Image[];
  cityTours: CityTours[];
  packages: Packages[];
  country: Country;
  attractions?: Attraction[];
  isActive: boolean;
  isPopular: boolean;
  isFeatured: boolean;
  createdAt: string;
  createdBy?: string;
  id?: string;
  updatedAt: string;
  __v: number;
}
export interface Seo {
  title: string;
  titleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  keywords: string[];
  keywordsAr: string[];
  slugUrl: string;
  changeFrequency: string;
  priority: number;
}

export interface CityTours {
  _id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  minPrice: number;
  images: Image[];
}

export interface Packages {
  _id:string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  pricing: {
    finalPrice: string;
    basePrice: string;
    currency: string;
  };
  images: Image[];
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

export interface Image {
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt?: string;
  altAr?: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}

export interface Country {
  _id: string;
  name: string;
  nameAr: string;
  code: string;
  seo:{
    slugUrl:string
  }
}

export interface Attraction {
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  coordinates: Coordinates;
  images: AttractionImages[];
}

export interface AttractionImages {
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

export interface Pagination {
  current: number;
  pages: number;
  total: number;
  limit: number;
}
