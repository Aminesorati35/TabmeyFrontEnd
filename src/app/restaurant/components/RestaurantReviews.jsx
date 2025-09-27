import { Star } from 'lucide-react';
import React from 'react'
import { Agbalumo } from 'next/font/google';
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});

const RestaurantReviews = ({reviews}) => {
    const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        size={16} 
        className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
      />
    ));
  };
  return (
    <main className='p-4'>
       <h1 className={`text-5xl text-orange font-bold flex justify-center items-center mt-4 ${agbalumo.className}`}>
                  Customer Reviews
      </h1>
      <div className='w-full h-1 bg-orange-300 mt-8'></div>
      <div className='mt-12'>
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center mb-2">
                    <div className="flex items-center mr-4">
                      {renderStars(5)}
                    </div>
                    <span className="text-3xl font-bold text-gray-800">4.8</span>
                    <span className="text-gray-600 ml-2">out of 5 stars</span>
                  </div>
                  <p className="text-gray-600">Based on 324 reviews</p>
                </div>

                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <div key={index} className="bg-gray-50 p-6 rounded-xl border-l-4 border-b-4 border-orange">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center mb-2">
                            <h4 className="font-semibold text-gray-800 mr-3">{review.name}</h4>
                            <div className="flex items-center">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                          <p className="text-sm text-gray-500">{review.date}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <button className="flex items-center hover:text-orange-600 transition-colors duration-200">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V9a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905V9M14 10L7 20"/>
                          </svg>
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-center mt-8">
                  <button className="bg-gradient-to-r from-orange to-orange-500 text-white px-6 py-3 rounded-xl cursor-pointer font-semibold hover:from-orange-500 hover:to-orange transform hover:scale-105 transition duration-300">
                    Write a Review
                  </button>
                </div>
      </div>
    </main>
  )
}

export default RestaurantReviews
