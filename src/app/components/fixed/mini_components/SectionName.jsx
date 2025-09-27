import React from 'react'
import { Agbalumo } from "next/font/google";
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});
const SectionName = ({label}) => {
  return (
    <div className="group  ">
        <h1 className={`text-orange font-bold text-6xl text-center  ${agbalumo.className}`}>{label}</h1>
        <div className="h-2 w-0 group-hover:w-full bg-orange mt-3 transition-all duration-400 ease-in-out"></div>
      </div>
  )
}

export default SectionName
