'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

// Manual imports for all category images
import FoodAndDrinkIcon from 'assets/category/foodanddrink.svg'
import AdventureIcon from 'assets/category/Adventure.svg'
import MusicIcon from 'assets/category/Music.svg'
import ArtsIcon from 'assets/category/Arts.svg'
import SportsIcon from 'assets/category/Sports.svg'
import ComedyIcon from 'assets/category/Workshop.svg'
import EntertainmentIcon from 'assets/category/Adventure.svg'
import BusinessIcon from 'assets/category/Business.svg'

const categoryStyles = {
  'food-and-drink': 'h-30 text-xl lg:h-50 lg:text-2xl',
  adventure: 'h-30 text-xl lg:h-50 lg:text-2xl',
  seminar: 'h-30 text-xl lg:h-50 lg:text-2xl',
  music: 'h-30 text-xl lg:h-50 lg:text-2xl',
  arts: 'h-30 text-xl lg:h-50 lg:text-2xl',
  sports: 'h-30 text-xl lg:h-50 lg:text-2xl',
  comedy: 'h-30 text-xl lg:h-50 lg:text-2xl',
  business: 'h-30 text-xl lg:h-50 lg:text-2xl',
}

const categories = [
  {
    name: 'FOOD',
    image: FoodAndDrinkIcon,
    style: 'food-and-drink',
  },
  {
    name: 'ADVENTURE',
    image: AdventureIcon,
    style: 'adventure',
  },
  {
    name: 'Music',
    image: MusicIcon,
    style: 'music',
  },
  {
    name: 'ARTS',
    image: ArtsIcon,
    style: 'arts',
  },
  {
    name: 'SPORTS',
    image: SportsIcon,
    style: 'sports',
  },
  {
    name: 'COMEDY',
    image: ComedyIcon,
    style: 'comedy',
  },
  {
    name: 'Seminar',
    image: EntertainmentIcon,
    style: 'seminar',
  },
  {
    name: 'BUSINESS',
    image: BusinessIcon,
    style: 'business',
  },
]

export const Category = () => {
  return (
    <div className='common-container'>
      <h1 className='text-black text-4xl font-light mb-6'>Category</h1>

      {/* Large screen: 4 categories per row */}
      <div className='hidden lg:grid lg:grid-cols-4 lg:gap-6'>
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/category/${category.name}`}
            className={`flex flex-row items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <Image
              src={category.image}
              alt={category.name}
              width={80}
              height={80}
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
            href={`/category/${category.name}`}
            className={`flex items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <p className='koulen-font font-medium text-center flex-grow '>
              <span className='text-orange-500'>"</span>
              {category.name}
              <span className='text-orange-500'>"</span>
            </p>
            <Image
              src={category.image}
              alt={category.name}
              width={40}
              height={40}
              className='w-10 h-10 mr-2'
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"

// Manual imports for all category images
import FoodAndDrinkIcon from "assets/category/foodanddrink.svg"
import AdventureIcon from "assets/category/Adventure.svg"
import MusicIcon from "assets/category/Music.svg"
import ArtsIcon from "assets/category/Arts.svg"
import SportsIcon from "assets/category/Sports.svg"
import ComedyIcon from "assets/category/Workshop.svg"
import EntertainmentIcon from "assets/category/Adventure.svg"
import BusinessIcon from "assets/category/Business.svg"

const categoryStyles = {
  "food-and-drink": "h-30 text-xl lg:h-50 lg:text-2xl",
  adventure: "h-30 text-xl lg:h-50 lg:text-2xl",
  seminar: "h-30 text-xl lg:h-50 lg:text-2xl",
  music: "h-30 text-xl lg:h-50 lg:text-2xl",
  arts: "h-30 text-xl lg:h-50 lg:text-2xl",
  sports: "h-30 text-xl lg:h-50 lg:text-2xl",
  comedy: "h-30 text-xl lg:h-50 lg:text-2xl",
  business: "h-30 text-xl lg:h-50 lg:text-2xl",
}

const categories = [
  {
    name: "FOOD",
    image: FoodAndDrinkIcon,
    style: "food-and-drink",
  },
  {
    name: "ADVENTURE",
    image: AdventureIcon,
    style: "adventure",
  },
  {
    name: "Music",
    image: MusicIcon,
    style: "music",
  },
  {
    name: "ARTS",
    image: ArtsIcon,
    style: "arts",
  },
  {
    name: "SPORTS",
    image: SportsIcon,
    style: "sports",
  },
  {
    name: "COMEDY",
    image: ComedyIcon,
    style: "comedy",
  },
  {
    name: "Seminar",
    image: EntertainmentIcon,
    style: "seminar",
  },
  {
    name: "BUSINESS",
    image: BusinessIcon,
    style: "business",
  },
]

export const Category = () => {
  return (
    <div className="common-container">
      <h1 className="text-black text-4xl font-light mb-6 koulen-font">
        Category
      </h1>

      {/* Large screen: 4 categories per row */}
      <div className="hidden lg:grid lg:grid-cols-4 lg:gap-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/category/${category.name}`}
            className={`flex flex-row items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <Image
              src={category.image}
              alt={category.name}
              width={80}
              height={80}
              className="w-12 h-12 lg:w-20 lg:h-20 mr-4"
            />
            <div>
              <span className="text-orange-500">"</span>
              <span className="koulen-font">{category.name}</span>
              <span className="text-orange-500">"</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Small screen: flex layout, image and name on the same line */}
      <div className="lg:hidden grid grid-cols-2 gap-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/category/${category.name}`}
            className={`flex items-center bg-white p-4 rounded-3xl shadow-lg transition-transform hover:scale-105 ${
              categoryStyles[category.style]
            }`}
          >
            <p className="koulen-font font-medium text-center flex-grow">
              <span className="text-orange-500">"</span>
              {category.name}
              <span className="text-orange-500">"</span>
            </p>
            <Image
              src={category.image}
              alt={category.name}
              width={40}
              height={40}
              className="w-10 h-10 mr-2"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
