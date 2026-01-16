import { Metadata } from "next";
import { BlogPost, BlogResponse, PageData } from "@/types/blogTypes";
import { BlogPostCard } from "@/components/pages-components/blog/BlogPostCard";
import Script from "next/script";

async function getBlogPosts(): Promise<BlogResponse> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/blogs`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    next: {
      revalidate: 3600,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch blog posts: ${response.status}`);
  }

  const data: BlogResponse = await response.json();
  return data;
}

async function getPageData(): Promise<PageData> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/seo-pages/blog`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blog metadata");
  }

  const json = await res.json();
  return json.data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const data = await getPageData();
  const { lang } = await params;
  const isEnglish = lang === "en";
  return {
    title: isEnglish ? data.metaTitle : data.metaTitleAr,
    description: isEnglish ? data.metaDescription : data.metaDescriptionAr,
    keywords: isEnglish
      ? data.keywords.split(",")
      : data.keywordsAr.split(",").map((k) => k.trim()),
    alternates: {
      canonical: isEnglish
        ? "https://www.almounafies.com/en/blog"
        : "https://www.almounafies.com/ar/blog",
    },

    openGraph: {
      title: data.ogTitle,
      description: data.ogDescription,
      url: data.canonicalUrl,
      images: [
        {
          url: data.ogImage,
          width: 1200,
          height: 630,
          alt: data.metaTitle,
        },
      ],
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: data.ogTitle,
      description: data.ogDescription,
      images: [data.ogImage],
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const pageData = await getPageData();
  const blogData = await getBlogPosts();
  const blogPosts = blogData.data;
  const { lang } = await params;
  const isEnglish = lang === "en";
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    blogPost: blogData.data.map((post) => {
      const canonicalUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/blog/${post.slug}`;

      return {
        "@type": "BlogPosting",
        "@id": canonicalUrl,
        headline: isEnglish
          ? post.seoTitle ?? post.title
          : post.seoTitleAr ?? post.titleAr,
        alternativeHeadline: isEnglish ? post.title : post.titleAr,
        image: post.ogImage || post.image?.url || "",
        description: isEnglish
          ? post.seoDescription || post.excerpt || post.content?.slice(0, 160)
          : post.seoDescriptionAr ||
            post.excerptAr ||
            post.contentAr?.slice(0, 160),
        articleBody: isEnglish ? post.content : post.contentAr,
        inLanguage: isEnglish ? "en" : "ar",
        keywords: isEnglish ? post.tags : post.tagsAr,
        datePublished: post.createdAt,
        dateModified: post.updatedAt || post.createdAt,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
        author: {
          "@type": "Organization",
          name: "almounafies",
        },
        publisher: {
          "@type": "Organization",
          name: "almounafies",
          logo: {
            "@type": "ImageObject",
            url: post.image.url,
          },
        },
      };
    }),
  };

  return (
    <>
      <Script
        type="application/ld+json"
        id="blog-schema"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-[#102e4f] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {lang === "en"
                  ? pageData.hero.hero_Title
                  : pageData.hero.hero_TitleAr}
              </h1>
              <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                {lang === "en"
                  ? pageData.hero.hero_Description
                  : pageData.hero.hero_DescriptionAr}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container px-4 py-12">
          {/* Blog Posts Grid */}
          {blogPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post: BlogPost) => (
                <BlogPostCard key={post.id} post={post} lang={lang} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-16">
              <div className="text-gray-400 text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No blog posts found
              </h3>
              <p className="text-gray-600">Check back later for new content!</p>
            </div>
          )}

          {/* Stats */}
          {blogData.success && blogData.count > 0 && (
            <div className="mt-12 text-center">
              <p className="text-gray-600">
                {lang === "en" ? "Showing" : "عرض"} {blogData.count}{" "}
                {lang === "en" ? "of" : "من"} {blogData.total}{" "}
                {lang === "en" ? "Blog Posts" : "مدونات"}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
