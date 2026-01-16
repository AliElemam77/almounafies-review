import type { Metadata } from "next";



export async function generatePageMetadata(endpoint: string): Promise<Metadata> {
  // Check if API URL is available
  if (!process.env.NEXT_PUBLIC_API_URL) {
    console.warn("NEXT_PUBLIC_API_URL not set, using fallback metadata");
    return getFallbackMetadata();
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
      next: { revalidate: 3600 },
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error(`Failed to fetch SEO settings from ${endpoint}:`, res);
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    const { data } = await res.json();


    return {
      metadataBase: new URL(data.siteUrl),
      title: {
        default: data.defaultTitleAr || data.defaultTitle,
        template: `%s | ${data.siteNameAr || data.siteName}`,
      },
      description: data.defaultDescriptionAr || data.defaultDescription,
      keywords: data.defaultKeywordsAr?.length > 0
        ? data.defaultKeywordsAr
        : ["سياحة", "سفر", "رحلات", "فنادق", "travel", "tourism"],
      authors: [{ name: data.organization?.name }],
      creator: data.organization?.name,
      publisher: data.organization?.name,
      alternates: {
        canonical: data.siteUrl,
      },
      openGraph: {
        title: data.defaultTitle,
        description: data.defaultDescriptionAr || data.defaultDescription,
        url: data.siteUrl,
        siteName: data.siteNameAr || data.siteName,
        locale: data.ogLocale,
        type: data.ogType,
        images: [data.defaultOgImage],
      },
      twitter: {
        card: data.twitterCard,
        site: data.twitterSite,
        creator: data.twitterCreator,
        title: data.defaultTitle,
        description: data.defaultDescriptionAr || data.defaultDescription,
        images: [data.defaultOgImage],
      },
      robots: data.defaultRobots,
    };
  } catch (error) {
    console.error(`Failed to fetch SEO settings from ${endpoint}:`, error);
    return getFallbackMetadata();
  }
}

function getFallbackMetadata(): Metadata {
  return {
    metadataBase: new URL("https://Almonafies.com"),
    title: {
      default: "المنافس للسياحة والسفر | Almonafies Travel & Tourism",
      template: "%s | المنافس للسياحة والسفر",
    },
    description: "اكتشف العالم مع المنافس للسياحة والسفر. نقدم أفضل الرحلات السياحية والخدمات المتميزة لجعل رحلتك لا تُنسى.",
    keywords: ["سياحة", "سفر", "رحلات", "فنادق", "travel", "tourism"],
    authors: [{ name: "Almonafies Travel & Tourism" }],
    creator: "Almonafies Travel & Tourism",
    publisher: "Almonafies Travel & Tourism",
    alternates: {
      canonical: "https://Almonafies.com",
    },
    openGraph: {
      title: "المنافس للسياحة والسفر | Almonafies Travel & Tourism",
      description: "اكتشف العالم مع المنافس للسياحة والسفر. نقدم أفضل الرحلات السياحية والخدمات المتميزة لجعل رحلتك لا تُنسى.",
      url: "https://Almonafies.com",
      siteName: "Almonafies Travel & Tourism",
      locale: "ar_SA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "المنافس للسياحة والسفر | Almonafies Travel & Tourism",
      description: "اكتشف العالم مع المنافس للسياحة والسفر. نقدم أفضل الرحلات السياحية والخدمات المتميزة لجعل رحلتك لا تُنسى.",
    },
    robots: "index,follow",
  };
}