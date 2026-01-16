export interface Root {
  success: boolean
  message: string
  data: Data
  seoPage: SeoPage
}

export interface Data {
  cities: City[]
  total: number
  pagination: Pagination
}

export interface City {
  coordinates: Coordinates
  weather: Weather
  bestTimeToVisit: BestTimeToVisit
  averageTemperature: AverageTemperature
  seo: Seo
  _id: string
  name: string
  nameAr: string
  country: Country
  description: string
  descriptionAr: string
  images: Image[]
  attractions: Attraction[]
  isActive: boolean
  isPopular: boolean
  isFeatured: boolean
  createdBy: CreatedBy
  __v: number
  createdAt: string
  updatedAt: string
  packagesCount: number
  imagesObject: ImagesObject
  id: string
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

export interface BestTimeToVisit {
  months: string[]
  description: string
  descriptionAr: string
}

export interface AverageTemperature {
  summer: Summer
  winter: Winter
}

export interface Summer {
  min: unknown
  max: unknown
}

export interface Winter {
  min: unknown
  max: unknown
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

export interface Country {
  _id: string
  name: string
  nameAr: string
  code: string
  id: string
}

export interface Image {
  metadata: Metadata
  _id: string
  filename: string
  originalName: string
  alt:string;
  altAr:string;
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

export interface Attraction {
  coordinates: Coordinates2
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  images: string[]
  _id: string
  id: string
}

export interface Coordinates2 {
  latitude: number
  longitude: number
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface ImagesObject {
  coverImage: CoverImage
  gallery: Gallery[]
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

export interface Pagination {
  current: number
  pages: number
  total: number
}

export interface SeoPage {
  hero: Hero
  header: Header
  _id: string
  pageKey: string
  pageName: string
  pageNameAr: string
  metaTitle: string
  metaTitleAr: string
  metaDescription: string
  metaDescriptionAr: string
  keywords: string
  keywordsAr: string
  slugUrl: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  isActive: boolean
  createdBy: string
  __v: number
  createdAt: string
  updatedAt: string
}

export interface Hero {
  hero_Title: string
  hero_TitleAr: string
  hero_Description: string
  hero_DescriptionAr: string
}

export interface Header {
  header_Title: string
  header_TitleAr: string
  header_Description: string
  header_DescriptionAr: string
}
