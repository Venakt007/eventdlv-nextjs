import React from 'react'
import { Link } from 'react-router-dom'

const categoryStyles = {
  'food-and-drink': 'h-30 text-2xl lg:h-50 lg:text-2xl',
  adventure: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  entertainment: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  music: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  arts: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  sports: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  comedy: 'h-30 text-2xl lg:h-50 lg:text-2xl',
  business: 'h-30 text-2xl lg:h-50 lg:text-2xl',
}

const categories = [
  {
    name: 'FOOD & Drink',
    image: '/food and drink.svg',
    style: 'food-and-drink',
  },
  { name: 'ADVENTURE', image: '/Adventure.svg', style: 'adventure' },
  { name: 'Music', image: '/Music.svg', style: 'music' },
  { name: 'ARTS', image: '/Arts.svg', style: 'arts' },
  { name: 'SPORTS', image: '/Sports.svg', style: 'sports' },
  { name: 'COMEDY', image: '/Workshop.svg', style: 'comedy' },
  { name: 'PLAY', image: '/Adventure.svg', style: 'entertainment' },
  { name: 'BUSINESS', image: '/Business.svg', style: 'business' },
]

export const Category = () => {
  return (
    <div className='py-8 px-6 lg:py-8 lg:px-12 bg-white'>
      <h1 className='text-black text-4xl font-light mb-6'>Category</h1>

      {/* Large screen: 4 categories per row */}
      <div className='hidden lg:grid lg:grid-cols-4 lg:gap-6'>
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/category/${category.name}`}
            className={`flex flex-row items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <img
              src={category.image}
              alt={category.name}
              className='w-12 h-12 lg:w-20 lg:h-20 mr-4'
            />
            <div>
              <span className='text-orange-500'>"</span>
              {category.name}
              <span className='text-orange-500'>"</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Small screen: flex layout, image and name on the same line */}
      <div className='lg:hidden grid grid-cols-2 gap-4'>
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/category/${category.name}`}
            className={`flex items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <p className='font-medium text-center flex-grow'>
              <span className='text-orange-500'>"</span>
              {category.name}
              <span className='text-orange-500'>"</span>
            </p>
            <img
              src={category.image}
              alt={category.name}
              className='w-10 h-10 mr-2' // Add margin to space out the image and name
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
