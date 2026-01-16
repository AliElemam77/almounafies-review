import { formatDate } from "@/helpers/dateHelper/dateHelper";
import { BlogPost } from "@/types/blogTypes";
import Image from "next/image";
import Link from "next/link";

export function BlogPostCard({
  post,
  lang: lang,
}: {
  post: BlogPost;
  lang: string;
}) {
  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <Link href={`/${lang}/blog/${post.slug}`} className="block">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post?.image?.url ?? "/assets/placeholder.jpg"}
            alt={
              lang === "en"
                ? post?.image?.alt ?? post.title
                : post?.image?.altAr ?? post.titleAr
            }
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.map((category) => (
              <span
                key={category._id}
                className="inline-block px-2 py-1 text-xs font-medium text-[#102e4f] bg-blue-50 rounded-full"
              >
                {lang === "en" ? category.name : category.nameAr}
              </span>
            ))}
          </div>

          {/* Title */}
          <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#102e4f] transition-colors">
            {lang === "en" ? post.title : post.titleAr}
          </h2>

          {/* Excerpt */}
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 truncate">
            {lang === "en" ? post.excerpt : post.excerptAr}
          </p>

          {/* Meta Info */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            <span className="text-[#102e4f] font-medium group-hover:underline">
              {lang === "en" ? "Read more" : "قراءة المزيد"}
            </span>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1">
            {lang === "en" &&
              post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-1 text-xs font-medium text-[#102e4f] bg-blue-50 rounded-full"
                >
                  {tag}
                </span>
              ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-1">
            {lang === "ar" &&
              post.tagsAr[0].split("،").map((tag) => (
                <span
                  key={tag.trim()}
                  className="px-2 py-1 text-xs font-medium text-[#102e4f] bg-blue-50 rounded-full"
                >
                  {tag.trim()}
                </span>
              ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
