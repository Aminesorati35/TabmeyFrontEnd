"use client"
import React, { useState } from 'react'
import {
  Star,
  ChefHat,
  Users,
} from "lucide-react";
const RestaurantNavigation = ({activeTab,setActiveTab}) => {
  return (
    <nav className="flex border-b-1 border-gray-300 ">
              {[
                { key: 'menu', label: 'Menu', icon: ChefHat },
                { key: 'about', label: 'About', icon: Users },
                { key: 'reviews', label: 'Reviews', icon: Star }
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={()=>setActiveTab(key)}
                  className={`flex items-center px-6 py-6 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    activeTab==key ? 'text-orange border-b-2 border-orange': 'text-gray-500 hover:text-gray-700'
                    } `}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {label}
                </button>
              ))}
            </nav>
  )
}

export default RestaurantNavigation
