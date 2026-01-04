export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      event: "Birthday Party",
      rating: 5,
      text: "Amazing experience! The chef was entertaining and the food was incredible. Our guests are still talking about it weeks later.",
    },
    {
      name: "Michael Chen",
      event: "Corporate Event",
      rating: 5,
      text: "Professional service from start to finish. The hibachi show was a hit with our team, and the food quality exceeded expectations.",
    },
    {
      name: "Emily Rodriguez",
      event: "Wedding Reception",
      rating: 5,
      text: "Perfect addition to our wedding! The interactive cooking experience was unique and memorable. Highly recommend!",
    },
    {
      name: "David Kim",
      event: "Anniversary Party",
      rating: 5,
      text: "Outstanding service and delicious food. The chef made our special day even more memorable with his skills and personality.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">What Our Clients Say</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Don't just take our word for it
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-8 border border-gray-800 hover:border-yellow-400 transition-all"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 mb-6 text-lg italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

