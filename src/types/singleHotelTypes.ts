export interface Root {
  success: boolean;
  message: string;
  data: SingleHotelData;
}

export interface Data {
  loading: boolean;
  error: string | null;
  data: SingleHotelData;
}

export interface SingleHotelData {
  coordinates: Coordinates;
  images: Images;
  priceRange: PriceRange;
  rating: Rating;
  seo: Seo;
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  country: Country;
  city: City;
  address: string;
  addressAr: string;
  category: string;
  categoryAr: string;
  starRating: number;
  phone: string;
  email: string;
  website: string;
  amenities: Amenity[];
  totalRooms: number;
  roomTypes: RoomType[];

  isActive: boolean;
  isFeatured: boolean;
  isVerified: boolean;
  createdBy: CreatedBy;
  __v: number;
  createdAt: string;
  updatedAt: string;
  fullAddress: string;
  ratingDisplay: RatingDisplay;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Images {
  gallery: Gallery[];
  coverImage: CoverImage;
}
export interface CoverImage {
  metadata: Metadata;
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}
export interface Gallery {
  metadata: Metadata;
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  alt: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
}
export interface PriceRange {
  min: number;
  max: number;
  currency: string;
}

export interface Rating {
  average: number;
  totalReviews: number;
}

export interface Seo {
  keywords: [];
  keywordsAr: [];
  metaTitle: string;
  metaTitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
  ogTitle: string;
  ogTitleAr: string;
  ogDescription: string;
  ogDescriptionAr: string;
  ogImage: string;
  slugUrl: string;
  slugUrlAr: string;
  canonicalUrl: string;
  twitterTitle: string;

}

export interface Country {
  _id: string;
  name: string;
  nameAr: string;
  code: string;
  continent: string;
  currency: string;
}

export interface City {
  coordinates: Coordinates2;
  _id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
}

export interface Coordinates2 {
  latitude: number;
  longitude: number;
}

export interface Amenity {
  key: string;
  name: string;
  nameAr: string;
}

export interface RoomType {
  images: Images2;
  size: number;
  availability: Availability;
  bookingPolicy: BookingPolicy;
  name: string;
  nameAr: string;
  capacity: number;
  basePrice: number;
  sizeUnit: string;
  features: Feature[];
  isActive: boolean;
  _id: string;
}
export interface Images2 {
  coverImage?: CoverImage2;
  gallery: [];
}
export interface CoverImage2 {
  metadata: Metadata3;
  _id: string;
  filename: string;
  originalName: string;
  url: string;
  fullUrl: string;
  thumbnailUrl: string;
  sizeFormatted: string;
  aspectRatio: string;
  id: string;
}

export interface Metadata3 {
  width: number;
  height: number;
  format: string;
  colorSpace: string;
  hasAlpha: boolean;
}
export interface BookingPolicy {
  rateType: RateType;
  refundPolicy: RefundPolicy;
  freeCancellation: FreeCancellation;
  paymentOptions: PaymentOptions;
  rewards: Rewards;
  additionalInfo: AdditionalInfo;
  bookingRules: BookingRules;
}

export interface RateType {
  en: string;
  ar: string;
}

export interface RefundPolicy {
  en: string;
  ar: string;
}

export interface FreeCancellation {
  deadlineText: DeadlineText;
  enabled: boolean;
}

export interface DeadlineText {
  en: string;
  ar: string;
}

export interface PaymentOptions {
  payLater: PayLater;
  prepayment: Prepayment;
}

export interface PayLater {
  text: Text;
  enabled: boolean;
}

export interface Text {
  en: string;
  ar: string;
}

export interface Prepayment {
  required: boolean;
  percentage: number;
}

export interface Rewards {
  loyaltyPoints: LoyaltyPoints;
  miles: Miles;
  breakfast: Breakfast;
}

export interface LoyaltyPoints {
  programName: ProgramName;
  enabled: boolean;
  points: number;
}

export interface ProgramName {
  en: string;
  ar: string;
}

export interface Miles {
  programName: ProgramName2;
  enabled: boolean;
  miles: number;
}

export interface ProgramName2 {
  en: string;
  ar: string;
}

export interface Breakfast {
  description: Description;
  enabled: boolean;
  points: number;
}

export interface Description {
  en: string;
  ar: string;
}

export interface AdditionalInfo {
  moreDetailsText: MoreDetailsText;
  specialOffers: [];
}

export interface MoreDetailsText {
  en: string;
  ar: string;
}

export interface BookingRules {
  minimumStay: number;
}

export interface Feature {
  key: string;
  name: string;
  nameAr: string;
}
export interface Availability {
  total: number;
  available: number;
}

export interface CreatedBy {
  _id: string;
  name: string;
  email: string;
}

export interface RatingDisplay {
  average: number;
  total: number;
  stars: number;
}
export interface Metadata {
  width: number;
  height: number;
  format: string;
  colorSpace: string;
  hasAlpha: boolean;
}
