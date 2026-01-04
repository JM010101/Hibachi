"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Visual */}
          <div className={`relative h-[500px] lg:h-[600px] transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}>
            <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-orange-900/20 to-yellow-900/20 rounded-lg overflow-hidden">
              {/* Placeholder for chef image/video */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900 rounded-lg">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  <p className="text-gray-400">Chef Image/Video</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Text */}
          <div className={`text-white transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-white">Premium Hibachi</span>
              <br />
              <span className="text-red-500">Catering At Your Place</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
              We bring the show, flavors, and a chef-driven experience to your backyard or event.
            </p>
            <a
              href="#reserve"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Book Now
            </a>

            {/* Statistics */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-gray-800">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-1">5-Star</div>
                <div className="text-sm text-gray-400">Culinary Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-1">10,000+</div>
                <div className="text-sm text-gray-400">Events Served</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-1">9 Years</div>
                <div className="text-sm text-gray-400">of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-500 mb-1">99%</div>
                <div className="text-sm text-gray-400">Guest Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
