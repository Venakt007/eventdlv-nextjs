"use client"

import ButtonBlack from "@/components/ui/ButtonBlack"
import Link from "next/link"
import React, { useRef } from "react"

import Vector from "assets/icons/Vector.svg"
import leftbutton from "assets/icons/chevron-left.svg"
import rightbutton from "assets/icons/chevron-right.svg"
import Image from "next/image"

const Sidebar = ({ title, children }) => {
  const containerRef = useRef(null)

  const scrollContainer = (direction) => {
    if (containerRef.current) {
      const scrollAmount = 300 // Adjust scroll distance as needed
      containerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }
  const [firstWord, ...remainingWords] = title.split(" ")

  return (
    <div className="common-container">
      <h1 className="text-black koulen-font text-4xl font-light ">
        <span className="text-black">{firstWord}</span>{" "}
        <span className="text-[#fb554c]">{remainingWords.join(" ")}</span>
      </h1>{" "}
      <div className="events-wrapper mb-4">
        <div
          ref={containerRef}
          id="events-container2" // Match the ID in your scrollContainer function
          className="group-container"
        >
          {children}
        </div>
        <div className="button-container">
          <Link href="/category/allevent">
            <div className="flex justify-center items-center">
              <button
                className={`rounded-full py-3 px-10 koulen-font font-2xl  text-black border-2 border-black`}
              >
                View All
              </button>
            </div>
          </Link>

          <div className="button-div">
            <button
              className="left-button"
              onClick={() => scrollContainer("left")}
            >
              <Image src={leftbutton} alt="Scroll Left" />
            </button>
            <button
              className="right-button"
              onClick={() => scrollContainer("right")}
            >
              <Image src={rightbutton} alt="Scroll Right" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
