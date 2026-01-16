export interface FAQCategoryResponse {
  success: boolean
  count: number
  data: FAQCategory[]
}

export interface FAQCategory {
  _id: string
  name: string
  nameAr: string
  createdAt: string
  updatedAt: string
  slug: string
  __v: number
}
