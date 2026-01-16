import { SeoPage } from "./seoPageTypes"

export interface Root {
  success: boolean
  message: string
  data: Data
  seoPage: SeoPage
}

export interface Data {
  packages: Package[]
  total: number
  pagination: Pagination
}

export interface Package {
  duration: Duration
  pricing: Pricing
  seo: Seo
  _id: string
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  packageType: PackageType
  isActive: boolean
  isFeatured: boolean
  isPopular: boolean
  createdAt: string
  images: Images
}

export interface Duration {
  days: number
  nights: number
}

export interface Pricing {
  basePrice: number
  currency: string
}

export interface Seo {
  metaTitle?: string
  metaTitleAr?: string
  metaDescription?: string
  metaDescriptionAr?: string
  keywords?: string
  keywordsAr?: string
  slugUrl?: string
  priority: string
  changeFrequency: string
  noIndex: boolean
  noFollow: boolean
  noArchive: boolean
  noSnippet: boolean
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
}

export interface PackageType {
  _id: string
  name: string
  nameAr: string
  id: string
}

export interface Images {
  coverImage: CoverImage
}

export interface CoverImage {
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
  id: string
  alt?: string
  altAr?: string
}

export interface Pagination {
  currentPage: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}
