"use client"

import { useEffect } from "react"

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6">
      <div className="bg-white shadow-md rounded-lg p-8 text-center">
        <h2 className="text-2xl font-semibold text-red-600 mb-4">
          Oops! Something went wrong.
        </h2>
        <p className="text-gray-700 mb-6">
          An unexpected error occurred. Please try refreshing the page or
          contact support if the issue persists.
        </p>
        <button
          onClick={reset}
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-all duration-300"
        >
          Try Again
        </button>
      </div>
      <p className="mt-4 text-gray-500 text-sm">
        Error details have been logged for further investigation.
      </p>
    </div>
  )
}
