import React from "react";
import blogImage from "assets/about-us/blog.svg";

import Image from "next/image";
import BottomImage from "@/components/shared/BottomImage";

const Blog = () => {
  return (
    <div className="min-h-screen">
      <div className="bg-[#121212] text-white flex flex-col md:flex-row px-6 py-12 md:px-16 ">
        {/* Left Side - Image */}
        <div className="md:w-1/2 w-full flex justify-center items-center">
          <div className="relative w-3/4 md:w-full md:h-[500px] h-[170px]">
            <Image
              src={blogImage}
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
            Lets Insights and tips for event planning
          </h1>
          <p className="text-lg md:text-xl text-gray-400 mb-6">
            Stay Updated with the latest trend ,tips and news in the event
            Industry
          </p>
        </div>
      </div>
      <BottomImage />
    </div>
  );
};

export default Blog;
