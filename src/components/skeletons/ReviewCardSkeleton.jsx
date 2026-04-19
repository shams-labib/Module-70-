import React from "react";

const ReviewSkeleton = () => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-pulse">
      {/* Header Skeleton: User Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {/* Profile Photo Placeholder */}
          <div className="w-12 h-12 bg-gray-200 rounded-full border-2 border-gray-50"></div>

          <div className="space-y-2">
            {/* Name Placeholder */}
            <div className="h-4 w-28 bg-gray-200 rounded"></div>
            {/* Date Placeholder */}
            <div className="h-3 w-16 bg-gray-100 rounded"></div>
          </div>
        </div>

        {/* Rating Badge Placeholder */}
        <div className="h-7 w-10 bg-gray-100 rounded-lg"></div>
      </div>

      {/* Body Skeleton: Review Text */}
      <div className="space-y-3 mb-6">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      </div>

      {/* Footer Skeleton: Like Button & Reply */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex items-center space-x-2">
          {/* Like Icon Placeholder */}
          <div className="w-8 h-8 bg-gray-100 rounded-full"></div>
          {/* Like Text Placeholder */}
          <div className="h-4 w-12 bg-gray-100 rounded"></div>
        </div>

        {/* Reply Button Placeholder */}
        <div className="h-4 w-10 bg-gray-100 rounded"></div>
      </div>
    </div>
  );
};

export default ReviewSkeleton;
