export interface Root {
  success: boolean
  message: string
  data: Data
}

export interface Data {
  contactInfo: ContactInfo
  businessHours: BusinessHours
  websiteSettings: WebsiteSettings
  _id: string
  companyInfo: CompanyInfo
  socialMedia: SocialMedia
  isActive: boolean
  createdBy: string
  emergencyContacts: []
  createdAt: string
  updatedAt: string
  __v: number
  primaryPhone: PrimaryPhone
  primaryEmail: PrimaryEmail
  primaryAddress: PrimaryAddress
  primaryWhatsApp: PrimaryWhatsApp
  defaultCurrency: DefaultCurrency
  activeCurrencies: ActiveCurrency[]
  activeLanguages: []
  id: string
}

export interface ContactInfo {
  phones: Phone[]
  whatsapp: Whatsapp[]
  emails: Email[]
  addresses: Address[]
}

export interface Phone {
  number: string
  label: string
  labelAr: string
  isPrimary: boolean
  isWhatsApp: boolean
  countryCode: string
  _id: string
  id: string
}

export interface Whatsapp {
  number: string
  label: string
  labelAr: string
  isPrimary: boolean
  message: string
  messageAr: string
  _id: string
  id: string
}

export interface Email {
  email: string
  label: string
  labelAr: string
  isPrimary: boolean
  department: string
  _id: string
  id: string
}

export interface Address {
  street: string
  streetAr: string
  city: string
  cityAr: string
  country: string
  countryAr: string
  postalCode: string
  label: string
  labelAr: string
  isPrimary: boolean
  _id: string
  id: string
}

export interface BusinessHours {
  timezone: string
  workingDays: []
  holidays: []
}

export interface WebsiteSettings {
  supportedCurrencies: SupportedCurrency[]
  maintenanceMode: boolean
  maintenanceMessage: string
  maintenanceMessageAr: string
  allowRegistration: boolean
  requireEmailVerification: boolean
  defaultLanguage: string
  supportedLanguages: []
}

export interface SupportedCurrency {
  exchangeRate: number
  isActive: boolean
  code: string
  name: string
  nameAr: string
  symbol: string
  isDefault: boolean
  _id: string
  id: string
}

export interface CompanyInfo {
  name: string
  nameAr: string
  nameEn: string
  description: string
  descriptionAr: string
  logo: string
  favicon: string
}

export interface SocialMedia {
  facebook: Facebook
  twitter: Twitter
  instagram: Instagram
  linkedin: Linkedin
  youtube: Youtube
  tiktok: Tiktok
  snapchat: Snapchat
  telegram: Telegram
}

export interface Facebook {
  isActive: boolean
}

export interface Twitter {
  isActive: boolean
}

export interface Instagram {
  isActive: boolean
}

export interface Linkedin {
  isActive: boolean
}

export interface Youtube {
  isActive: boolean
}

export interface Tiktok {
  isActive: boolean
}

export interface Snapchat {
  isActive: boolean
}

export interface Telegram {
  isActive: boolean
}

export interface PrimaryPhone {
  number: string
  label: string
  labelAr: string
  isPrimary: boolean
  isWhatsApp: boolean
  countryCode: string
  _id: string
  id: string
}

export interface PrimaryEmail {
  email: string
  label: string
  labelAr: string
  isPrimary: boolean
  department: string
  _id: string
  id: string
}

export interface PrimaryAddress {
  street: string
  streetAr: string
  city: string
  cityAr: string
  country: string
  countryAr: string
  postalCode: string
  label: string
  labelAr: string
  isPrimary: boolean
  _id: string
  id: string
}

export interface PrimaryWhatsApp {
  number: string
  label: string
  labelAr: string
  isPrimary: boolean
  message: string
  messageAr: string
  _id: string
  id: string
}

export interface DefaultCurrency {
  exchangeRate: number
  isActive: boolean
  code: string
  name: string
  nameAr: string
  symbol: string
  isDefault: boolean
  _id: string
  id: string
}

export interface ActiveCurrency {
  exchangeRate: number
  isActive: boolean
  code: string
  name: string
  nameAr: string
  symbol: string
  isDefault: boolean
  _id: string
  id: string
}
