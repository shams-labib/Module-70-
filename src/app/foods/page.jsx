import React from "react";
import FoodCard from "../../components/cards/FoodCard";
import { resolve } from "node:dns";
import CartItems from "./CartItems";
import InputSearch from "../../components/InputSearch/InputSearch";
import style from "./foods.module.css";
const getFoods = async (search) => {
  const res = await fetch(
    `https://taxi-kitchen-api.vercel.app/api/v1/foods/random?search=${search}`,
  );
  const data = await res.json();
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return data.foods || [];
};
// Hello

const FoodPage = async ({ searchParams }) => {
  const { search = "" } = await searchParams;
  const foods = await getFoods(search);

  return (
    <div>
      <h1 className={`text-4xl font-bold ${style.bgRed}`}>
        Total <span className="text-yellow-500">{foods.length}</span> Found Dada
      </h1>
      <InputSearch />
      <div className="flex gap-5">
        <div className=" flex-1 grid my-5 grid-cols-3 gap-5">
          {foods.map((food) => (
            <FoodCard key={food.id} food={food}></FoodCard>
          ))}
        </div>
        <div className="w-[450px] border-2 rounded-xl p-4">
          <h1 className="font-semibold text-2xl">
            Cart Items <hr />
            <CartItems />
          </h1>
        </div>
      </div>
    </div>
  );
};

export default FoodPage;
