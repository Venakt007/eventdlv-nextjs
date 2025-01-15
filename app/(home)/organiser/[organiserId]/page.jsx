"use client"

import React, { use, useState } from "react"
import { CldImage } from "next-cloudinary"
import {
  FaCheckCircle,
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaGlobe,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa"

// import Loader2 from '../../Ui/Loader2'
// import EventCard from '../EventCard'
import {
  useGetAllEventByOrgId,
  useGetAllEventByOrgIdPaginated,
  useGetOrganiserById,
} from "@/api/react-query/queries"
import EventCard from "@/components/shared/EventCard"
import { Loader2 } from "lucide-react"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

const ShowOrganizerProfile = ({ params }) => {
  
  
  const organiserId = use(params).organiserId || params.organiserId
 const [currentPage, setCurrentPage] = useState(1)

  const { data: events, isLoading: eventLoading, } =
    useGetAllEventByOrgIdPaginated(organiserId,currentPage,5)
  
    const {
    data: organiserData,
    isLoading,
    isError,
    error,
  } = useGetOrganiserById(organiserId)
  console.log(organiserData);

  
  const handlePageChange = (page) => {
    setCurrentPage(page)
  }
  // Handle loading state
  if (eventLoading || isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 />
      </div>
    )
  }

  // Handle error state
  if (isError) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-600 text-xl">
          Profile Not Found: {error?.message || "Profile Not Available"}
        </p>
      </div>
    )
  }

  const socialMediaIcons = {
    twitter: <FaTwitter className="text-blue-500" />,
    instagram: <FaInstagram className="text-pink-500" />,
    facebook: <FaFacebook className="text-blue-700" />,
    linkedin: <FaLinkedin className="text-blue-600" />,
    youtube: <FaYoutube className="text-red-500" />,
    website: <FaGlobe className="text-gray-600" />,
  }

  const handleSocialClick = (url) => {
    window.open(url, "_blank")
  }
  return (
    <div className="bg-white shadow-lg overflow-hidden font-sans background-1 lg:px-5 lg:py-5">
      {/* Background Image at the top */}
      <div
        className="relative bg-cover bg-center rounded-lg"
        style={{
          backgroundImage: `url('https://res.cloudinary.com/dphwk3hos/image/upload/v1727169136/Organizer_t57ark.jpg')`,
          height: "200px",
        }}
      >
        <div className="absolute top-full left-8 transform -translate-y-1/2">
          {organiserData?.organiserLogo ? (
            <CldImage
              src={organiserData?.organiserLogo}
              alt={organiserData?.organiserLogo}
              width={160}
              height={160}
              className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-md"
            />
          ) : (
            <div className="w-40 h-40 rounded-full border-4 border-white shadow-md bg-gray-300 flex items-center justify-center">
              <span>No Image Available</span>
            </div>
          )}
        </div>
      </div>

      {/* Profile Details */}
      <div className="p-6 mt-16">
        <div className="flex items-center justify-between mb-2">
          {/* Name and Follower Count */}
          {/* Name and Follower Count */}
          <div className="flex items-start justify-between">
            {/* Name and Follower Count */}
            <div>
              <h2 className="text-2xl font-bold flex items-center">
                {organiserData.fullName}
                {organiserData.status === "verified" && (
                  <FaCheckCircle className="text-blue-500 ml-2" size={24} />
                )}
              </h2>
              {/* Follower Count */}
              <div className="text-lg font-semibold text-gray-500">
                Followers {organiserData.followers?.length || "860"}
              </div>
            </div>

            {/* Follow Button */}
            <button className="bg-[#323334] text-white rounded-full py-2 ml-2 px-8">
              Follow
            </button>
          </div>
        </div>

        <p className="text-gray-700 mb-4 text-lg font-medium">
          <span className="font-bold">Bio:</span> {organiserData.bio}
        </p>

        {/* Contact Information */}
        <div className="flex flex-col space-y-4 mb-6 md:flex-row md:space-x-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <FaEnvelope className="text-gray-600" />
            <a href={`mailto:${organiserData.email}`} className="text-blue-500">
              {organiserData.email}
            </a>
          </div>
          <div className="flex items-center space-x-2">
            <FaPhone className="text-gray-600" />
            <span>{organiserData.phone}</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaGlobe className="text-gray-600" />
            <span>{organiserData.address}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Social Media Links - Left Side */}
          <div className="col-span-1  lg:border-r-2  border-gray-300">
            <h3 className="text-xl font-semibold mb-2">Social Media Links</h3>
            <div className="flex flex-col space-y-2">
              {organiserData.socialLinks?.instagram && (
                <button
                  onClick={() =>
                    handleSocialClick(organiserData.socialLinks.instagram)
                  }
                  className="flex items-center space-x-2"
                >
                  {socialMediaIcons.instagram}
                  <span>Instagram</span>
                </button>
              )}
              {organiserData.socialLinks?.facebook && (
                <button
                  onClick={() =>
                    handleSocialClick(organiserData.socialLinks.facebook)
                  }
                  className="flex items-center space-x-2"
                >
                  {socialMediaIcons.facebook}
                  <span>Facebook</span>
                </button>
              )}
              {organiserData.socialLinks?.youtube && (
                <button
                  onClick={() =>
                    handleSocialClick(organiserData.socialLinks.youtube)
                  }
                  className="flex items-center space-x-2"
                >
                  {socialMediaIcons.youtube}
                  <span>Youtube</span>
                </button>
              )}
              {organiserData.socialLinks?.website && (
                <button
                  onClick={() =>
                    handleSocialClick(organiserData.socialLinks.website)
                  }
                  className="flex items-center space-x-2"
                >
                  {socialMediaIcons.website}
                  <span>{organiserData.socialLinks.website}</span>
                </button>
              )}
            </div>
          </div>

          {/* About - Right Side */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-xl font-semibold mb-2">About</h3>
            <p>{organiserData.about}</p>
          </div>

          {/* Past and Upcoming Events - Right Side */}
           <div className="col-span-3">
            <h3 className="text-xl font-semibold mb-4">
              Past & Upcoming Events
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-24">
              {events.events.length ? (
                events.events.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))
              ) : (
                <p>No Events.</p>
              )}
            </div>
          </div> 
        </div>
        {/* Pagination Controls */}
        {events &&
            events.totalPages > 0 &&
            (
              <div className='flex justify-center mt-6'>
                <Pagination>
                  <PaginationContent>
                    {/* Previous Button */}
                    <PaginationItem>
                    <PaginationPrevious
                        href="#"
                        onClick={() => handlePageChange(currentPage - 1)}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
                    >
                      Previous
                    </PaginationPrevious>
                    </PaginationItem>

                    {/* Dynamic Page Numbers */}
                    {Array.from({ length: events?.totalPages }, (_, index) => (
                      <PaginationItem key={index}>
                        <PaginationLink
                          href='#'
                          onClick={() => handlePageChange(index + 1)}
                          isActive={currentPage === index+1}
                        >
                          {index + 1}
                        </PaginationLink>
                      </PaginationItem>
                    ))}

                    {/* Next Button */}
                    <PaginationItem>
                      <PaginationNext
                        href='#'
                        onClick={() => handlePageChange(currentPage + 1)}
                        className={currentPage === events?.totalPages ? "pointer-events-none opacity-50" : ""}
                      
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
  )
}

export default ShowOrganizerProfile