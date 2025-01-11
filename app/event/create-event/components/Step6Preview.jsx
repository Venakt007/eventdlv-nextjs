import React from "react"
import locationIcon from "assets/icons/location1.svg"
import dateIcon from "assets/icons/calender1.svg"
import currencyIcon from "assets/icons/currency.svg"
import shareIcon from "assets/icons/share.svg"
import ageIcon from "assets/icons/age.svg"
import languageIcon from "assets/icons/language.svg"
import carryIcon from "assets/icons/carry.svg"
import providingIcon from "assets/icons/providing.svg"
import categoryIcon from "assets/icons/category.svg"
import { CldImage } from "next-cloudinary"
import { getEventFromLocalStorage } from "@/store/LocalStorage"
import { useSelector } from "react-redux"
import { base64ToFile } from "@/utils/shared"
import Image from "next/image"
import GoogleMap from "@/components/shared/GoogleMap"
import { FaCheck } from "react-icons/fa"

export default function Step6Preview() {
  const formData = getEventFromLocalStorage()
  const storedImage = localStorage.getItem("bannerImage")
  const imageFile = base64ToFile(storedImage, "uploaded-image.png")
  const imageUrl = imageFile ? URL.createObjectURL(imageFile) : null

  const { user } = useSelector((state) => state.auth)
  const organiser = user?.organiser || {}

  const mapLocation = formData.mapLocation

  return (
    <div className="p-4 sm:p-6 lg:p-10 bg-white min-h-screen">
      <div className="flex flex-col lg:flex-row bg-white">
        {/* Left Section */}
        <div className="lg:w-3/5 lg:pr-10 text-left">
          <div className="relative">
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Event"
                className="w-full rounded-2xl sm:rounded-3xl"
                style={{ filter: "brightness(0.8)" }} // Black overlay
              />
            )}
          </div>

          <h2 className="text-xl sm:text-2xl mt-4 sm:mt-6">About the Event:</h2>

          <p className="mt-2 sm:mt-4 text-gray-500 break-words overflow-hidden">
            {formData?.description?.length > 200
              ? `${formData.description.slice(0, 500)}...`
              : formData?.description || "No description available"}
          </p>

          <div className="mt-4 sm:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="hidden md:flex flex-col">
              <h3 className="text-lg sm:text-xl">Things to Carry</h3>
              <ul className="list-none mt-2">
                {formData?.itemsToCarry?.length ? (
                  formData.itemsToCarry.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <Image
                        src={carryIcon}
                        alt="Carry Icon"
                        className="mr-2 w-5 h-5"
                      />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No specific items to carry.</li>
                )}
              </ul>
            </div>
            <div className="hidden md:flex flex-col">
              <h3 className="text-lg sm:text-xl">Food Arrangements</h3>
              <ul className="list-none mt-2">
                {formData?.arrangementDetails?.length ? (
                  formData.arrangementDetails.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <Image
                        src={providingIcon}
                        alt="Providing Icon"
                        className="mr-2 w-5 h-5"
                      />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No food arrangements provided.</li>
                )}
              </ul>
            </div>
            <div className="hidden md:flex flex-col">
              <h3 className="text-lg sm:text-xl">Utilities</h3>
              <ul className="list-none mt-2">
                {formData?.utilities?.length ? (
                  formData.utilities.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <Image
                        src={providingIcon}
                        alt="Providing Icon"
                        className="mr-2 w-5 h-5"
                      />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No Utilities provided.</li>
                )}
              </ul>
            </div>
          </div>
          <div className="hidden md:flex flex-col">
            <GoogleMap location={mapLocation} />
          </div>
        </div>

        {/* Right Section */}
        <div className="lg:w-2/5 lg:pl-10">
          {/* Event Details Section */}
          <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans text-left pb-4">
              {formData?.title || "No Title Available"}
            </h1>
            <div className="flex items-center mb-3 sm:mb-4 text-gray-500">
              <Image
                src={categoryIcon}
                alt="Category"
                className="mr-2 sm:mr-4 w-6 h-6"
              />
              <h3 className="text-lg sm:text-xl">
                {formData?.category || "No Category"}
              </h3>
            </div>
            <div className="flex items-center mb-3 sm:mb-4 text-gray-500">
              <Image
                src={dateIcon}
                alt="Date and Time"
                className="ml-1 mr-3 w-5 h-5"
              />
              <span>
                {formData?.eventDates?.startDate || "No Date Provided"}
              </span>
            </div>
            <div className="flex items-center mb-3 sm:mb-4 text-gray-500">
              <Image
                src={locationIcon}
                alt="Location"
                className="mr-2 w-6 h-6"
              />
              <span>{formData?.eventVenue?.name || "No Venue Provided"}</span>
            </div>
            <div className="flex items-center mb-3 sm:mb-4 text-gray-500">
              <Image
                src={locationIcon}
                alt="Location"
                className="mr-2 w-6 h-6"
              />
              <span>{formData?.city || "No City Provided"}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Image
                  src={currencyIcon}
                  alt="Price"
                  className="mr-2 w-6 h-6"
                />
                <span className="text-2xl font-normal">
                  {formData?.ticketInfo?.[0]?.price || "Free"}
                </span>
              </div>
              <button className="bg-orange-500 text-white p-2 sm:p-3 rounded-lg">
                Book Now
              </button>
            </div>
          </div>

          {/* Share Section */}
          <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6 flex items-center text-gray-500">
            <Image
              src={shareIcon}
              alt="Share"
              className="mr-2 sm:mr-4 w-6 h-6"
            />
            <span>Share with Friends</span>
          </div>

          {/* Age and Language Section */}
          <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6 text-gray-500">
            <div className="flex items-center mb-2 sm:mb-4">
              <Image src={ageIcon} alt="Age" className="mr-2 sm:mr-4 w-6 h-6" />
              <span>Guide for Age 18+</span>
            </div>
            <div className="flex items-center">
              <Image
                src={languageIcon}
                alt="Language"
                className="mr-2 sm:mr-4 w-6 h-6"
              />
              <span>Language: {formData?.language || "English"}</span>
            </div>
          </div>
          <h3 className="text-lg mb-2 sm:text-xl text-gray-600">Organiser</h3>

          {/* Organized By Section */}
          <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg flex items-center mb-4 sm:mb-6">
            <CldImage
              className="mr-3 sm:mr-4 rounded-full w-14 h-14 sm:w-16 sm:h-16"
              width="1080"
              height="1080"
              src={organiser?.organiserLogo}
              alt={organiser?.organiserLogo || "Organiser"}
            />

            <div className="flex-1">
              <h3 className="font-normal text-lg sm:text-xl">
                {organiser?.fullName || "No URL Available"}
              </h3>
              <a
                href={organiser?.email || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-500"
              >
                Follow
              </a>
            </div>
          </div>
          <div className="bg-white border border-gray-300 rounded-lg p-4 mt-4 sm:mt-6 grid-cols-1 md:grid-cols-3 gap-4 block md:hidden">
            {/* Utilities Section */}
            <div className="flex flex-col py-2">
              <h3 className="text-sm sm:text-sm flex items-center">
                <Image
                  src={providingIcon} // Icon for Utilities
                  alt="Utilities Icon"
                  className="mr-2 w-5 h-5 ml-1"
                />
                Utilities
              </h3>
              <ul className="list-none mt-2">
                {formData?.utilities && formData?.utilities.length > 0 ? (
                  formData?.utilities.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center text-gray-500 text-sm sm:text-sm"
                    >
                      <FaCheck className=" mr-2 w-4 h-4  text-green-500" />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No utilities provided.</li>
                )}
              </ul>
            </div>

            {/* Things to Carry Section */}
            <div className="flex flex-col py-2">
              <h3 className="text-sm sm:text-sm flex items-center">
                <Image
                  src={carryIcon} // Icon for Things to Carry
                  alt="Carry Icon"
                  className=" w-6 h-6"
                />
                Things to Carry
              </h3>
              <ul className="list-none mt-2">
                {formData?.things_to_carry &&
                formData?.things_to_carry.length > 0 ? (
                  formData?.things_to_carry.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center text-gray-500 text-sm sm:text-sm"
                    >
                      <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No specific items to carry.</li>
                )}
              </ul>
            </div>

            {/* Food Arrangements Section */}
            <div className="flex flex-col py-2">
              <h3 className="text-sm sm:text-sm flex items-center">
                <Image
                  src={providingIcon} // Icon for Food Arrangements
                  alt="Providing Icon"
                  className="mr-2 w-5 h-5 ml-1"
                />
                Food Arrangements
              </h3>
              <ul className="list-none mt-2">
                {formData?.food_arrangements &&
                formData?.food_arrangements.length > 0 ? (
                  formData?.food_arrangements.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center text-gray-500 text-sm sm:text-sm"
                    >
                      <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No food arrangements provided.</li>
                )}
              </ul>
            </div>
            <GoogleMap location={formData.mapLocation} />
          </div>
        </div>
      </div>
    </div>
  )
}
