import React from "react";

// 'review' এর বদলে 'item' বা 'data' ব্যবহার করো যাতে কনফ্লিক্ট না হয়
const ReviewCard = ({ reviews }) => {
  // এখানে 'reviews' থেকে 'review' (টেক্সট) ডিস্ট্রাকচার করা হচ্ছে
  // এখন আর কোনো নাম নিয়ে ঝামেলা হবে না
  const { user, photo, rating, review, date, likes } = reviews || {};

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "N/A";

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6 transition-all hover:shadow-md">
      {/* Header: User Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={photo}
            alt={user}
            className="w-12 h-12 rounded-full border-2 border-orange-100 object-cover"
          />

          <div>
            <h3 className="font-bold text-gray-800 leading-tight">{user}</h3>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>

        {/* Rating Badge */}
        <div className="flex items-center bg-green-50 px-2 py-1 rounded-lg">
          <span className="text-sm font-bold text-green-700 mr-1">
            {rating}
          </span>
          <svg
            className="w-4 h-4 text-green-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      </div>

      {/* Review Text */}
      <div className="mb-5">
        <p className="text-gray-600 leading-relaxed">{review}</p>
      </div>

      {/* Footer: Like Button */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <button className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors group">
          <div className="p-2 rounded-full group-hover:bg-red-50">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </div>
          <span className="text-sm font-medium">
            {likes?.length || 0} Likes
          </span>
        </button>

        <button className="text-sm text-blue-600 font-semibold hover:underline">
          Reply
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;
