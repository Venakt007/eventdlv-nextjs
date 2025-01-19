import Image from "next/image";
import aboutImage from "assets/about-us/about.svg";

const About = () => {
  return (
    <div className="bg-[#121212] text-white flex flex-col md:flex-row px-6 py-12 md:px-16 ">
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
          ABOUT EVENTDTL
        </h1>
        <p className="text-lg md:text-xl text-gray-400 mb-6">
          "Welcome to EventDTL – Your Ultimate Destination for Event Discovery
          and Booking"
        </p>
        <p className="text-base md:text-lg text-gray-400 leading-relaxed">
          EventDTL connects you with unforgettable events. Discover and book
          concerts, festivals, workshops, and more with ease. We're here to make
          event finding and ticketing simple and enjoyable, offering a seamless
          experience for every event enthusiast.
        </p>
        <button className="mt-8 px-6 py-3 bg-yellow-400 text-black font-bold text-lg rounded-lg hover:bg-yellow-500 transition">
          VIEW MORE
        </button>
      </div>
    </div>
  );
};

export default About;
