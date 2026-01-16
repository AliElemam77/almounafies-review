export interface AboutResponse {
  success: boolean
  message: string
  data: About
}

export interface About {
  hero: Hero
  header: Header
  aboutSections: AboutSections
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
  createdBy: CreatedBy
  createdAt: string
  updatedAt: string
  __v: number
  updatedBy: UpdatedBy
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

export interface AboutSections {
  values: Values
  stats: Stats
}

export interface Values {
  cards: string[]
}

export interface Stats {
  happyClientsNumber: number
  destinationsNumber: number
  yearsExperienceNumber: number
  satisfactionRateNumber: number
}

export interface CreatedBy {
  _id: string
  name: string
  email: string
}

export interface UpdatedBy {
  _id: string
  name: string
  email: string
}
