"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/90 to-dark">
        <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-dark/50"></div>
      </div>

      {/* Animated Flames Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-orange-500/20 via-red-500/10 to-transparent animate-pulse"></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
          <span className="text-gradient">Authentic Hibachi</span>
          <br />
          <span className="text-white">Catering Experience</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Bringing the excitement and flavor of hibachi cooking directly to your event. 
          Experience premium teppanyaki service at your location.
        </p>
        <a
          href="#reserve"
          className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-dark font-bold text-lg px-8 py-4 rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
        >
          Book Now
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-yellow-400"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}

