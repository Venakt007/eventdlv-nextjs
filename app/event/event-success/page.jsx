"use client"

import React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useGetEventById } from "@/api/react-query/queries"
import Loader2 from "@/components/ui/Loader2"
import { clearEventFromLocalStorage } from "@/store/LocalStorage"

const EventSuccessPage = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const eventId = searchParams.get("eventId")
  clearEventFromLocalStorage()

  const { data: eventData, isLoading, error } = useGetEventById(eventId)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center  justify-center min-h-screen bg-gray-100">
        <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-xl w-full">
          <h1 className="text-2xl font-bold mb-6  text-red-500">
            Error Fetching Event Details
          </h1>
          <p className="text-gray-600 mb-8">
            Unable to retrieve event information. Please try again later.
          </p>
          <button
            onClick={() => router.push("/events")}
            className="bg-black text-white hover:bg-gray-800"
          >
            Go To Event List
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-xl w-full">
        <h1 className="text-4xl mb-6 font-light koulen-font">
          <span className="text-black">Event</span>{" "}
          <span className="text-orange-500">Created Successfully</span>
        </h1>

        <p className="text-gray-600 mb-8 text-base">
          Your event is created successfully. You can check this event now or
          you can find it later on the events tab.
        </p>

        <div className="flex justify-center space-x-4">
          <button
            onClick={() => router.push("/events")}
            className=" text-black border-orange-500 border-2 p-2 rounded-md"
          >
            Go button Event List
          </button>

          <button
            onClick={() => router.push(`/event/${eventId}`)}
            className="  text-black border-orange-500 border-2 p-2 rounded-md"
          >
            See This Event
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventSuccessPage
