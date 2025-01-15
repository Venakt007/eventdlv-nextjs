import React from "react"
import Head from "next/head"

const TermsAndConditions = () => {
  return (
    <>
      <Head>
        <title>Terms and Conditions | EventDTL</title>
        <meta
          name="description"
          content="Read the terms and conditions of EventDTL, an event ticketing platform providing ticket booking services across India."
        />
        <meta
          name="keywords"
          content="EventDTL terms, terms and conditions, event booking platform, ticketing services, event management"
        />
        <meta name="author" content="EventDTL Pvt Ltd" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="UTF-8" />
        <link
          rel="canonical"
          href="https://yourdomain.com/terms-and-conditions"
        />
      </Head>
      <div className="p-6 m-4 font-sans">
        <h1 className="text-3xl font-bold mb-4">
          EventDTL Terms and Conditions
        </h1>
        <p className="mb-4">
          Welcome to our Terms and Conditions page. Please read these terms
          carefully before using our service.
        </p>
        <h2 className="text-2xl font-semibold mt-4">1. Introduction</h2>
        <p className="mb-4 font-sans">
          Legal Terms • Terms of service Acceptance of terms...
        </p>
        {/* Rest of your terms content here */}
      </div>
    </>
  )
}

export default TermsAndConditions
