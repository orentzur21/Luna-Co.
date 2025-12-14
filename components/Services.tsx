export default function Services() {
  const services = [
    {
      icon: "🎨",
      title: "Paint Palette",
      description: "Custom color consultation and palette design for your space",
      price: "Starting at $15",
    },
    {
      icon: "🖌️",
      title: "Paint Brush",
      description: "Hand-painted murals and wall art tailored to your vision",
      price: "Starting at $20",
    },
    {
      icon: "👗",
      title: "Apron",
      description: "Complete design service including planning and execution",
      price: "Starting at $25",
    },
    {
      icon: "📦",
      title: "Paint Package",
      description: "Complete package combining all services for the best value",
      price: "Starting at $45",
    },
  ];

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-white to-[#B6E5F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
          Services & Pricing
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Choose the perfect service for your project
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="text-6xl mb-4 text-center">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 text-center min-h-[60px]">
                {service.description}
              </p>
              <div className="text-center">
                <span className="text-xl font-semibold text-[#6BB3D6]">
                  {service.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

