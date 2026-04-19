"use client";
import React, { useEffect, useState } from "react";
import ReviewCard from "../../components/cards/ReviewCard";
import ReviewLoading from "./ReviewLoading";

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://taxi-kitchen-api.vercel.app/api/v1/reviews")
      .then((res) => res.json())
      .then((data) => {
        setReviews(data.reviews || []);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ReviewLoading></ReviewLoading>;
  }

  return (
    <div>
      <h1 className="text-4xl font-bold">
        Total <span className="text-yellow-500">{reviews.length}</span> Found
        Dada
      </h1>
      <div className="grid my-5 grid-cols-3 gap-5">
        {reviews.map((review) => (
          <ReviewCard key={review.id} reviews={review}></ReviewCard>
        ))}
      </div>
    </div>
  );
};

export default ReviewsPage;
