import React from "react";
import Head from "next/head";
import About from "./components/about";
import WhatWeDo from "./components/what-we-do";
import bottomImage from "assets/about-us/bottom.svg";
import Image from "next/image";
import FounderAndTeam from "./components/FounderAndTeam";
import BottomImage from "@/components/shared/BottomImage";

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
      <div className="min-h-screen">
        <About />
        <WhatWeDo />
        <FounderAndTeam />
        {/* Wide Image at the Bottom */}
        <BottomImage />
      </div>
    </>
  );
};

export default AboutUs;
