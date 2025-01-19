import React from "react";
import Head from "next/head";
import Image from "next/image";
import aboutImage from "assets/about-us/about.svg";
import CareerForm from "./components/CareerForm";
import bottomImage from "assets/about-us/bottom.svg";

const Carrer = () => {
  return (
    <>
      <Head>
        <title>Career Opportunities - EventDTL</title>
        <meta
          name="description"
          content="Explore career opportunities at EventDTL. Join us in innovating the way people connect and celebrate. Together, let's create unforgettable experiences."
        />
        <meta
          name="keywords"
          content="Careers at EventDTL, job openings, hiring, event jobs, work with EventDTL"
        />
        <meta name="author" content="EventDTL" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.eventdtl.com/career" />
      </Head>
      <div className="min-h-screen">
        <div className="bg-[#121212] text-white flex flex-col md:flex-row px-6 py-12 md:px-16">
          {/* Left Side - Image */}
          <div className="md:w-1/2 w-full flex justify-center items-center">
            <div className="relative w-3/4 md:w-full md:h-[500px] h-[170px]">
              <Image
                src={aboutImage}
                alt="About Us"
                layout="fill"
                objectFit="contain"
                priority
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center md:items-start items-center px-6 md:px-12 py-4">
            <h1 className="text-4xl md:text-6xl mb-4 koulen-font">
              WE ARE HIRING{" "}
            </h1>
            <h1 className="text-4xl md:text-6xl mb-4 koulen-font typing-effect">
              Full Stack Developer
            </h1>

            <p className="text-lg md:text-xl text-gray-400 mb-6">
              Together, Let’s Innovate the Way We Connect and Celebrate — Join
              EventDTL Today.
            </p>

            {/* Career Form */}
          </div>
        </div>
        <div className="bg-[#EBBD5B] text-black py-6 md:py-6">
          <div className="grid grid-cols-3 md:grid-cols-3 gap-8 px-6 md:px-16 text-[#323334]">
            <h2 className="text-xl md:text-3xl text-left mb-8 koulen-font">
              CONTACT
            </h2>

            <div className="text-sm md:text-lg">
              <p>
                <span className="font-bold">Phone:</span> - <br />
                <span className="font-bold">Email:</span> -
              </p>
            </div>
            <div className="text-sm md:text-lg">
              <p>
                <span className="font-bold">Address:</span> - <br />
                <span className="font-bold">Business Hours:</span> -
              </p>
            </div>
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl mt-6 koulen-font text-center text-[#323334]">
          WANT TO JOIN TEAM
        </h1>
        {/* Career Form */}
        <CareerForm />
        <div className="mt-16 flex justify-center">
          <Image
            src={bottomImage}
            alt="Wide Image"
            className="w-full max-w-4xl rounded-lg"
          />
        </div>
      </div>
    </>
  );
};

export default Carrer;
