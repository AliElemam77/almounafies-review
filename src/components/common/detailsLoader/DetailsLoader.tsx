import React from 'react'

export default function DetailsLoader() {
  return (
<div className="min-h-screen container mx-auto mt-30 md:mt-24 lg:mt-28 animate-pulse">
      {/* Header Skeleton */}
      <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>

      {/* Image Gallery Skeleton */}
      <div className="w-full h-72 bg-gray-200 rounded mb-8"></div>

      {/* Content Skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 md:gap-8">
        {/* Main Content */}
        <div className="xl:col-span-3 space-y-4">
          <div className="h-6 bg-gray-200 rounded w-2/3"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          <div className="h-4 bg-gray-200 rounded w-4/6"></div>
          <div className="h-48 bg-gray-200 rounded"></div>
        </div>

        {/* Sidebar */}
        <div className="xl:col-span-1 space-y-4">
          <div className="h-60 bg-gray-200 rounded"></div>
          <div className="h-60 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>  )
}
