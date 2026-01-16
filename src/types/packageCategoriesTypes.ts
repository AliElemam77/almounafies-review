export interface Root {
  success: boolean
  message: string
  data: PackageCategory[]
  pagination: Pagination
  seoPage: SeoPage
}

export interface PackageCategory {
  seo: Seo
  _id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  categoryType: string
  color: string
  isActive: boolean
  isPopular: boolean
  sortOrder: number
  createdBy: CreatedBy
  createdAt: string
  updatedAt: string
  __v: number
  packagesCount: number
  cityToursCount: number
  id: string
  icon?: Icon
  image?: Image
  updatedBy?: string
}

export interface Seo {
  priority: string
  changeFrequency: string
  noIndex: boolean
  noFollow: boolean
  noArchive: boolean
  noSnippet: boolean
  slugUrl: string
  metaTitle: string
  metaTitleAr: string
  metaDescription: string
  metaDescriptionAr: string
  keywords?: string
  keywordsAr?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: string
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface Icon {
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

export interface Image {
  _id: string
  filename: string
  originalName: string
  url: string
  alt: string
  altAr: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: unknown
  id: string
}

export interface Pagination {
  currentPage: number
  totalPages: number
  totalItems: number
  itemsPerPage: number
  hasNextPage: boolean
  hasPrevPage: boolean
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
