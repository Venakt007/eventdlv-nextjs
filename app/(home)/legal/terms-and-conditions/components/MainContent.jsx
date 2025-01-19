import React from "react";

const MainContent = ({ content, refs }) => {
  return (
    <div className="w-3/4 p-6 space-y-8">
      <h1 className="text-4xl md:text-6xl mb-4 koulen-font text-[#323334]">
        EventDTL <span className="text-[#EA574B]">Terms</span> &
        <span className="text-[#EA574B]"> Conditions</span>
      </h1>

      {Object.entries(content).map(([title, sectionContent], index) => (
        <div
          key={index}
          ref={(element) => refs(title, element)}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-[#323334] mb-4">{title}</h2>
          <div>{sectionContent}</div>
        </div>
      ))}
    </div>
  );
};

export default MainContent;
