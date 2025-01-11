"use client"

import React from "react"
import dynamic from "next/dynamic" // Dynamic import for ApexCharts
import { useSelector } from "react-redux"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

// Dynamically import ApexCharts to avoid server-side rendering issues
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false })

const OrganiserDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  const router = useRouter()

  if (user.userType !== "organiser") {
    toast.info("You are not an organiser.")
    router.push("/organiser/dashboard/settings/application")
  }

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
          size: "60%",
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
    stroke: {
      show: true,
      width: 4,
      colors: ["#fff"],
      lineCap: "round",
    },
  }
  const ticketsSeries = [60, 40]

  // Gender Data
  const genderOptions = {
    chart: {
      type: "pie",
    },
    labels: ["Male", "Female", "Others"],
    colors: ["#96B9B5", "#FF6B6B", "#000"],
    legend: {
      position: "bottom",
    },
  }
  const genderSeries = [60, 40, 0]

  return (
    <div className="container mx-auto px-4 py-8 font-sans">
      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white shadow-lg rounded-lg p-4 flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Total Events</h2>
          <p className="text-4xl font-bold">1000</p>
          <div className="flex items-center gap-2">
            <span className="bg-green-100 text-green-600 rounded-full px-3 py-1 text-sm flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 10l4 4L19 5"
                />
              </svg>
              +10.11%
            </span>
            <span className="text-gray-500 text-sm">Then Last Month</span>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-4 flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Total Tickets</h2>
          <p className="text-4xl font-bold">20,000</p>
          <div className="flex items-center gap-2">
            <span className="bg-green-100 text-green-600 rounded-full px-3 py-1 text-sm flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 10l4 4L19 5"
                />
              </svg>
              +10.11%
            </span>
            <span className="text-gray-500 text-sm">Then Last Month</span>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-4 flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Total Revenue</h2>
          <p className="text-4xl font-bold">100,000</p>
          <div className="flex items-center gap-2">
            <span className="bg-green-100 text-green-600 rounded-full px-3 py-1 text-sm flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 10l4 4L19 5"
                />
              </svg>
              +10.11%
            </span>
            <span className="text-gray-500 text-sm">Then Last Month</span>
          </div>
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

      {/* Transaction History and Gender Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
        {/* Transaction History */}
        <div className="bg-white shadow-lg rounded-lg p-4 col-span-2">
          <h2 className="text-lg font-semibold">Transaction History</h2>
          <table className="w-full mt-4">
            <thead>
              <tr>
                <th className="text-left">Transaction ID</th>
                <th className="text-left">Date</th>
                <th className="text-left">Method</th>
                <th className="text-left">Status</th>
                <th className="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>10xxxxxxxx01</td>
                <td>Jun 20, 2024</td>
                <td>Card</td>
                <td>Successful</td>
                <td className="text-right">120.00</td>
              </tr>
              <tr>
                <td>10xxxxxxxx01</td>
                <td>Jun 20, 2024</td>
                <td>UPI</td>
                <td>Successful</td>
                <td className="text-right">500.00</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Gender Chart */}
        <div className="bg-white shadow-lg rounded-lg p-4">
          <h2 className="text-lg font-semibold">Gender</h2>
          <Chart
            options={genderOptions}
            series={genderSeries}
            type="pie"
            height={250}
          />
        </div>
      </div>
    </div>
  )
}

export default OrganiserDashboard
