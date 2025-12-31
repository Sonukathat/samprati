
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://picsum.photos/seed/n1/1920/1080',
    title: 'Serving Humanity with Compassion',
    subtitle: 'Together we can create a better tomorrow for everyone.',
  },
  {
    image: 'https://picsum.photos/seed/n2/1920/1080',
    title: 'Dignity for Every Elder',
    subtitle: 'Providing specialized care and emotional support to our seniors.',
  },
  {
    image: 'https://picsum.photos/seed/n3/1920/1080',
    title: 'Empowering the Next Generation',
    subtitle: 'Education and welfare programs for orphaned children.',
  },
];

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-white text-5xl md:text-7xl font-bold font-serif mb-6 transform translate-y-0 transition-all duration-700 delay-300 opacity-100 max-w-4xl">
              {slide.title}
            </h1>
            <p className="text-white text-xl md:text-2xl mb-10 max-w-2xl font-light opacity-90">
              {slide.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105">
                Donate Now
              </button>
              <button className="bg-white hover:bg-slate-100 text-blue-900 px-8 py-4 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105">
                Become a Volunteer
              </button>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-all"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              i === current ? 'bg-amber-500 w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
