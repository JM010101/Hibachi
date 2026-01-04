export default function ServiceAreas() {
  const serviceAreas = [
    "Los Angeles",
    "Orange County",
    "San Diego",
    "Riverside",
    "San Bernardino",
    "Ventura",
    "Santa Barbara",
    "Long Beach",
    "Irvine",
    "Anaheim",
    "Pasadena",
    "Beverly Hills",
  ];

  return (
    <section className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Service Areas</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We proudly serve Southern California
          </p>
        </div>

        {/* Service Areas Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-12">
          {serviceAreas.map((area, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-6 text-center border border-gray-800 hover:border-yellow-400 transition-all hover:shadow-lg"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-6 h-6 text-dark"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <p className="text-white font-semibold">{area}</p>
            </div>
          ))}
        </div>

        {/* Map Placeholder */}
        <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
          <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <svg
                className="w-16 h-16 text-gray-600 mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <p className="text-gray-400">Interactive Map</p>
              <p className="text-gray-500 text-sm mt-2">
                Map integration can be added here (Google Maps API)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

