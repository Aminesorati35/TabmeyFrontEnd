import React from "react";
import { Agbalumo } from 'next/font/google';
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});
const RestaurantMenu = ({ menuCategories }) => {
  return (
    <main className="p-4">
      <h1
        className={`text-5xl text-orange font-bold flex justify-center items-center mt-4 ${agbalumo.className}`}
      >
        {" "}
        Our Menu
      </h1>
      <div className="mt-12">
        {Object.entries(menuCategories).map(([category, items]) => (
          <div key={category} className="mb-10">
            <h3 className="text-2xl font-bold mb-6 capitalize text-gray-800 border-b-2 border-orange-200 pb-2">
              {category === "chinese"
                ? "Chinese Cuisine"
                : category === "thai"
                ? "Thai Cuisine"
                : "Beverages"}
            </h3>
            <div className="grid gap-6">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-start p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h4 className="text-lg font-semibold text-gray-800">
                        {item.name}
                      </h4>
                      {item.popular && (
                        <span className="ml-3 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  <div className="ml-6">
                    <span className="text-xl font-bold text-orange-600">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default RestaurantMenu;
