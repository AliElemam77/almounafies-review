export interface FAQResponse {
  success: boolean
  count: number
  data: FAQ[]
}

export interface FAQ {
  _id: string
  category: string
  question: string
  questionAr: string
  answer: string
  answerAr: string
  createdAt: string
  updatedAt: string
  __v: number
}
