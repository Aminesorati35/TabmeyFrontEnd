"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const ShowImages  = ({images}) => {
    
    const [currentIndex, setCurrentIndex] = useState(0)
    
    const handlePreviousImage = () => {
        if(currentIndex === 0){
            setCurrentIndex(images.length - 1)
        } else {
            setCurrentIndex(currentIndex - 1)
        }
    }
    
    const handleNextImage = () => {
        if(currentIndex === (images.length - 1)){
            setCurrentIndex(0)
        } else {
            setCurrentIndex(currentIndex + 1)
        }
    }

    return (
        <div className='flex justify-center items-center px-5 xl:w-[75%] w-full  mt-9 '>
            <div className='xl:w-[80%] w-full flex justify-center items-center relative group '>
                <Image 
                    alt={`Image ${currentIndex + 1}`} 
                    src={images[currentIndex]} 
                    width={1000} 
                    height={10} 
                    className='xl:h-140 h-100 w-[100%] object-cover rounded-2xl shadow-xl'
                />
                
                {/* Navigation Buttons */}
                <button 
                    onClick={handlePreviousImage} 
                    className='absolute left-4 p-3 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg rounded-full cursor-pointer
                             opacity-100 scale-110 xl:scale-0 xl:opacity-0 group-hover:opacity-100 hover:bg-white group-hover:scale-110 
                             transition-all duration-300 ease-in-out z-10'
                    aria-label="Previous image"
                >
                    <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                
                <button 
                    onClick={handleNextImage} 
                    className='absolute right-4 p-3 bg-white/90 backdrop-blur-sm border border-gray-200 shadow-lg rounded-full cursor-pointer
                             opacity-100 scale-110 xl:scale-0 xl:opacity-0 group-hover:opacity-100 hover:bg-white group-hover:scale-110 
                             transition-all duration-300 ease-in-out z-10'
                    aria-label="Next image"
                >
                    <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
                
                {/* Dot Indicators */}
                <div className='flex gap-3 items-center justify-center absolute bottom-4 left-1/2 transform -translate-x-1/2 
                               bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full'>
                    {images.map((_, i) => (
                        <button
                            key={i} 
                            className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer ${
                                i === currentIndex 
                                    ? "bg-white shadow-lg" 
                                    : "bg-white/60 hover:bg-white/80"
                            }`}
                            onClick={() => setCurrentIndex(i)}
                            aria-label={`Go to image ${i + 1}`}
                        />
                    ))}
                </div>
                
                {/* Image Counter */}
                <div className='absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium'>
                    {currentIndex + 1} / {images.length}
                </div>
            </div>  
        </div>
    )
}

export default ShowImages