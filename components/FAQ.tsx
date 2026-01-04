"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How far in advance should I book?",
      answer: "We recommend booking at least 2-4 weeks in advance to ensure availability, especially for weekends and peak seasons. However, we can sometimes accommodate last-minute requests depending on our schedule.",
    },
    {
      question: "What is included in the service?",
      answer: "Our service includes professional hibachi chefs, all cooking equipment, premium ingredients, fried rice, seasonal vegetables, and signature sauces. The chef will perform an entertaining cooking show while preparing your meal.",
    },
    {
      question: "Do you provide tables and seating?",
      answer: "We provide the hibachi grill and cooking equipment. Tables and seating arrangements should be provided by the host or venue. We can work with your existing setup.",
    },
    {
      question: "What are your minimum guest requirements?",
      answer: "We typically require a minimum of 10 guests for our standard service. For smaller groups, please contact us to discuss custom arrangements.",
    },
    {
      question: "Do you accommodate dietary restrictions?",
      answer: "Yes! We offer vegetarian, vegan, and kosher options. Please inform us of any dietary restrictions or allergies when making your reservation so we can prepare accordingly.",
    },
    {
      question: "What areas do you serve?",
      answer: "We serve throughout Southern California including Los Angeles, Orange County, San Diego, Riverside, San Bernardino, and surrounding areas. Contact us to confirm service availability for your specific location.",
    },
    {
      question: "How long does the service last?",
      answer: "A typical hibachi service lasts approximately 1.5-2 hours, depending on the number of guests. This includes setup, cooking, and cleanup time.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, debit cards, and bank transfers. A deposit is typically required to secure your booking, with the balance due on the day of the event.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Frequently Asked Questions</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-800 transition-colors"
              >
                <span className="text-white font-semibold text-lg">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-yellow-400 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-800 border-t border-gray-700">
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a
            href="#reserve"
            className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-dark font-bold px-8 py-3 rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

