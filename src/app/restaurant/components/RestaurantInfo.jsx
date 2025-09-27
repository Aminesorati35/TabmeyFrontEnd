"use client";
import React, { useRef, useState } from "react";
import {
  Star,
  MapPin,
  Clock,
  Phone,
  Globe,
  ChefHat,
  Users,
} from "lucide-react";
import { Agbalumo } from "next/font/google";
import TabsContainer from "./TabsContainer";
import ReserveTable from "./ReserveTable";
import { AnimatePresence, motion } from "motion/react";
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});
const RestaurantInfo = ({ menuCategories, reviews }) => {
  const [isReserved, setIsReserved] = useState(false);
  const reserveRef = useRef(null)
   const handleReserveClick = () => {
    if(!isReserved){
      setIsReserved(true); 
    setTimeout(() => {
      reserveRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300); 
    }else{
      setIsReserved(false); 
    }
  };
  return (
    <main className="xl:w-[75%] w-[100%]  flex flex-col items-center justify-center px-5 p-9    ">
      <section className="flex flex-col gap-3    xl:w-[80%] w-full  p-6 shadow-md rounded-2xl shadow-orange-300  py-4">
        <div className="flex justify-between items-center flex-col md:flex-row w-full ">
          <div className="flex flex-col group">
            <h1
              className={`xl:text-4xl text-3xl font-bold text-orange  ${agbalumo.className}`}
            >
              Food Point Restaurant (Chinese & Thai)
            </h1>
            <div className="w-0 group-hover:w-full bg-orange h-2 transition-all duration-400 ease-in-out mt-2"></div>
          </div>
          <div className="flex self-start xl:self-auto">
            <div className="flex justify-center items-center gap-2 mr-3 bg-yellow-100 px-7 py-3  rounded-4xl  ">
              <span>
                <Star size={20} className="fill-yellow-400 text-yellow-400" />
              </span>
              <span className="flex font-semibold">4.8/5</span>
            </div>
            <div className="flex justify-center items-center bg-green-100 rounded-4xl px-7 py-3">
              <span className="flex justify-center items-center gap-2  font-semibold">
                {" "}
                <div className="w-3 h-3 rounded-full bg-green-500"></div> Open
                Now
              </span>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-start xl:items-center gap-2 flex-col xl:flex-row  ">
          <div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-3 text-red-500" />
              <span className="text-gray-600">
                123 Flavor Street, Foodie District
              </span>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 mr-3 text-blue-500" />
              <span className="text-gray-600"> (555) 123-4567</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-3 text-orange-500" />
              <span className="text-gray-600">11:00 AM - 10:00 PM</span>
            </div>
            <div className="flex items-center">
              <Globe className="w-5 h-5 mr-3 text-purple-500" />
              <span className="text-gray-600">
                {" "}
                www.foodpointrestaurant.com
              </span>
            </div>
          </div>
          <div className="xl:mr-10 ">
            <button
              onClick={handleReserveClick}
              className="p-4 px-10 bg-gradient-to-r from-orange to-orange-500 hover:from-orange-500 hover:to-orange rounded-2xl transition duration-300 text-white font-semibold cursor-pointer"
            >
              Reserve A Table
            </button>
          </div>
        </div>
      </section>
      <AnimatePresence>
        {isReserved && (
          <motion.main
          ref={reserveRef}
            exit={{ opacity: 0, y: -50, transition: { duration: 0.3 } }}
            className="md:w-[80%] w-full justify-center flex mt-10 md:mt-5 shadow-md shadow-orange rounded-2xl mb-8 "
          >
            <ReserveTable />
          </motion.main>
        )}
      </AnimatePresence>
      <TabsContainer menuCategories={menuCategories} reviews={reviews} />
    </main>
  );
};

export default RestaurantInfo;
