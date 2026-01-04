export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Reserve",
      description: "Pick your date, group size, and menu. We confirm availability and details.",
      image: "/step1.jpg", // Placeholder
    },
    {
      number: "2",
      title: "We Arrive",
      description: "Our chef and team set up onsite and bring all the essentials for the show.",
      image: "/step2.jpg", // Placeholder
    },
    {
      number: "3",
      title: "Enjoy",
      description: "Sit back while we cook, entertain, and serve an unforgettable hibachi experience.",
      image: "/step3.jpg", // Placeholder
    },
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            How it works
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg overflow-hidden border border-yellow-600/30 hover:border-yellow-600 transition-all"
            >
              {/* Image Placeholder */}
              <div className="relative h-64 bg-gray-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-3xl font-bold text-red-500">{step.number}</span>
                    </div>
                    <p className="text-gray-400 text-sm">Event Image</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {step.number}) {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

