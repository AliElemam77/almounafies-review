export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  airlines: Airline[]
  pagination: Pagination
}

export interface Airline {
  _id: string
  name: string
  nameAr: string
  image: Image
  createdBy: CreatedBy
  createdAt: string
  updatedAt: string
  __v: number
  id: string
}

export interface Image {
  usage: Usage
  seo: Seo
  _id: string
  filename: string
  originalName: string
  mimetype: string
  size: number
  path: string
  url: string
  alt: string
  altAr: string
  category: string
  tags: string[]
  uploadedBy: string
  isActive: boolean
  isFeatured: boolean
  createdAt: string
  updatedAt: string
  __v: number
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: number
  id: string
}

export interface Usage {
  downloads: number
  views: number
}

export interface Seo {
  keywords: []
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface Pagination {
  current: number
  pages: number
  total: number
  limit: number
}
