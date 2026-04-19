"use client";
import React, { useState } from "react";

const CartButtons = () => {
  const [inCart, setInCart] = useState(false);
  const handleadd2cart = () => {
    setInCart(true);
  };

  return (
    <button
      onClick={handleadd2cart}
      disabled={inCart}
      className="flex-1 disabled:bg-gray-100 disabled:text-gray-800 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
    >
      {inCart ? "Added" : "Add to Cart"}
    </button>
  );
};

export default CartButtons;
