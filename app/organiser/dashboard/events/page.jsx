"use client"

import React, { useState } from "react"
import { useGetAllEventByOrgId } from "@/api/react-query/queries"
import { useSelector } from "react-redux"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import DashboardSummary from "./components/DashboardSummary"
import Link from "next/link"
import Loader4 from "@/components/ui/Loading4"

const EventSections = () => {
  const { user } = useSelector((state) => state.auth)
  const [activeTab, setActiveTab] = useState("upcoming")

  const {
    data: eventsData = [],
    isLoading,
    error,
  } = useGetAllEventByOrgId(user?.organiser?._id, activeTab)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader4 />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-4 text-red-500">
        Error loading events. Please try again later.
      </div>
    )
  }

  // Filter events based on their status
  const upcomingEvents = eventsData.filter(
    (event) => new Date(event.eventStartDate) > new Date()
  )
  const pastEvents = eventsData.filter(
    (event) => new Date(event.eventStartDate) < new Date()
  )
  const cancelledEvents = eventsData.filter(
    (event) => event.status === "cancelled"
  )

  const renderEventsTable = (events) => {
    if (events.length === 0) {
      return <div className="text-center py-4">No events found.</div>
    }

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Price</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event._id}>
              <TableCell>
                {" "}
                <Link href={`/organiser/dashboard/events/${event._id}`}>
                  {event.title}
                </Link>
              </TableCell>
              <TableCell>
                {new Date(event.eventStartDate).toLocaleDateString()}
              </TableCell>
              <TableCell>{event.city}</TableCell>
              <TableCell>{event.category}</TableCell>
              <TableCell>
                {event.priceRange?.min
                  ? `₹${event.priceRange.min.toFixed(2)}`
                  : "Free"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  return (
    <div className="p-4">
      <DashboardSummary />

      <div className="mb-4 flex space-x-4 text-lg border-b border-gray-300 pb-2">
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`py-2 ${
            activeTab === "upcoming"
              ? "text-red-500 border-b-2 border-red-500"
              : "text-gray-600"
          }`}
        >
          Upcoming Events
        </button>
        <button
          onClick={() => setActiveTab("past")}
          className={`py-2 ${
            activeTab === "past"
              ? "text-red-500 border-b-2 border-red-500"
              : "text-gray-600"
          }`}
        >
          Past Events
        </button>
        <button
          onClick={() => setActiveTab("cancelled")}
          className={`py-2 ${
            activeTab === "cancelled"
              ? "text-red-500 border-b-2 border-red-500"
              : "text-gray-600"
          }`}
        >
          Cancelled Events
        </button>
      </div>

      {activeTab === "upcoming" && renderEventsTable(upcomingEvents)}
      {activeTab === "past" && renderEventsTable(pastEvents)}
      {activeTab === "cancelled" && renderEventsTable(cancelledEvents)}
    </div>
  )
}

export default EventSections
