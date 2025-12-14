"use client";

import Image from "next/image";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#B6E5F0] via-white to-[#89CFF0] pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8 flex justify-center">
            <Image
              src="/logo.png"
              alt="Luna & Co. Logo"
              width={120}
              height={120}
              className="object-contain"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
            Luna & Co.
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-4 font-light">
            Custom Hand-Painted Wall Art & Murals
          </p>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Transforming spaces with beautiful murals and Luna-Cesseties
          </p>
          <button
            onClick={scrollToContact}
            className="bg-[#6BB3D6] hover:bg-[#5AA3C6] text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
}

