import React from 'react'
import { Agbalumo } from 'next/font/google';
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});
const RestaurantAbout = () => {
  return (
    <main className='p-4'>
       <h1 className={`text-5xl text-orange font-bold flex justify-center items-center mt-4 ${agbalumo.className}`}>
                  About Food Point Restaurant
      </h1>
      <div className='w-full h-1 bg-orange-300 mt-8'></div>
      <div className='mt-12'>
                <div className="prose prose-lg max-w-none text-gray-600 ">
                  <p className="text-lg leading-relaxed mb-6">
                    Welcome to Food Point Restaurant, where the rich culinary traditions of China and Thailand come together 
                    in perfect harmony. Since our establishment in 2015, we have been dedicated to serving authentic, 
                    high-quality dishes that transport you straight to the bustling streets of Beijing and Bangkok.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-8 my-8">
                    <div className="bg-gradient-to-br from-orange-100 to-red-100 p-6 rounded-xl">
                      <h3 className="text-xl font-bold mb-3 text-orange-700">Our Story</h3>
                      <p>Founded by Chef Lin Wei and Chef Somchai, both with over 20 years of experience in their respective 
                      cuisines. Our mission is to bring you the most authentic flavors using traditional cooking methods 
                      and the freshest ingredients.</p>
                    </div>
                    
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-xl">
                      <h3 className="text-xl font-bold mb-3 text-blue-700">What Makes Us Special</h3>
                      <p>We import specialty ingredients directly from China and Thailand, use traditional wok cooking 
                      techniques, and our chefs have trained in the authentic regions of both cuisines to ensure 
                      every dish meets the highest standards.</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Hours & Location</h3>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Opening Hours</h4>
                        <ul className="text-gray-600 space-y-1">
                          <li>Monday - Thursday: 11:00 AM - 9:30 PM</li>
                          <li>Friday - Saturday: 11:00 AM - 10:30 PM</li>
                          <li>Sunday: 12:00 PM - 9:00 PM</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-2">Services</h4>
                        <ul className="text-gray-600 space-y-1">
                          <li>✓ Dine-in</li>
                          <li>✓ Takeout</li>
                          <li>✓ Delivery</li>
                          <li>✓ Catering</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

      </div>
    </main>
  )
}

export default RestaurantAbout
