import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const SingleRestaurant = ({restaurant,isMiddle}) => {
  return (
    <Link
      href={`restaurant/${restaurant.id}`}
      className={`flex flex-col  rounded  shadow-md p-5 pb-10 gap-2 hover:scale-105 transition duration-300 cursor-pointer  ${
        isMiddle ? "md:shadow-xl md:shadow-orange-300 shadow-orange-200 md:translate-y-3" : "shadow-md shadow-orange-200"
      }`}
    >
      <div className="h-55 overflow-hidden rounded-t">
        <Image
          width={600} height={0}
          className="w-full"
          src="https://plus.unsplash.com/premium_photo-1661883237884-263e8de8869b?q=80&w=1189&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>
      <div className="flex justify-between ">
        <h1 className="text-gray-500 w-[60%] capitalize">
          {/* Food Point Restaurant (Chinese & Thai)  */}
          {restaurant.name}
        </h1>
        <div className="flex justify-center items-center gap-2 mr-2  ">
          <span>
            {" "}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-5 fill-current text-yellow-400">
              <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
            </svg>
          </span>
          <span className="flex">4.8/5</span>
        </div>
        
      </div>
      <div>
        <h1 className="font-bold capitalize">
          {/* Marrakech, Maroc */}
          {restaurant.address}
          
          </h1>
      </div>
    </Link>
  )
}

export default SingleRestaurant
