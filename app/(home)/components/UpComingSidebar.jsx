import React, { useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import leftbutton from "assets/icons/chevron-left.svg"
import rightbutton from "assets/icons/chevron-right.svg"

const UpComingSidebar = ({ title, children }) => {
  const containerRef = useRef(null)

  const handleScroll = () => {
    const container = containerRef.current
    if (container) {
      const cards = container.querySelectorAll(".event-card")
      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect()
        const containerRect = container.getBoundingClientRect()
        const cardInOverlay =
          cardRect.left < containerRect.left + 0.4 * containerRect.width
        card.classList.toggle("hidden", cardInOverlay)
      })
    }
  }

  const scrollContainer = (direction) => {
    if (containerRef.current) {
      const scrollAmount = 300
      containerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener("scroll", handleScroll)
      handleScroll() // Initial call to set visibility
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll)
      }
    }
  }, [])

  // Split the title into the first word and remaining words
  const [firstWord, ...remainingWords] = title.split(" ")

  return (
    <div className="common-container2 bg-white">
      <div className="px-6 md:px-8 lg:px-14">
        <h1 className="text-black koulen-font text-4xl font-light mb-8">
          <span className="text-black">{firstWord}</span>{" "}
          <span className="text-[#fb554c]">{remainingWords.join(" ")}</span>
        </h1>
        <div className="events-wrapper mb-4">
          <div ref={containerRef} className="group-container2">
            {children}
          </div>
          <div className="button-container">
            <Link href="/category/allevent">
              <div className="flex justify-center items-center ">
                <button className="rounded-full py-3 px-10 koulen-font font-5xl text-black border-2 border-black">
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
    </div>
  )
}

export default UpComingSidebar
