"use client"

import React, { use, useState } from "react"
import ReactPaginate from "react-paginate"

// Importing images
const MUSIC =
  "https://res.cloudinary.com/dphwk3hos/image/upload/v1727236152/7664598_qstuwp.jpg"
const ADVENTURE =
  "https://res.cloudinary.com/dphwk3hos/image/upload/v1727236151/2109.i126.011.S.m005.c13.climber_alpinist_lzol7n.jpg"
const FOOD =
  "https://res.cloudinary.com/dphwk3hos/image/upload/v1727236138/8810176_jffvwh.jpg"

import WORKSHOPS from "assets/category/Workshop.svg"
import ARTS from "assets/category/Arts.svg"
import SPORTS from "assets/category/Sports.svg"
import BUSINESS from "assets/category/Business.svg"

import EventCard from "@/components/shared/EventCard"
import { useGetAllPublisedEvent } from "@/api/react-query/queries"
import { CardSkeleton } from "@/components/shared/CardSkeleton"

import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  PaginationContent,
} from "@/components/ui/pagination"

const CategoryPage = ({ params }) => {
  const { categoryname } = use(params)

  const [currentPage, setCurrentPage] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortOption, setSortOption] = useState("default")
  const eventsPerPage = 5

  // Define state hooks for each filter
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [minTicketsAvailable, setMinTicketsAvailable] = useState("")
  const [maxTicketsAvailable, setMaxTicketsAvailable] = useState("")
  const [minEventDuration, setMinEventDuration] = useState("")
  const [maxEventDuration, setMaxEventDuration] = useState("")
  const [isPaid, setIsPaid] = useState("")

  const defaultFilters = {
    page: currentPage,
    limit: eventsPerPage,
    isOffline: "",
    title: searchQuery,
    city: "",
    category: categoryname,
    isPublished: "",
    isPaid: isPaid,
    hashtagIds: "",
    startDate: "",
    endDate: "",
    sortBy: sortOption,
    minPrice: minPrice,
    maxPrice: maxPrice,
    minTicketsAvailable: minTicketsAvailable,
    maxTicketsAvailable: maxTicketsAvailable,
    minEventDuration: minEventDuration
      ? parseInt(minEventDuration) * 3600000
      : "",
    maxEventDuration: maxEventDuration
      ? parseInt(maxEventDuration) * 3600000
      : "",
  }

  const categoryImages = {
    MUSIC,
    ADVENTURE,
    ARTS,
    BUSINESS,
    FOOD,
    SPORTS,
    WORKSHOPS,
  }

  const {
    data: categoryEvents,
    isLoading: categoryloading,
    error: categoryerror,
  } = useGetAllPublisedEvent(defaultFilters)

  console.log(categoryEvents)

  const eventList = categoryEvents?.data?.events

  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
    setCurrentPage(0) // Reset to the first page on search
  }

  const handleSortChange = (e) => {
    setSortOption(e.target.value)
    setCurrentPage(0) // Reset to the first page on sort change
  }

  const backgroundImage = categoryImages[categoryname] || MUSIC
  const eventListSafe = eventList || []

  // Apply filtering
  const filteredEventList = searchQuery
    ? eventListSafe.filter(
        (event) =>
          event &&
          event.title &&
          event.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : eventListSafe

  const sortEvents = (events) => {
    switch (sortOption) {
      case "priceLowToHigh":
        return [...events].sort((a, b) => a.priceRange.min - b.priceRange.min)
      case "priceHighToLow":
        return [...events].sort((a, b) => b.priceRange.min - a.priceRange.min)
      case "alphabetical":
        return [...events].sort((a, b) => {
          const nameA = a.title || ""
          const nameB = b.title || ""
          return nameA.localeCompare(nameB)
        })
      default:
        return events
    }
  }

  // Apply sorting
  const filteredAndSortedEventList = sortEvents(filteredEventList)

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage - 1)
    }
  }

  const totalPages = categoryEvents?.data?.totalPages

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Header and Search section */}
      <div
        className="relative w-full h-[326px] bg-cover bg-center"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay div for the dark effect */}
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl">
            {categoryname !== "event" ? categoryname : "All Event"}
          </h1>
          <input
            type="text"
            placeholder="Search events..."
            className="mt-5 w-1/2 p-3 bg-white text-black rounded-full outline-none"
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:mt-10 lg:ml-10">
        {/* Filters Section */}
        <div className="w-full lg:w-1/6 p-5">
          <div className="flex flex-wrap gap-4 mb-6">
            {/* Price Range Filter */}
            {/* Free/Paid Filter */}
            <select
              className="w-full p-2 rounded border"
              value={isPaid}
              onChange={(e) => setIsPaid(e.target.value)}
            >
              <option value="">All Events</option>
              <option value="true">Paid</option>
              <option value="false">Free</option>
            </select>
            <input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="w-full p-2 rounded border"
            />
            <input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full p-2 rounded border"
            />

            {/* Tickets Available Filter */}
            <input
              type="number"
              placeholder="Min Tickets Available"
              value={minTicketsAvailable}
              onChange={(e) => setMinTicketsAvailable(e.target.value)}
              className="w-full p-2 rounded border"
            />
            <input
              type="number"
              placeholder="Max Tickets Available"
              value={maxTicketsAvailable}
              onChange={(e) => setMaxTicketsAvailable(e.target.value)}
              className="w-full p-2 rounded border"
            />

            {/* Event Duration Filter */}
            <input
              type="number"
              placeholder="Min Event Duration (hours)"
              value={minEventDuration}
              onChange={(e) => setMinEventDuration(e.target.value)}
              className="w-full p-2 rounded border"
            />
            <input
              type="number"
              placeholder="Max Event Duration (hours)"
              value={maxEventDuration}
              onChange={(e) => setMaxEventDuration(e.target.value)}
              className="w-full p-2 rounded border"
            />
          </div>
        </div>

        <div className="w-full lg:w-3/4 p-5">
          {/* Sorting Section */}
          <div className="flex flex-wrap gap-4 mb-6">
            <button className="bg-blue-500 text-white pl-4 pr-4 p-2 rounded-lg">
              Trekking
            </button>
            <button className="bg-blue-500 text-white pl-4 pr-4 p-2 rounded-lg">
              Camping
            </button>
            <button className="bg-blue-500 text-white pl-4 pr-4 p-2 rounded-lg">
              Safari
            </button>
            <select
              className="pl-2 pr-2 rounded-lg border bg-white"
              value={sortOption}
              onChange={handleSortChange}
            >
              <option value="default">Sort by</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
              <option value="alphabetical">Alphabetical Order</option>
            </select>
          </div>

          {/* Events Display */}
          {categoryloading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <CardSkeleton count={15} />
            </div>
          ) : filteredAndSortedEventList &&
            filteredAndSortedEventList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {filteredAndSortedEventList.map((event, idx) => (
                <EventCard key={idx} event={event} />
              ))}
            </div>
          ) : (
            <p className="text-center text-xl mt-10">No events found.</p>
          )}

          {/* Pagination */}
          {categoryEvents &&
            categoryEvents?.data &&
            categoryEvents?.data?.events?.length > 0 && (
              <div className="flex justify-center mt-6">
                <Pagination>
                  <PaginationContent>
                    {/* Previous Button */}
                    <PaginationItem>
                      <PaginationPrevious
                        href="#"
                        onClick={() => handlePageChange(currentPage)}
                        disabled={currentPage === 0}
                      >
                        Previous
                      </PaginationPrevious>
                    </PaginationItem>

                    {/* Dynamic Page Numbers */}
                    {Array.from({ length: totalPages }, (_, index) => (
                      <PaginationItem key={index}>
                        <PaginationLink
                          href="#"
                          onClick={() => handlePageChange(index + 1)}
                          isActive={currentPage === index}
                        >
                          {index + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    {/* Ellipsis for Large Number of Pages */}
                    {totalPages > 5 && (
                      <PaginationItem>
                        <PaginationEllipsis>...</PaginationEllipsis>
                      </PaginationItem>
                    )}

                    {/* Next Button */}
                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={() => handlePageChange(currentPage + 2)}
                        disabled={currentPage + 1 === totalPages}
                      >
                        Next
                      </PaginationNext>
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default CategoryPage
