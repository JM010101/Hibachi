export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-dark to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">About Us</span>
          </h2>
        </div>

        {/* Content */}
        <div className="bg-gray-900 rounded-lg p-8 md:p-12 border border-gray-800">
          <div className="prose prose-invert max-w-none">
            <p className="text-gray-300 text-lg mb-6">
              Welcome to <span className="text-yellow-400 font-semibold">Hibachi SoCal</span>, 
              Southern California's premier hibachi catering service. We bring the excitement, 
              flavor, and entertainment of authentic Japanese teppanyaki directly to your event.
            </p>
            
            <p className="text-gray-300 text-lg mb-6">
              Our skilled chefs are masters of the teppanyaki grill, creating an unforgettable 
              dining experience that combines culinary excellence with entertaining performance. 
              Whether you're hosting a birthday party, corporate event, wedding, or any special 
              occasion, we deliver a premium hibachi experience that will leave your guests amazed.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-gray-400">Only the finest ingredients</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Entertainment</h3>
                <p className="text-gray-400">Chef performance included</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Reliable Service</h3>
                <p className="text-gray-400">On-time, every time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

