'use client'
import { setLocation } from '@/store/slices/locationSlice'
import React, { useState, useEffect, useRef } from 'react'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import { useDispatch, useSelector } from 'react-redux'

const cities = [
  'Mumbai',
  'Delhi',
  'Bangalore',
  'Hyderabad',
  'Ahmedabad',
  'Chennai',
  'Kolkata',
  'Pune',
  'Jaipur',
  'Surat',
  // Add more metro cities as needed
]

const MetroCityDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [filteredCities, setFilteredCities] = useState(cities)
  const locationFromState = useSelector((state) => state.location.location)
  const dispatch = useDispatch()
  const dropdownRef = useRef(null)

  const handleCitySelect = (city) => {
    dispatch(setLocation(city))
    setDropdownOpen(false)
  }

  const handleInputChange = (e) => {
    const query = e.target.value.toLowerCase()
    setFilteredCities(
      cities.filter((city) => city.toLowerCase().includes(query))
    )
    setDropdownOpen(true)
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div className='hero-search-section' ref={dropdownRef}>
      <HiOutlineLocationMarker className='hero-search-icon' />
      <input
        className='hero-input'
        type='text'
        placeholder={locationFromState || 'Location'}
        onFocus={() => setDropdownOpen(true)}
        onChange={handleInputChange}
      />
      {dropdownOpen && filteredCities.length > 0 && (
        <div className='dropdown-list custom-scrollbar'>
          {filteredCities.map((city) => (
            <div
              key={city}
              className='dropdown-item'
              onClick={() => handleCitySelect(city)}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MetroCityDropdown
