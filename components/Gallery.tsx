export default function Gallery() {
  const galleryImages = [
    { id: 1, alt: "Hibachi chef cooking" },
    { id: 2, alt: "Delicious hibachi meal" },
    { id: 3, alt: "Teppanyaki grill" },
    { id: 4, alt: "Event setup" },
    { id: 5, alt: "Happy guests" },
    { id: 6, alt: "Chef performance" },
    { id: 7, alt: "Fresh ingredients" },
    { id: 8, alt: "Catering service" },
  ];

  return (
    <section id="gallery" className="py-20 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Gallery</span>
          </h2>
          <p className="text-gray-400 text-lg">
            See our hibachi catering in action
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative aspect-square bg-gray-900 rounded-lg overflow-hidden group cursor-pointer border border-gray-800 hover:border-yellow-400 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-orange-500/20 to-red-500/20 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-yellow-400/20 transition-colors">
                    <svg
                      className="w-8 h-8 text-yellow-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm text-gray-300">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-400 mb-4">Want to see more?</p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-dark font-bold px-8 py-3 rounded-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 transform"
          >
            Follow Us on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

