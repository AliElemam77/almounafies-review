import Link from "next/link";
import { MapPin } from "lucide-react";
import Image from "next/image";
import { Destination } from "@/types/packgesTypes";

export default function PackageDetailsCityCard({
  name,
  nameAr,
  slugUrl,
  coverImage,
}: Destination) {
  return (
    <Link href={`/ar/cities/${slugUrl}`}>
      <div className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-white">
        {/* Image Container */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={coverImage}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4" />
            <h3 className="text-lg font-semibold">{name}</h3>
          </div>
          <p className="text-sm text-gray-200">{nameAr}</p>
        </div>

        {/* Hover Effect Indicator */}
        <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
