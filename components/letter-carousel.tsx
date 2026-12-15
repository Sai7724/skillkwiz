"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// The 4 banners and their texts are the same as on skillkwiz.com
const slides = [
  {
    title: "Say Goodbye to Technical Interviews!",
    description:
      "SkillKwiz seeks to benchmark people's skills in their chosen profession. The skill reports will be available to you, so you no longer have to conduct technical interviews.",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Say Goodbye to Technical Interviews",
  },
  {
    title: "Assessments in Secure Centers",
    description:
      "We conduct skill testing in secure centers with candidate authentication, giving you verified reports you can trust.",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Assessments in Secure Centers",
  },
  {
    title: "Candidate Authentication Eliminating Fraud",
    description:
      "Candidates are authenticated through multiple identification layers including biometric verification, periodically validated throughout the test.",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Candidate Authentication Eliminating Fraud",
  },
  {
    title: "The World's Largest Skill Assessment Library",
    description:
      "Our huge skill library of over 3000 skills means you can choose a wide variety of skill sets against which to measure candidates.",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "The World's Largest Skill Assessment Library",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused, currentSlide]);

  return (
    <section
      aria-label="SkillKwiz banners"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#eef5ff] via-white to-[#fdf0f3]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="relative h-[480px] sm:h-[440px] lg:h-[460px] w-full max-w-7xl mx-auto">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.title}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                isActive
                  ? "opacity-100 translate-x-0 pointer-events-auto"
                  : "opacity-0 translate-x-8 pointer-events-none"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full items-center gap-2 lg:gap-8 px-5 sm:px-8 py-6 lg:py-10">
                {/* Text - same as skillkwiz.com */}
                <div className="order-2 lg:order-1 text-center lg:text-left pb-12 lg:pb-0">
                  <h2 className="text-3xl md:text-5xl font-extrabold text-[#00418d] leading-tight mb-3 md:mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-gray-700 text-sm md:text-lg max-w-xl mx-auto lg:mx-0 mb-5 md:mb-7">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                    <Link
                      href="/services"
                      className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-7 py-3 rounded-full font-medium hover:bg-[#d92f4c] transition-colors"
                    >
                      Get Started
                    </Link>
                    <a
                      href="/downloads/SkillKwiz-An-Introduction.pdf"
                      download="SkillKwiz-An-Introduction.pdf"
                      className="inline-flex items-center gap-2 text-[#00418d] font-medium hover:underline"
                    >
                      <Download className="w-4 h-4" />
                      Download Introduction
                    </a>
                  </div>
                </div>

                {/* Image - shown clearly (light background, no dark blur overlay) */}
                <div className="order-1 lg:order-2 relative h-52 sm:h-60 lg:h-full w-full">
                  <Image
                    src={slide.backgroundImage}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                    priority={index === 0}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 p-2 rounded-full shadow-md border border-gray-100 z-10"
        aria-label="Previous banner"
      >
        <ChevronLeft className="h-6 w-6 text-[#00418d]" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-50 p-2 rounded-full shadow-md border border-gray-100 z-10"
        aria-label="Next banner"
      >
        <ChevronRight className="h-6 w-6 text-[#00418d]" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-[#00418d]/30 w-2.5"
            }`}
            aria-label={`Go to banner ${index + 1}: ${slide.title}`}
          />
        ))}
      </div>
    </section>
  );
}
