import React from "react";
import SingleRestaurant from "./SingleRestaurant";
import SectionName from "./mini_components/SectionName";

const Restaurants = ({ restaurants }) => {
  return (
    <div className="justify-center flex flex-col items-center mt-30 w-full">
      <SectionName label="Popular Restaurants" />
      <div className="bg-[#ECF4F6] flex justify-center flex-col items-center mt-10 w-full md:w-[80%] p-2 md:p-2">
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 md:px-20 md:p-10   gap-10 ">
          {restaurants.map((el, i) => {
            const isMiddle = i % 3 === 1;
            return (
              <SingleRestaurant key={i} isMiddle={isMiddle} restaurant={el} />
            );
          })}
        </section>
      </div>
    </div>
  );
};

export default Restaurants;
