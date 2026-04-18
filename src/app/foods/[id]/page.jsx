import React from "react";
import Link from "next/link";

const getSingleFood = async (id) => {
  // Using a try-catch for safety during the fetch process
  try {
    const res = await fetch(
      `https://taxi-kitchen-api.vercel.app/api/v1/foods/${id}`,
      { cache: "no-store" }, // Ensure fresh data
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.details;
  } catch (error) {
    return null;
  }
};

const Page = async ({ params }) => {
  const { id } = await params;
  const food = await getSingleFood(id);

  if (!food) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-2xl font-bold text-gray-800">Food Not Found</h1>
        <Link href="/" className="mt-4 text-blue-500 hover:underline">
          Return Home
        </Link>
      </div>
    );
  }

  // Extract Video ID from YouTube URL for embedding
  const videoId = food.video?.split("v=")[1];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      {/* Breadcrumbs / Back button */}
      <Link
        href="/foods"
        className="text-orange-500 font-medium mb-6 inline-block hover:text-orange-600"
      >
        ← Back to Menu
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side: Image */}
        <div className="relative group overflow-hidden rounded-2xl shadow-lg">
          <img
            src={food.foodImg}
            alt={food.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-semibold text-orange-600 shadow-sm">
            {food.category}
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="flex flex-col">
          <div className="mb-6">
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-1">
              {food.area} Cuisine
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              {food.title}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-orange-500">
                ${food.price}
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-sm font-medium">
                In Stock
              </span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="text-xl font-semibold text-gray-800">
              About this Dish
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Experience the authentic taste of {food.area} with our signature{" "}
              {food.title}. Prepared with fresh ingredients and traditional
              cooking methods to ensure the perfect flavor in every bite.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-auto">
            <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all active:scale-95 shadow-lg shadow-orange-200">
              Add to Cart
            </button>
            <button className="px-6 py-4 border-2 border-gray-200 hover:border-gray-300 rounded-xl transition-all font-medium text-gray-700">
              ❤️ Favorite
            </button>
          </div>
        </div>
      </div>

      {/* Video Section */}
      {food.video && (
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Preparation Video
          </h2>
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-xl">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Page;
