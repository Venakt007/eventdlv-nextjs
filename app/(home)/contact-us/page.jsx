"use client";
import React, { useState } from "react";
import Head from "next/head";
import { toast } from "sonner";
import { AiOutlineMail, AiOutlinePhone } from "react-icons/ai";
import { MdLocationOn } from "react-icons/md";
import bottomImage from "assets/about-us/bottom.svg";
import Image from "next/image";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.message) newErrors.message = "Message is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Simulating a successful submission
      console.log("Form submitted:", formData);

      toast.success("Your message has been sent successfully! 🎉");

      // Clear form after successful submission
      setFormData({ name: "", email: "", phone: "", message: "" });
      setErrors({});
    } else {
      toast.error("Please fill in all the required fields! ❌");
    }
  };

  return (
    <>
      <Head>
        <title>Contact Us - EventDTL</title>
        <meta
          name="description"
          content="Get in touch with EventDTL. Contact us for inquiries, support, or collaboration. We're here to assist with event discovery and booking."
        />
        <meta name="author" content="EventDTL" />
        <meta property="og:title" content="Contact Us - EventDTL" />
        <meta
          property="og:description"
          content="Reach out to EventDTL for inquiries, support, or collaboration."
        />
        <meta property="og:url" content="https://www.eventdtl.com/contact-us" />
        <meta name="twitter:title" content="Contact Us - EventDTL" />
        <meta
          name="twitter:description"
          content="Contact EventDTL for event booking and discovery support."
        />
      </Head>
      <section className="py-8 px-4 md:px-16 bg-white">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form Section */}
          <div className=" bg-[#FAFAFA] rounded-xl p-6 md:p-12">
            <h2 className="text-3xl md:text-4xl text-center mb-4 koulen-font text-[#323334]">
              CONTACT US
            </h2>
            <p className="text-gray-600 text-center mb-6">
              Reach out to us for any inquiries or support. We’re here to help
              with all your needs!
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Name and Email Inputs */}
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.name ? "border-red-500" : ""
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>
                <div className="flex-1">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.email ? "border-red-500" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
              </div>
              {/* Phone Input */}
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-3 border rounded-lg bg-gray-100">+91</span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="86*********"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.phone ? "border-red-500" : ""
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
              {/* Message Textarea */}
              <div>
                <textarea
                  name="message"
                  placeholder="How We Can Help?"
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.message ? "border-red-500" : ""
                  }`}
                  rows="4"
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>
              {/* Submit Button */}
              <button
                type="submit"
                className="mx-auto block px-6 py-2 text-sm  bg-[#323334] text-white rounded-lg hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Contact Information & Google Map Section */}
          <div className="space-y-6">
            <div className="space-y-6 text-gray-700">
              <p className="flex items-center gap-4">
                <AiOutlineMail />{" "}
                <span className="font-bold">info@eventgmail.com</span>
              </p>
              <p className="flex items-center gap-4">
                <MdLocationOn /> 2nd Floor, Shree Krishna, 7, Shirole Road, opp.
                coffeeculture, Pune
              </p>
              <p className="flex items-center gap-4">
                <AiOutlinePhone /> +91 7020045454
              </p>
            </div>
            <div className="h-64 md:h-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.1352455640367!2d73.83913867465222!3d18.522789469107533!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfe2a4045b01%3A0x90eb69b7a2e8786c!2sEventDTL%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1737321458516!5m2!1sen!2sin"
                width="80%"
                height="80%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
        <div className="mt-16 flex justify-center">
          <Image
            src={bottomImage}
            alt="Wide Image"
            className="w-full max-w-4xl rounded-lg"
          />
        </div>
      </section>
    </>
  );
};

export default ContactUs;
