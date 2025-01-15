"use client"
import React, { useState } from "react"
import Head from "next/head"

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Basic validation
    const newErrors = {}
    if (!formData.name) newErrors.name = "Name is required"
    if (!formData.email) newErrors.email = "Email is required"
    if (!formData.message) newErrors.message = "Message is required"
    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      // Handle form submission (e.g., send to API)
      console.log("Form submitted:", formData)
      // Reset form
      setFormData({ name: "", email: "", message: "" })
    }
  }

  return (
    <>
      <Head>
        <title>Contact Us - EventDTL</title>
        <meta
          name="description"
          content="Get in touch with EventDTL. Contact us for inquiries, support, or collaboration. We're here to assist with event discovery and booking."
        />
        <meta
          name="keywords"
          content="Contact EventDTL, event inquiries, customer support, event booking, Pune office, EventDTL contact information"
        />
        <meta name="author" content="EventDTL" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.eventdtl.com/contact-us" />
        <meta property="og:title" content="Contact Us - EventDTL" />
        <meta
          property="og:description"
          content="Reach out to EventDTL for inquiries, support, or collaboration. Let's connect!"
        />
        <meta property="og:url" content="https://www.eventdtl.com/contact-us" />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="https://www.eventdtl.com/images/contact-banner.jpg"
        />
        <meta name="twitter:title" content="Contact Us - EventDTL" />
        <meta
          name="twitter:description"
          content="Have questions or need support? Contact EventDTL for seamless event booking and discovery."
        />
        <meta
          name="twitter:image"
          content="https://www.eventdtl.com/images/contact-banner.jpg"
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className="p-6 m-4 font-sans">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

        {/* Contact Information */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold">Get in Touch</h2>
          <p className="mt-2">Contact: +91 7020045454</p>
          <p>
            Address: 2nd Floor, Shree Krishna, 7, Shirole Road, opp. Coffee
            Culture, Pune
          </p>
          <p>
            Email:{" "}
            <a href="mailto:info@eventgmail.com" className="text-blue-500">
              info@eventgmail.com
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name"
              className={`w-full p-2 border rounded-lg bg-transparent ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="block font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Your Email"
              className={`w-full p-2 border rounded-lg bg-transparent ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your Message"
              className={`w-full p-2 border rounded-lg bg-transparent ${
                errors.message ? "border-red-500" : "border-gray-300"
              }`}
              rows="4"
            />
            {errors.message && (
              <p className="text-red-500 text-sm">{errors.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full p-2 rounded-lg text-white bg-[#E86154] hover:bg-[#fb4f3f]"
          >
            Send Message
          </button>
        </form>
      </div>
    </>
  )
}

export default ContactUs
