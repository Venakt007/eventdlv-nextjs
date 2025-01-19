import React from "react";
import bottomImage from "assets/about-us/bottom.svg";
import Image from "next/image";

const BottomImage = () => {
  return (
    <div className="mt-16 flex justify-center">
      <Image
        src={bottomImage}
        alt="Wide Image"
        className="w-full max-w-4xl rounded-lg"
      />
    </div>
  );
};

export default BottomImage;
