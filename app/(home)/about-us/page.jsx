import React from "react"
import Head from "next/head"

const AboutUs = () => {
  return (
    <>
      <Head>
        <title>About Us - EventDTL</title>
        <meta
          name="description"
          content="Discover EventDTL - your ultimate destination for event discovery and booking. Explore unforgettable concerts, festivals, workshops, and more. Seamless event finding and ticketing experience for every enthusiast."
        />
        <meta
          name="keywords"
          content="Event discovery, event booking, concerts, festivals, workshops, EventDTL, ticketing, events near me"
        />
        <meta name="author" content="EventDTL" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.eventdtl.com/about-us" />
      </Head>
      <div className="p-6 m-4 font-sans">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <h2 className="text-2xl font-semibold mb-2">Welcome to EventDTL</h2>
        <p className="mb-4">
          Your Ultimate Destination for Event Discovery and Booking.
        </p>
        <p>
          EventDTL connects you with unforgettable events. Discover and book
          concerts, festivals, workshops, and more with ease. We're here to make
          event finding and ticketing simple and enjoyable, offering a seamless
          experience for every event enthusiast.
        </p>
      </div>
    </>
  )
}

export default AboutUs
