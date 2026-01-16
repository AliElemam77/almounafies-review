import { SeoPage } from "./seoPageTypes";

export interface Root {
  success: boolean;
  message: string;
  data: Data;
  seoPage: SeoPage;
}

export interface Data {
  countries: Country[];
  total: number;
  filters: Filters;
  pagination: Pagination;
}

export interface Country {
  images: Images;
  coordinates: Coordinates;
  seo: Seo;
  averageRating: number;
  totalRatings: number;
  _id: string;
  name: string;
  nameAr: string;
  code: string;
  continent: string;
  currency: string;
  language: string;
  description: string;
  descriptionAr: string;
  descriptionArFlutter: string;
  descriptionFlutter: string;
  timezone: string;
  isActive: boolean;
  isPopular: boolean;
  createdBy: CreatedBy;
  __v: number;
  createdAt: string;
  updatedAt: string;
  ratings: [];
  packagesCount: number;
  id: string;
}

export interface Images {
  coverImage: CoverImage;
  gallery: Gallery[];
}

export interface CoverImage {
  metadata: Metadata;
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
  id: string;
}

export interface Metadata {
  width: number;
  height: number;
  format: string;
  colorSpace: string;
  hasAlpha: boolean;
}

export interface Gallery {
  metadata: Metadata2;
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

export interface Metadata2 {
  width: number;
  height: number;
  format: string;
  colorSpace: string;
  hasAlpha: boolean;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Seo {
  metaTitle: string;
  metaTitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  keywords: string;
  keywordsAr: string;
  slugUrl: string;
  priority: string;
  changeFrequency: string;
  noIndex: boolean;
  noFollow: boolean;
  noArchive: boolean;
  noSnippet: boolean;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
}

export interface CreatedBy {
  _id: string;
  name: string;
  email: string;
}

export interface Filters {
  available: Available;
  active: Active;
}

export interface Available {
  continents: string[];
  continentsAr: string[];
  sortOptions: SortOption[];
}

export interface SortOption {
  value: string;
  label: string;
  labelAr: string;
  order?: string;
}

export interface Active {
  continent: unknown;
  search: string;
  isPopular: boolean;
  hasPackages: string;
  packageType: string;
  sortBy: string;
  sortOrder: string;
}

export interface Pagination {
  current: number;
  pages: number;
  total: number;
}
