"use client"
import React from "react"
import { useSelector } from "react-redux"

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center">
      {/* Big "404" with clock in the middle */}
      <div className="flex items-center text-8xl font-bold text-gray-800">
        <span>4</span>
        <div className="w-16 h-16 mx-2 border-4 border-gray-800 rounded-full flex items-center justify-center">
          {/* Clock Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            className="w-8 h-8 text-gray-800"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v6l4 2"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 12C6.477 12 2 16.477 2 22h20c0-5.523-4.477-10-10-10z"
            />
          </svg>
        </div>
        <span>4</span>
      </div>

      {/* Message */}
      <p className="text-lg text-gray-600 mt-4">
        We are sorry :( the page you requested cannot be found.
      </p>

      {/* Button to Home Page */}
      <a
        href="/"
        className="mt-6 px-6 py-3 text-black text-lg  rounded-xl hover:bg-gray-100 border-2"
      >
        Home Page
      </a>
    </div>
  )
}
