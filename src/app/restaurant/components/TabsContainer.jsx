"use client"
import React, { useState } from 'react'
import RestaurantNavigation from './RestaurantNavigation';
import RestaurantMenu from './RestaurantMenu';
import RestaurantAbout from './RestaurantAbout';
import RestaurantReviews from './RestaurantReviews';

const TabsContainer = ({menuCategories,reviews}) => {
    const [activeTab, setActiveTab] = useState('menu');
  return (
    <section className="md:w-[80%] w-full shadow-orange-300 py-4 rounded-2xl shadow-md mt-5 min-h-screen ">
      <RestaurantNavigation activeTab={activeTab} setActiveTab={setActiveTab}/>
       <div style={{ display: activeTab === "menu" ? "block" : "none" }}>
       <RestaurantMenu menuCategories={menuCategories}/>
      </div>
      <div style={{ display: activeTab === "about" ? "block" : "none" }}>
      <RestaurantAbout />
      </div>
      <div style={{ display: activeTab === "reviews" ? "block" : "none" }}>
      <RestaurantReviews reviews={reviews} />
      </div>
      </section>
  )
}

export default TabsContainer
