export interface Root {
  success: boolean
  message: string
  data: Data
  seoPage: SeoPage
}

export interface Data {
  hotels: Hotel[]
  total: number
  pagination: Pagination
}

export interface Hotel {
  images: Images
  priceRange: PriceRange
  rating: Rating
  seo: Seo
  _id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  country: Country
  city: string
  address: string
  addressAr: string
  category: string
  categoryAr: string
  starRating: number
  phone: string
  email: string
  website: string
  amenities: {
    _id: string
    name: string
    nameAr: string
  }[]
  totalRooms: number
  roomTypes: []
  isActive: boolean
  isFeatured: boolean
  isVerified: boolean
  createdBy: string
  createdAt: string
  updatedAt: string
  __v: number
  fullAddress: string
  ratingDisplay: RatingDisplay
}

export interface Images {
  coverImage: CoverImage
  gallery: Gallery[]
}

export interface CoverImage {
  _id: string
  filename: string
  originalName: string
  url: string
  alt: string
  altAr: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
  id: string
}

export interface Gallery {
  _id: string
  filename: string
  originalName: string
  url: string
  fullUrl: string
  thumbnailUrl: string
  sizeFormatted: string
  aspectRatio: string
}

export interface PriceRange {
  min: number
  max: number
  currency: string
}

export interface Rating {
  average: number
  totalReviews: number
}

export interface Seo {
  title: string
  titleAr: string
  description: string
  descriptionAr: string
  keywords: string[]
  slugUrl: string
  metaTitle: string
  metaTitleAr: string
  metaDescription: string
  metaDescriptionAr: string
  priority: string
  changeFrequency: string
  robots: []
}

export interface Country {
  _id: string
  name: string
  nameAr: string
  code: string
}

export interface RatingDisplay {
  average: number
  total: number
  stars: number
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
  canonicalUrl: string
  isActive: boolean
  createdBy: string
  createdAt: string
  updatedAt: string
  __v: number
  updatedBy: string
}

export interface Hero {
  hero_Title: string
  hero_TitleAr: string
  hero_Description: string
  hero_DescriptionAr: string
  hero_ButtonText: string
  hero_ButtonTextAr: string
  hero_MobileTitle: string
  hero_MobileTitleAr: string
  hero_MobileSubtitle: string
  hero_MobileSubtitleAr: string
}

export interface Header {
  header_Title: string
  header_TitleAr: string
  header_Description: string
  header_DescriptionAr: string
}
