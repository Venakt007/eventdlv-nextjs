import React from "react";
import ownerImage from "assets/about-us/owner.svg";
import pawanImage from "assets/about-us/team/pawan.png";

import Image from "next/image";

const FounderAndTeam = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Founder Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start bg-[#EBBD5B] p-6 md:p-10">
        {/* Left Column */}
        <div className="md:w-1/2 flex flex-col items-center md:items-center text-center md:text-left">
          <Image
            src={ownerImage}
            alt="Founder"
            className="rounded-lg shadow-lg w-3/4 md:w-full max-w-sm object-cover"
          />
          <h2 className="text-3xl md:text-7xl mt-4 koulen-font">
            MEET OUR FOUNDER
          </h2>
        </div>

        {/* Right Column */}
        <div className="md:w-1/2 mt-6 md:mt-0 md:ml-8 px-6 md:px-12">
          <h3 className="text-2xl md:text-5xl text-[#323334] koulen-font">
            DHIRAJ OSTWALx
          </h3>
          <p className="mt-4 leading-relaxed font-sans font-medium text-[#4E4F51] text-base md:text-xl">
            CA Dhiraj Ostwal has 25 years of rich business experience in over 15
            sectors along with a strong educational background. At EventDTL, we
            believe every event is a unique opportunity to create unforgettable
            memories. Whether you're looking to attend a concert, a workshop, or
            a local festival, we've got you covered. Our platform is designed to
            make event discovery, ticketing, and booking seamless and enjoyable
            for everyone.
          </p>
          {/* Social Media Links */}
          <div className="flex space-x-4 mt-4">
            <a href="#" className="text-gray-600 hover:text-black">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" className="text-gray-600 hover:text-black">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="#" className="text-gray-600 hover:text-black">
              <i className="fab fa-twitter"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <section className="py-8 md:py-16 md:px-24 bg-white text-center">
        <div className="container mx-auto px-4 ">
          <h2 className="text-4xl md:text-5xl mb-6 koulen-font">
            MEET OUR <span className="text-[#EA574B]">TEAM</span>
          </h2>
          <h3 className="text-2xl md:text-3xl koulen-font pt-4 text-white bg-[#EBBD5B] rounded-t-lg">
            DEVELOPER <span className="text-black">TEAM</span>
          </h3>

          <div className="relative">
            {/* Orange Background */}
            <div className="absolute top-0 left-0 w-full h-1/3 bg-[#EBBD5B] z-0 rounded-b-lg"></div>

            {/* Team Section */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-y-6 gap-x-4 place-items-center py-8">
              {/* Team Members */}
              {[
                {
                  name: "Pawan Sirsat",
                  role: "Full-Stack Developer",
                  img: pawanImage,
                },
                {
                  name: "Rajwardhan",
                  role: "Full-Stack Developer",
                  img: pawanImage,
                },
                {
                  name: "Ruchita",
                  role: "Front-End Developer",
                  img: pawanImage,
                },
              ].map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <Image
                    src={member.img}
                    alt={member.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-2xl border-8 border-white shadow-lg mb-3"
                  />
                  <p className="font-bold text-sm sm:text-base md:text-lg">
                    {member.name}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl koulen-font pt-4 text-white bg-[#EBBD5B] rounded-t-lg">
            UI UX <span className="text-black">TEAM</span>
          </h3>

          <div className="relative">
            {/* Orange Background */}
            <div className="absolute top-0 left-0 w-full h-1/3 bg-[#EBBD5B] z-0 rounded-b-lg"></div>

            {/* Team Section */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-y-6 gap-x-4 place-items-center py-8">
              {/* Team Members */}
              {[
                {
                  name: "Pawan Sirsat",
                  role: "Full-Stack Developer",
                  img: pawanImage,
                },
                {
                  name: "Rajwardhan",
                  role: "Full-Stack Developer",
                  img: pawanImage,
                },
                {
                  name: "Ruchita",
                  role: "Front-End Developer",
                  img: pawanImage,
                },
              ].map((member, index) => (
                <div key={index} className="flex flex-col items-center">
                  <Image
                    src={member.img}
                    alt={member.name}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-2xl border-8 border-white shadow-lg mb-3"
                  />
                  <p className="font-bold text-sm sm:text-base md:text-lg">
                    {member.name}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm md:text-base">
                    {member.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FounderAndTeam;
