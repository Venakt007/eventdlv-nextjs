"use client"
import React, { use } from "react"
import { useGetEventById } from "@/api/react-query/queries"
import dynamic from "next/dynamic" // Dynamic import for ApexCharts
import { EventSkeleton } from "@/components/shared/EventSkeleton"

// Dynamically import ApexCharts to avoid server-side rendering issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false })

const OrganizerEvent = ({ params }) => {
  const { eventId } = use(params)
  const { data: eventData, isLoading, error } = useGetEventById(eventId)

  if (isLoading) {
    return (
      <>
        <EventSkeleton />
      </>
    )
  }

  if (error) {
    return <p>Error loading event: {error.message}</p>
  }

  if (!eventData) {
    return <p>No event data found.</p>
  }

  const event = eventData // Use fetched event data

  // Weekly Overview Data
  const weeklyOptions = {
    chart: {
      type: "bar",
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 5,
        horizontal: false,
        columnWidth: "45%",
      },
    },
    colors: ["#96B9B5"],
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    },
    grid: {
      borderColor: "#f1f1f1",
    },
  }
  const weeklySeries = [
    {
      name: "Earnings",
      data: [30, 50, 40, 60, 70, 50, 90],
    },
  ]

  // Tickets Sales Data
  const ticketsOptions = {
    chart: {
      type: "donut",
    },
    labels: ["Tickets Sold", "Left Tickets"],
    colors: ["#EDC46D", "#E86154"],
    legend: {
      position: "bottom",
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: "20px",
              color: undefined,
              offsetY: -10,
            },
            value: {
              show: true,
              fontSize: "16px",
              color: "#000",
              offsetY: 10,
            },
          },
        },
      },
    },
  }
  const ticketsSeries = [60, 40]

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 font-sans">
      {/* Event Header */}
      <div className="flex mb-6">
        <img
          src={event.bannerImage}
          alt={event.title}
          className="rounded-lg shadow-md w-1/2 h-64 object-cover"
        />
        <div className="ml-4 flex flex-col justify-start gap-5 bg-white rounded-3xl p-4">
          <p className="text-lg">
            <strong>Title:</strong> {event.title}
          </p>
          <p className="text-lg">
            <strong>Location:</strong> {event.eventVenue.name}
          </p>
          <p className="text-lg">
            <strong>Date:</strong> {event.eventStartDate} - {event.eventEndDate}
          </p>
          <p className="text-lg">
            <strong>Price:</strong> ₹
            {event.ticketInfo.map((ticket) => ticket.price).join(", ")}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        {/* Weekly Overview */}
        <div className="bg-white shadow-lg rounded-lg p-4 col-span-2">
          <h2 className="text-lg font-semibold">Weekly Overview</h2>
          <Chart
            options={weeklyOptions}
            series={weeklySeries}
            type="bar"
            height={250}
          />
        </div>

        {/* Tickets Sales */}
        <div className="bg-white shadow-lg rounded-lg p-4">
          <h2 className="text-lg font-semibold">Tickets Sales</h2>
          <Chart
            options={ticketsOptions}
            series={ticketsSeries}
            type="donut"
            height={250}
          />
        </div>
      </div>

      {/* Bookings Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">Bookings</h3>
        <p>No bookings found.</p>
      </div>
    </div>
  )
}

export default OrganizerEvent
