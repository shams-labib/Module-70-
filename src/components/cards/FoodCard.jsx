import Link from "next/link";
import React from "react";

const FoodCard = ({ food }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Image */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={food.foodImg}
          alt={food.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {food.title}
        </h2>

        <p className="text-sm text-gray-500">{food.category}</p>

        <span className="text-xl font-bold text-green-600">৳{food.price}</span>

        {/* Buttons */}
        <div className="flex gap-2 mt-4">
          <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
            Add to Cart
          </button>

          <Link
            href={`/foods/${food.id}`}
            className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
