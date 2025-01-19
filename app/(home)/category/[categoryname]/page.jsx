"use client"

import React, { use, useMemo, useState } from "react"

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
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select"
import ReactSlider from "react-slider"
import { debounce } from "lodash"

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
  const [isOffline, setIsOffline] = useState(false)

  const defaultFilters = {
    page: currentPage,
    limit: eventsPerPage,
    isOffline: isOffline ? false : "",
    title: searchQuery,
    city: "",
    category: categoryname === "allevent" ? "" : categoryname,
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
    setCurrentPage(0)
  }

  const handleSortChange = (value) => {
    setSortOption(value)
    setCurrentPage(0)
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage - 1)
    }
  }

  const debouncedFilterEvents = useMemo(
    () =>
      debounce(() => {
        setCurrentPage(0)
      }, 300),
    []
  )

  const handleSliderChange = (val) => {
    setMinPrice(val[0])
    setMaxPrice(val[1])
    debouncedFilterEvents()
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
  const totalPages = categoryEvents?.data?.totalPages

  return (
    <div className="bg-white min-h-screen">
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
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl koulen-font">
            {categoryname !== "allevent" ? categoryname : "All Events"}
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
        <div className="w-full lg:h-[360px] lg:w-1/6 p-5 bg-white rounded-lg shadow-md border-gray-300 border-2 relative">
          <h2 className="text-2xl sm:text-2xl md:text-2xl lg:text-4xl xl:text-4xl text-[#323334] mb-4 koulen-font border-b-4 border-dashed border-gray-300">
            Filter
          </h2>

          <div className="flex flex-wrap gap-6">
            {/* Price Range Filter */}
            <div className="w-full">
              <h3 className="font-semibold mb-2">Price Range</h3>
              <ReactSlider
                value={[minPrice, maxPrice]}
                onChange={handleSliderChange}
                min={0}
                max={10000}
                step={1}
                className="slider"
                thumbClassName="slider-thumb"
                trackClassName="slider-track"
                renderThumb={(props, state) => (
                  <div {...props} className="slider-thumb" />
                )}
                renderTrack={(props, state) => (
                  <div {...props} className="slider-track" />
                )}
              />

              <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>₹{minPrice}</span>
                <span>₹{maxPrice}</span>
              </div>
            </div>

            {/* Event Type Filter */}
            <div className="w-full">
              <h3 className="font-semibold mb-2">Event Type</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsPaid("")}
                  className={`rounded-full px-4 py-1 border-2 border-gray-200 ${
                    isPaid === ""
                      ? "bg-[#F9DEDD] text-black"
                      : "bg-white text-black"
                  }`}
                >
                  All Events
                </button>
                <button
                  onClick={() => setIsPaid("true")}
                  className={`rounded-full px-4 py-1 border-2 border-gray-200 ${
                    isPaid === "true"
                      ? "bg-[#F9DEDD] text-black"
                      : "bg-white text-black"
                  }`}
                >
                  Paid
                </button>
                <button
                  onClick={() => setIsPaid("false")}
                  className={`rounded-full px-4 py-1 border-2 border-gray-200 ${
                    isPaid === "false"
                      ? "bg-[#F9DEDD] text-black"
                      : "bg-white text-black"
                  }`}
                >
                  Free
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-3/4 p-5">
          <h2 className="text-4xl text-[#323334] mb-2 koulen-font">
            {categoryname !== "allevent" ? categoryname : "All Event"} (
            {categoryEvents?.data?.totalEvents || 0})
          </h2>
          {/* Sorting Section */}
          <div className="flex items-center space-x-2 mb-4">
            <Label htmlFor="event-toggle">Online Events</Label>
            <Switch
              id="event-toggle"
              checked={isOffline}
              onCheckedChange={(checked) => setIsOffline(checked)}
              className="data-[state=checked]:bg-[#E86154] data-[state=unchecked]:bg-gray-500"
            ></Switch>

            <Select value={sortOption} onValueChange={handleSortChange}>
              <SelectTrigger className="pl-2 pr-2 rounded-lg border bg-white w-[180px]">
                Sort by
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Sort by</SelectItem>
                <SelectItem value="priceLowToHigh">
                  Price: Low to High
                </SelectItem>
                <SelectItem value="priceHighToLow">
                  Price: High to Low
                </SelectItem>
                <SelectItem value="alphabetical">Alphabetical Order</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-4 mb-6">
            <button className=" text-[#E86154] px-6 p-2 rounded-full border-2 font-semibold">
              Trekking
            </button>
            <button className=" text-[#E86154] px-6 p-2 rounded-full border-2 font-semibold">
              Camping
            </button>
            <button className=" text-[#E86154] px-6 p-2 rounded-full border-2 font-semibold">
              Safari
            </button>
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
