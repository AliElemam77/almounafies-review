// types/hotel.types.ts

export interface CoverImage {
  url: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface City {
  name: string;
  nameAr?: string;
  coordinates: Coordinates;
}

export interface Country {
  name: string;
  nameAr?: string;
}

export interface Seo {
  slugUrl: string;
  metaTitle: string;
  metaTitleAr: string;
  metaDescription: string;
  metaDescriptionAr: string;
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

export interface Amenity {
  key: string;
  name: string;
  nameAr?: string;
}

export interface HotelData {
  seo: Seo;
  description: string;
  descriptionAr?: string;
  images: {
    coverImage: CoverImage;
  };
  starRating: number;
  address: string;
  addressAr?: string;
  city: City;
  country: Country;
  phone: string;
  email: string;
  priceRange: PriceRange;
  amenities: Amenity[];
  rating: Rating;
  totalRooms: number;
}

export interface HotelSchema {
  "@context": "https://schema.org";
  "@type": "Hotel";
  "@id": string;
  name: string;
  description: string;
  image: string;
  starRating: {
    "@type": "Rating";
    ratingValue: number;
    bestRating: number;
  };
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressCountry: string;
  };
  geo: {
    "@type": "GeoCoordinates";
    latitude: number;
    longitude: number;
  };
  telephone: string;
  email: string;
  url: string;
  priceRange: string;
  amenityFeature: {
    "@type": "LocationFeatureSpecification";
    name: string;
    value: boolean;
  }[];
  aggregateRating: {
    "@type": "AggregateRating";
    ratingValue: number;
    reviewCount: number;
  };
  offers: {
    "@type": "Offer";
    price: number;
    priceCurrency: string;
    availability: string;
    url: string;
  };
  numberOfRooms: number;
}
