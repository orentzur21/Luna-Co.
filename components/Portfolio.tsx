import Image from "next/image";

export default function Portfolio() {
  const images = [
    "/images/1a.webp",
    "/images/1b.webp",
    "/images/1c.webp",
    "/images/1d.webp",
    "/images/1e.webp",
    "/images/2a.webp",
    "/images/2b.webp",
    "/images/2c.webp",
  ];

  return (
    <section
      id="portfolio"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-4">
          Portfolio
        </h2>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Explore our recent work and creative projects
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((src, index) => (
            <div
              key={index}
              className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Image
                src={src}
                alt={`Luna & Co. Portfolio Image ${index + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

