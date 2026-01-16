export interface Root {
  success: boolean
  count: number
  total: number
  pagination: Pagination
  data: Daum[]
}

export interface Pagination {
  page: number
  pages: number
}

export interface Daum {
  seo: Seo
  _id: string
  name: string
  nameAr: string
  phoneNum: string
  summary: string
  summaryAr: string
  isActive: boolean
  isFeatured: boolean
  order: number
  createdBy: string
  createdAt: string
  updatedAt: string
  __v: number
  icon: PrimaryIcon
  method?: string
  methodAr?: string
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
}

export interface PrimaryIcon {
  dimensions: Dimensions
  color: Color
  _id: string
  filename: string
  originalName: string
  url: string
  alt: string
  altAr: string
  description: string
  descriptionAr: string
  category: string
  tags: string[]
  iconType: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
}

export interface Dimensions {
  width: number
  height: number
  viewBox: string
}

export interface Color {
  primary: string
  secondary: string
}
