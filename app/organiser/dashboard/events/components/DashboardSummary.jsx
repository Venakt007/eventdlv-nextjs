import React from "react"
import Chart from "react-apexcharts"

const DashboardSummary = () => {
  const data = {
    series: [
      {
        name: "Product A",
        data: [5, 7, 6, 9, 10, 8, 12],
      },
      {
        name: "Product B",
        data: [3, 4, 5, 6, 8, 7, 9],
      },
    ],
    categories: [
      "Apr 30",
      "May 5",
      "May 10",
      "May 15",
      "May 20",
      "May 25",
      "May 30",
    ],
  }

  const options = {
    chart: {
      type: "area",
      stacked: true,
      height: 350,
    },
    xaxis: {
      categories: data.categories,
    },
    dataLabels: {
      enabled: false,
    },
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
      {/* Summary Boxes */}
      <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Total Events */}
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
        {/* Total Tickets */}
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
        {/* Total Revenue */}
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
        {/* Music Events */}
        <div className="bg-white shadow-lg rounded-lg p-4 flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Music Events</h2>
          <p className="text-4xl font-bold">200</p>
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

      {/* Revenue Overview on the Right */}
      <div className="p-4 bg-white rounded-lg shadow flex flex-col">
        <h3 className="text-lg font-medium mb-4">Revenue Overview</h3>
        <div className="flex-grow">
          <Chart
            options={options}
            series={data.series}
            type="area"
            height={280}
          />
        </div>
      </div>
    </div>
  )
}

export default DashboardSummary
