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

  return (
    <div className="common-container">
      <h1 className="text-black koulen-font text-4xl font-light">{title}</h1>
      <div className="events-wrapper mb-10">
        <div
          ref={containerRef}
          id="events-container2" // Match the ID in your scrollContainer function
          className="group-container"
        >
          {children}
        </div>
        <div className="button-container">
          <Link href="/category/allevent">
            <ButtonBlack icon={Vector} className="button">
              View All
            </ButtonBlack>
          </Link>

          <div className="button-div mt-2">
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
