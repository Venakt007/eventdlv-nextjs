import React from "react";
import whatImage from "assets/about-us/we-do.svg";
import visionImage from "assets/about-us/vision.svg";
import missionImage from "assets/about-us/mission.svg";
import Image from "next/image";

const WhatWeDo = () => {
  return (
    <div className="bg-white text-gray-800">
      {/* What We Do Section */}
      <section className="px-8 py-12 md:px-16 md:py-16">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">WHAT WE DO</h2>
            <p className="text-lg leading-relaxed mb-4">
              Connecting People with Events: We aim to be the bridge between
              event enthusiasts and event organizers, offering a platform where
              users can easily find and attend events that match their
              interests. By curating a diverse range of events, we ensure that
              there’s something for everyone, from concerts and festivals to
              workshops and conferences.
            </p>
            <p className="text-lg leading-relaxed">
              We also strive to simplify the process of finding and booking
              events with our user-friendly interface and advanced search
              capabilities.
            </p>
          </div>
          <div className="flex-1">
            <Image
              src={whatImage}
              alt="What We Do"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="px-8 py-12 md:px-16 md:py-16 bg-gray-100">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 order-2 md:order-1">
            <Image
              src={visionImage}
              alt="Our Vision"
              className="w-full rounded-lg"
            />
          </div>
          <div className="flex-1 text-center md:text-left order-1 md:order-2">
            <h2 className="text-3xl font-bold mb-4">OUR VISION</h2>
            <p className="text-lg leading-relaxed mb-4">
              To become the go-to platform for event enthusiasts and organizers,
              fostering a community where unforgettable experiences come to
              life.
            </p>
            <p className="text-lg leading-relaxed">
              We aspire to be recognized as the leading platform in the event
              industry, known for our innovative solutions, comprehensive
              listings, and exceptional user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="px-8 py-12 md:px-16 md:py-16 bg-gray-100">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl font-bold mb-4">OUR MISSION</h2>
            <p className="text-lg leading-relaxed mb-4">
              To connect people with extraordinary events and create an
              effortless experience for discovering and booking tickets.
            </p>
            <p className="text-lg leading-relaxed">
              At Evently, we believe that every event is a unique opportunity to
              create unforgettable memories.
            </p>
          </div>
          <div className="flex-1">
            <Image
              src={missionImage}
              alt="Our Mission"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhatWeDo;
