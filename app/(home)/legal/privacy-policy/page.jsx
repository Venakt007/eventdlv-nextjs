"use client"
import Head from "next/head"
import React from "react"

const PrivacyPolicy = () => {
  return (
    <div className="p-6 m-4 font-sans">
      {/* SEO Meta Tags */}
      <Head>
        <title>Privacy Policy | EventDTL</title>
        <meta
          name="description"
          content="Learn about how EventDTL collects, uses, and protects your personal data. Read our comprehensive privacy policy to stay informed."
        />
        <meta
          name="keywords"
          content="Privacy Policy, EventDTL, Data Protection, Personal Data Usage, Cookies Policy, Data Sharing"
        />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="EventDTL" />
        <link rel="canonical" href="https://www.eventdtl.com/privacy-policy" />
      </Head>

      <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
      <p className="mb-4">
        <strong>Effective Date:</strong> [Insert Date]
      </p>

      <p className="mb-4">
        At EventDTL, your privacy is of utmost importance to us. We understand
        the need to protect your personal information (such as your name,
        address, financial information, and telephone number) that you share
        with us. This privacy policy outlines how we collect, use, and safeguard
        your personal information.
      </p>

      <h2 className="text-2xl font-semibold mt-4">1. Information Collection</h2>
      <p className="mb-4">
        You can visit EventDTL without revealing any personal information. We
        may track the domains from which users visit our site and analyze this
        data for trends and statistics, but individual users remain anonymous.
      </p>
      <p className="mb-4">
        However, we may collect your personal data when you:
      </p>
      <ul className="list-disc ml-6 mb-4">
        <li>Register an account.</li>
        <li>Make a transaction.</li>
        <li>Contact us for support.</li>
        <li>Interact with our website or services.</li>
      </ul>

      <p className="mb-4">
        We may also automatically collect certain computer data, such as your IP
        address, browser type, and access times. This data helps us improve our
        services and enhance your experience.
      </p>

      <h2 className="text-2xl font-semibold mt-4">2. Use of Personal Data</h2>
      <p className="mb-4">The personal data we collect may be used for:</p>
      <ul className="list-disc ml-6 mb-4">
        <li>Facilitating your transactions and providing our services.</li>
        <li>
          Sending marketing and promotional materials (you can unsubscribe at
          any time).
        </li>
        <li>
          Sharing with third-party service providers (e.g., payment processors,
          delivery organizations, fraud prevention agencies).
        </li>
        <li>
          Enhancing your experience with personalized content and
          advertisements.
        </li>
      </ul>

      {/* Remaining content stays as is */}
      <h2 className="text-2xl font-semibold mt-4">3. Data Sharing</h2>
      <p className="mb-4">We may share your personal data with:</p>
      <ul className="list-disc ml-6 mb-4">
        <li>
          Event organizers, venues, and entertainment providers to facilitate
          your bookings.
        </li>
        <li>
          Advertising networks and social media platforms for targeted
          advertising.
        </li>
        <li>
          Third-party service providers who assist us in providing our services.
        </li>
      </ul>
      <p className="mb-4">
        We are not responsible for the privacy practices of third-party websites
        linked to our site. We encourage you to review their privacy policies
        before providing your personal information.
      </p>

      {/* Remaining content continues */}
    </div>
  )
}

export default PrivacyPolicy
