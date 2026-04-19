"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const InputSearch = () => {
  const router = useRouter();
  const params = useSearchParams();
  //   Ekhane Pura kahini ta hosce main google er search bar e amra amader search bar er content pathassi and seta diye search korchi

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const value = form.search.value;

    // ্নতুন Search Params
    const newParams = new URLSearchParams(params.toString());
    // New Query
    newParams.set("search", value);
    router.push(`?${newParams.toString()}`);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          name="search"
          type="text"
          className="px-1 py-3 border-2 rounded-2xl w-2xl"
          placeholder="Search Now"
        />
        <button className="px-4 py-3 bg-gray-100 text-gray-800 font-semibold rounded-2xl">
          Search
        </button>
      </form>
    </div>
  );
};

export default InputSearch;
