"use client";
import React, { useRef } from "react";

import { Privacycontent } from "@/utils/shared";
import NavLinks from "./components/NavLinks";
import MainContent from "./components/MainContent";
import BottomImage from "@/components/shared/BottomImage";

const TermsPage = () => {
  const sectionsRef = useRef({});

  const handleScrollToSection = (section) => {
    const sectionElement = sectionsRef.current[section];
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <div className="flex">
        <NavLinks
          links={Object.keys(Privacycontent)}
          onLinkClick={handleScrollToSection}
        />

        <MainContent
          content={Privacycontent}
          refs={(key, element) => {
            sectionsRef.current[key] = element;
          }}
        />
      </div>
      <BottomImage />
    </div>
  );
};

export default TermsPage;
