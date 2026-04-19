import React from "react";

const Loading = () => {
  // Loading skeleton
  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-pulse">
      {/* Back Button Skeleton */}
      <div className="h-6 w-32 bg-gray-200 rounded mb-6"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side: Image Skeleton */}
        <div className="aspect-square bg-gray-200 rounded-2xl"></div>

        {/* Right Side: Content Skeleton */}
        <div className="flex flex-col space-y-6">
          <div>
            <div className="h-4 w-24 bg-gray-200 rounded mb-3"></div>
            <div className="h-12 w-3/4 bg-gray-300 rounded mb-4"></div>
            <div className="h-8 w-32 bg-gray-200 rounded"></div>
          </div>

          <div className="space-y-3">
            <div className="h-6 w-40 bg-gray-300 rounded"></div>
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-full bg-gray-200 rounded"></div>
            <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
          </div>

          {/* Buttons Skeleton */}
          <div className="flex gap-4 mt-auto">
            <div className="h-14 flex-1 bg-gray-200 rounded-xl"></div>
            <div className="h-14 w-24 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>

      {/* Video Section Skeleton */}
      <div className="mt-16">
        <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
        <div className="aspect-video w-full bg-gray-200 rounded-2xl"></div>
      </div>
    </div>
  );
};

export default Loading;
