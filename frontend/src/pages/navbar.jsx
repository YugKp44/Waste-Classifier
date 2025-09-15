import React, { useState } from 'react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="h-20 bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <a href='/' className="flex items-center space-x-3 group">
              <div className="relative">
                <img 
                  src="./images/waste-bin.png" 
                  alt="EcoClassify Logo" 
                  className='w-12 h-12 transition-transform duration-300 group-hover:scale-110' 
                />
                <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div>
                <h1 className='text-white text-2xl font-bold tracking-tight'>EcoClassify</h1>
                <p className='text-emerald-100 text-xs font-medium'>Smart Waste Sorting</p>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center space-x-8'>
            <a href='/' className='text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 relative group'>
              Home
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-200 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href='#features' className='text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 relative group'>
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-200 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href='#about' className='text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 relative group'>
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-200 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <button className='bg-white text-emerald-600 px-6 py-2 rounded-full font-semibold hover:bg-emerald-50 transition-colors duration-300 shadow-md hover:shadow-lg'>
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className='md:hidden'>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className='text-white hover:text-emerald-200 transition-colors duration-300'
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className='md:hidden bg-emerald-600 rounded-lg mt-2 py-4 px-4 space-y-3 shadow-lg'>
            <a href='/' className='block text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 py-2'>Home</a>
            <a href='#features' className='block text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 py-2'>Features</a>
            <a href='#about' className='block text-white text-lg font-medium hover:text-emerald-200 transition-colors duration-300 py-2'>About</a>
            <button className='w-full bg-white text-emerald-600 px-6 py-3 rounded-full font-semibold hover:bg-emerald-50 transition-colors duration-300 shadow-md mt-4'>
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar