import React from "react";

const NavLinks = ({ links, onLinkClick }) => {
  return (
    <div className="w-1/4 m-2 lg:w-1/6 text-xs md:text-base h-[240px] p-5 bg-white rounded-lg  ">
      <ul className="space-y-4">
        {links.map((link, index) => (
          <li
            key={index}
            className="cursor-pointer text-black hover:text-red-500 font-semibold"
            onClick={() => onLinkClick(link)}
          >
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavLinks;
