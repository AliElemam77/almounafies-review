export interface Root {
  seoPage: SeoPage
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
