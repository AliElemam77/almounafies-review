import Link from "next/link";
import Image from "next/image";
import { BlogDetailResponse } from "@/types/blogTypes";
import { formatDate } from "@/helpers/dateHelper/dateHelper";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";

async function getBlogPostBySlug(slug: string) {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/blogs/${slug}`,
    { cache: "no-store" }
  );

  if (!response.ok) notFound();

  return await response.json();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}): Promise<Metadata> {
  const { slug, lang } = await params;
  const blog = await getBlogPostBySlug(slug);

  const isEnglish = lang === "en";

  const title = isEnglish
    ? blog.data.seoTitle || blog.data.title
    : blog.data.seoTitleAr || blog.data.titleAr;

  const description = isEnglish
    ? blog.data.seoDescription || blog.data.excerpt
    : blog.data.seoDescriptionAr || blog.data.excerptAr;

  const keywords = isEnglish
    ? blog.data.tags?.join(", ")
    : blog.data.tagsAr?.join(", ");

  const ogTitle = blog.data.ogTitle?.replace(/^"|"$/g, "") || title;
  const ogDescription =
    blog.data.ogDescription?.replace(/^"|"$/g, "") || description;
  const ogImage =
    blog.data.ogImage?.replace(/^"|"$/g, "") || blog.data.image?.fullUrl;

  const canonicalUrl =
    blog.data.canonicalUrl?.replace(/^"|"$/g, "") ||
    `https://yourdomain.com/${lang}/blog/${blog.data.slug}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `https://yourdomain.com/en/blog/${blog.data.slug}`,
        ar: `https://yourdomain.com/ar/blog/${blog.data.slug}`,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: blog.data.image?.alt,
        },
      ],
      locale: isEnglish ? "en_US" : "ar_AR",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string; lang: string }>;
}) {
  const { slug, lang } = await params;
  const blogData: BlogDetailResponse = await getBlogPostBySlug(slug);
  const post = blogData.data;
  const title = lang === "en" ? post.title : post.titleAr;
  const excerpt = lang === "en" ? post.excerpt : post.excerptAr;
  const formattedContent = lang === "en" ? post.content : post.contentAr;
  const categories = post.categories?.map((cat) =>
    lang === "en" ? cat.nameAr : cat.name
  );
  const imageAlt = lang === "en" ? post.image?.alt : post.image?.altAr;
  const isEnglish = lang === "en";
  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id":
        (post.canonicalUrl && post.canonicalUrl.replace(/^"|"$/g, "")) ||
        `https://www.almounafies.com/${lang}/blog/${post.slug}`,
    },
    headline: isEnglish
      ? post.seoTitle || post.title
      : post.seoTitleAr || post.titleAr,
    description: isEnglish
      ? post.seoDescription || post.excerpt
      : post.seoDescriptionAr || post.excerptAr,
    image:
      (post.ogImage && post.ogImage.replace(/^"|"$/g, "")) ||
      post.image?.fullUrl,
    author: {
      "@type": "Person",
      name: "Admin",
    },
    publisher: {
      "@type": "Organization",
      name: "Almounafies",
      logo: {
        "@type": "ImageObject",
        url: post?.image?.fullUrl,
      },
    },
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    inLanguage: isEnglish ? "en" : "ar",
    keywords: isEnglish
      ? post.keywords || post.tags?.join(", ")
      : post.keywordsAr || post.tagsAr?.join(", "),
    articleSection: post.categories?.map((c) =>
      isEnglish ? c.name : c.nameAr
    ),
  };
  return (
    <>
      <Script id="blog-detail-schema" type="application/ld+json">
        {JSON.stringify(blogSchema)}
      </Script>
      <article className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative h-[28rem] bg-[#102e4f]">
          <Image
            src={post?.image?.fullUrl}
            alt={imageAlt}
            fill
            className="object-cover opacity-40"
            priority
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#102e4f]/40 via-[#102e4f]/30 to-[#102e4f]/40" />

          <div className="relative container h-full flex items-center">
            <div className="text-white">
              {/* Breadcrumb */}
              <nav className="mb-6 text-sm">
                <Link
                  href={`/${lang}/blog`}
                  className="inline-flex items-center gap-1 text-blue-200 hover:text-white transition"
                >
                  <ArrowLeft className="w-4 h-4" />{" "}
                  {lang === "ar" ? "الرجوع للمدونة" : "Back to Blog"}
                </Link>
              </nav>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-4">
                {categories?.map((category: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-medium bg-white/20 rounded-full backdrop-blur-sm"
                  >
                    {category}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4 drop-shadow-md">
                {title}
              </h1>

              {/* Meta */}
              <div className="flex items-center gap-3 text-sm text-blue-200">
                <time dateTime={post.createdAt}>
                  {formatDate(post.createdAt)}
                </time>
                <span>•</span>
                <span>{lang === "ar" ? "بواسطة الإدارة" : "By Admin"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className=" mx-auto container py-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            {/* Excerpt */}
            <p className="text-xl text-gray-700 font-light leading-relaxed mb-8 pb-8 border-b border-gray-200">
              {excerpt}
            </p>

            {/* Article Content */}
            <div
              className="prose prose-lg max-w-none prose-headings:text-[#102e4f] prose-a:text-blue-600 hover:prose-a:text-blue-800 prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: formattedContent }}
            />

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="text-lg font-semibold text-gray-900 mb-4">
                {lang === "ar" ? "شارك المقال" : "Share this article"}
              </div>
              {/* share buttons ... */}
            </div>
          </div>

          {/* Back to Blog */}
          <div className="mt-12 text-center">
            <Link
              href={`/${lang}/blog`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#102e4f] text-white font-medium rounded-full shadow hover:bg-[#0d2640] transition"
            >
              <ArrowLeft className="w-5 h-5" />
              {lang === "ar" ? "الرجوع لكل المقالات" : "Back to All Articles"}
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
