// GoogleMap.js
import React from "react"

const GoogleMap = ({ location }) => {
  return (
    <>
      {location ? (
        <div
          className="relative w-full h-0"
          style={{ paddingBottom: "56.25%" }}
        >
          {" "}
          {/* 16:9 Aspect Ratio */}
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={location}
            allowFullScreen
            title="Map Preview"
          ></iframe>
        </div>
      ) : (
        <p>No location available to display the map.</p>
      )}
    </>
  )
}

export default GoogleMap
