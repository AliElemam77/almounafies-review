export interface PackageType {
  seo: {
    slugUrl: string;
    changeFrequency: string;
    priority: number;
  };
  updatedAt: string;
}

export interface SitemapItem {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: number;
  alternateLinks?: {
    hreflang: string;
    href: string;
  }[];
}