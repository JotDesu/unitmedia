import React, { useEffect, useState } from "react";

function HeroSection() {
  // Kembali menggunakan path gambar lokal sesuai permintaan Anda
  const images = [
    "/images/hero1.jpg",
    "/images/hero2.jpg",
    "/images/hero3.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full overflow-hidden bg-neutral-950">
      {/* Container dengan aspek rasio responsif:
        - Mobile: aspect-[4/5] agar foto menyusut proporsional
        - Desktop: md:h-screen untuk tampilan penuh
      */}
      <div className="relative aspect-4/5 sm:aspect-video md:h-screen w-full overflow-hidden">
        {/* Background Slider */}
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
              index === currentIndex
                ? "opacity-100 scale-105"
                : "opacity-0 scale-100"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          >
            {/* Gradient Overlay untuk keterbacaan teks */}
            <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-950/70 to-transparent"></div>
            <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-transparent to-transparent"></div>
          </div>
        ))}

        {/* Content */}
        <div className="absolute inset-0 z-10 flex items-end md:items-center">
          <div className="container mx-auto px-4 md:px-8 pb-10 md:pb-0">
            <div className="max-w-3xl animate-fadeIn mt-24 md:mt-40">
              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white mb-3 md:mb-6 leading-tight drop-shadow-md">
                Unit Media
                <br className="hidden md:block" /> Informasi
              </h1>
              {/* Description */}
              <p className="text-neutral-300 text-xs sm:text-sm md:text-lg mb-6 md:mb-10 max-w-xl md:max-w-2xl leading-relaxed opacity-90">
                Wadah kreativitas Pramuka Penegak dalam menyampaikan informasi
                yang inspiratif, edukatif, dan inovatif melalui kacamata digital
                yang modern.
              </p>
            </div>
          </div>
        </div>

        {/* Pagination */}
        <div className="absolute bottom-6 md:bottom-10 left-0 right-0 z-20">
          <div className="container mx-auto px-4">
            <div className="flex gap-2 justify-start md:justify-center">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    currentIndex === index
                      ? "w-10 bg-blue-500"
                      : "w-4 bg-white/20"
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default HeroSection;
