import React from 'react'

const RestaurantSkeleton = () => {
  return (
<div role="status" className="animate-pulse   flex-col gap-5 md:flex md:items-center w-[75%]  mt-9">
    <div className="flex items-center justify-center   bg-gray-300 rounded-sm sm:w-[80%] dark:bg-gray-300 h-140">
    </div>
    <div className="w-[80%]">
        <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-300 mb-4"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-300 max-w-[480px] mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-300 mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-300 max-w-[440px] mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-300 max-w-[460px] mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-300 max-w-[360px]"></div>
    </div>
    <span className="sr-only">Loading...</span>
</div>

  )
}

export default RestaurantSkeleton
