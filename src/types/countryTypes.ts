import { SeoPage } from "./seoPageTypes";

export interface Root {
  success: boolean;
  message: string;
  seoPage: SeoPage;
  data: Data;
}

export interface Data {
  countries: Country[];
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
}

export interface Country {
  coordinates: Coordinates;
  _id: string;
  name: string;
  image: string;
  nameAr: string;
  code: string;
  seo: Seo;
  continent: string;
  currency: string;
  language: string;
  description: string;
  descriptionAr: string;
  images: Images;
  timezone: string;
  isActive: boolean;
  isPopular: boolean;
  createdBy: CreatedBy;
  __v: number;
  createdAt: string;
  updatedAt: string;
  id: string;
}
export interface Images {
  coverImage: CoverImage;
  gallery: Gallery[];
}

export interface Seo {
  metaTitle: string;
  metaTitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  slugUrl: string;
  priority: number;
  changeFrequency: string;
}

export interface CoverImage {
  metadata: Metadata;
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
export interface Metadata {
  width: number;
  height: number;
  format: string;
  colorSpace: string;
  hasAlpha: boolean;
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

export interface CreatedBy {
  _id: string;
  name: string;
  email: string;
}

export interface Seo {
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  metaKeywords: string[];
  metaKeywordsAr: string[];
  isIndexable: boolean;
  isFollowable: boolean;
  priority: number;
  canonicalUrl: string;
  ogImage: string;
  structuredData: StructuredData;
}

export interface StructuredData {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  url: string;
  inLanguage: string[];
  mainEntity: MainEntity;
}

export interface MainEntity {
  "@type": string;
  name: string;
  description: string;
  numberOfItems: number;
}

export interface PageInfo {
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  description: string;
  descriptionAr: string;
  breadcrumbs: Breadcrumb[];
  filters: Filters;
  seo: Seo2;
}

export interface Breadcrumb {
  name: string;
  nameAr: string;
  url: string;
  active?: boolean;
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
  search: unknown;
  isPopular: unknown;
  sortBy: string;
  sortOrder: string;
}

export interface Seo2 {
  metaKeywords: string[];
  metaKeywordsAr: string[];
  ogImage: string;
  canonicalUrl: string;
  structuredData: StructuredData2;
}

export interface StructuredData2 {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  url: string;
  inLanguage: string[];
  mainEntity: MainEntity2;
}

export interface MainEntity2 {
  "@type": string;
  name: string;
  description: string;
  numberOfItems: number;
}

export interface Pagination {
  current: number;
  pages: number;
  total: number;
}
