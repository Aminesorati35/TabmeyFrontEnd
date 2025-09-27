import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-white shadow-lg border-b border-gray-100'>
      <div className='max-w-7xl mx-auto px-6'>
        <div className='flex justify-between items-center h-16'>
          {/* Logo Section */}
          <div className='flex-shrink-0'>
            <h1 className='text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent hover:from-orange-600 hover:to-orange-700 transition-all duration-300 cursor-pointer'>
              Logo
            </h1>
          </div>

          {/* Navigation Links */}
          <div className='hidden md:block'>
            <ul className='flex items-center space-x-8'>
              <li>
                <Link 
                  href="/" 
                  className='text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group'
                >
                  Home
                  <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300'></span>
                </Link>
              </li>
              <li>
                <a 
                  href="#about" 
                  className='text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group'
                >
                  About Us
                  <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300'></span>
                </a>
              </li>
              <li>
                <a 
                  href="#menu" 
                  className='text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group'
                >
                  Menu
                  <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300'></span>
                </a>
              </li>
              <li>
                <a 
                  href="#testimonials" 
                  className='text-gray-700 hover:text-orange-500 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group'
                >
                  Testimonials
                  <span className='absolute bottom-0 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-300'></span>
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  className='bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:shadow-lg hover:scale-105'
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile menu button */}
          <div className='md:hidden'>
            <button className='text-gray-700 hover:text-orange-500 focus:outline-none focus:text-orange-500'>
              <svg className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar