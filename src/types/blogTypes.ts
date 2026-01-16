export interface PageData {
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
  ogTitle: string
  ogDescription: string
  ogImage: string
  isActive: boolean
  createdBy: CreatedBy
  createdAt: string
  updatedAt: string
  __v: number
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

export interface CreatedBy {
  _id: string
  name: string
  email: string
}


export interface BlogImage {
  _id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  url: string;
  alt: string;
  altAr: string;
  category: string;
  cloudinaryPublicId: string;
  tags: string[];
  uploadedBy: string;
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  fullUrl: string;
  thumbnailUrl: string;
  id: string;
}

export interface BlogCategory {
  _id: string;
  name: string;
  nameAr: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  titleAr: string;
  content: string;
  contentAr: string;
  excerpt: string;
  excerptAr: string;
  image: BlogImage;
  categories: BlogCategory[];
  tags: string[];
  tagsAr: string[];
  slug: string;
  createdAt: string;
  updatedAt: string;
  canonicalUrl: string;
  seoTitle: string;
  seoTitleAr: string;
  seoDescription: string;
  seoDescriptionAr: string;
  lang: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
  __v: number;
  url: string;
  id: string;
}

export interface BlogResponse {
  success: boolean;
  count: number;
  total: number;
  pagination: {
    page: number;
    pages: number;
    limit: number;
  };
  data: BlogPost[];
}


export interface BlogPostDetail {
  _id: string;
  title: string;
  titleAr: string;
  content: string;
  contentAr: string;
  excerpt: string;
  excerptAr: string;
  image: BlogImage;
  categories: BlogCategory[];
  tags: string[];
  tagsAr: string[];
  seoTitle: string;
  seoTitleAr: string;
  seoDescription: string;
  seoDescriptionAr: string;
  slug: string;
  canonicalUrl: string;
  ogImage: string;
  ogTitle: string;
  ogDescription: string;
  createdAt: string;
  updatedAt: string;
  keywords: string[];
  keywordsAr: string[];

  __v: number;
  url: string;
  id: string;
}

export interface BlogDetailResponse {
  success: boolean;
  data: BlogPostDetail;
}