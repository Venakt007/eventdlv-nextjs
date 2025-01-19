"use client";
import BottomImage from "@/components/shared/BottomImage";
import React, { useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";

const FAQPage = () => {
  const [activeQuestion, setActiveQuestion] = useState(null);

  const faqData = [
    {
      category: "GENERAL QUESTIONS",
      questions: [
        {
          question: "Why Event DTL ?",
          answer: "Event DTL is a platform that...",
        },
        {
          question: "Select event type",
          answer: "You can select an event type by...",
        },
        {
          question: "How do I book tickets for an event?",
          answer: "To book tickets, follow these steps...",
        },
      ],
    },
    {
      category: "TICKETS & BOOKING",
      questions: [
        {
          question: "Can I transfer my ticket to someone else?",
          answer: "Yes, you can transfer your ticket by...",
        },
        {
          question: "How will I receive my tickets?",
          answer: "You will receive your tickets via...",
        },
        {
          question: "What if I lose my ticket?",
          answer: "If you lose your ticket, you can...",
        },
        {
          question: "Can I get a refund on my ticket?",
          answer: "Refund policies depend on...",
        },
      ],
    },
    {
      category: "OTHERS",
      questions: [
        {
          question: "Can I organise my event on Eventful?",
          answer: "Yes, you can organize your event by...",
        },
        {
          question: "Are there any discounts available?",
          answer: "Discounts are available for...",
        },
      ],
    },
    {
      category: "PAYMENT & PRICING",
      questions: [
        {
          question: "What payment methods are accepted?",
          answer: "We accept credit cards, PayPal, and more.",
        },
        {
          question: "Are there any additional fees?",
          answer: "Some events may have additional fees...",
        },
        {
          question: "Is my payment information secure?",
          answer: "We use industry-standard encryption to...",
        },
      ],
    },
    {
      category: "EVENT INFORMATION",
      questions: [
        {
          question: "How do I find more details about an event?",
          answer: "You can find event details by...",
        },
        {
          question: "What happens if an event is cancelled or rescheduled?",
          answer: "If an event is cancelled, you will...",
        },
      ],
    },
    {
      category: "CUSTOMER SUPPORT",
      questions: [
        {
          question: "How do I contact customer support?",
          answer: "You can contact customer support via...",
        },
        {
          question: "What should I do if I encounter an issue during booking?",
          answer: "If you face an issue, try...",
        },
      ],
    },
  ];

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  return (
    <div className="py-8 px-4">
      <h1 className="text-4xl text-center md:text-5xl mb-4 koulen-font text-[#323334]">
        GETTING STARTED:{" "}
        <span className="text-[#EA574B]">FREQUENTLY ASKED QUESTIONS</span>
      </h1>
      <div className="w-5/6 h-[2px] bg-[#323334] mx-auto mb-8"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 md:px-12">
        {faqData.map((category, categoryIndex) => (
          <div key={categoryIndex} className="space-y-6">
            <h2 className="text-3xl koulen-font text-gray-800">
              {category.category}
            </h2>
            {category.questions.map((item, index) => (
              <div
                key={index}
                className="border border-gray-300 rounded-md p-4 bg-white shadow-sm"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleQuestion(`${categoryIndex}-${index}`)}
                >
                  <span className="font-semibold text-gray-700">
                    {item.question}
                  </span>
                  <span className="text-[#A2A2A6]">
                    {activeQuestion === `${categoryIndex}-${index}` ? (
                      <IoIosArrowUp size={20} />
                    ) : (
                      <IoIosArrowDown size={20} />
                    )}
                  </span>
                </div>
                {activeQuestion === `${categoryIndex}-${index}` && (
                  <p className="mt-2 text-gray-600">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <BottomImage />
    </div>
  );
};

export default FAQPage;
