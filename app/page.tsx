"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(true);

  const playVideo = () => {
    videoRef.current?.play();
    setShowPlay(false);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* 4 Banner slides (same texts as skillkwiz.com) - below the fixed header */}
      <LetterCarousel />

      {/* SkillKwiz tag */}
      <div className="bg-white pt-6 pb-2">
        <div className="bg-[#f6c648] text-[#00418d] py-3 px-6 inline-block transform skew-x-12 ml-4">
          <div className="transform -skew-x-12">
            <h2 className="text-lg md:text-xl font-bold">
              SkillKwiz – Verified Skills, Simplified Hiring
            </h2>
          </div>
        </div>
      </div>

      {/* What is SkillKwiz - from skillkwiz.com */}
      <section className="py-8 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#00418d] mb-3">
            What is SkillKwiz?
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto mb-5">
            SkillKwiz seeks to benchmark people&apos;s skills in their chosen
            profession. We conduct skill testing in secure centers with
            candidate authentication. The skill reports will be available to
            you, so you no longer have to conduct technical interviews. If the
            skill report for your prospective employee is already available,
            you will get access to it. Otherwise, you could authorize the
            individual to undertake a test with us.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/downloads/SkillKwiz-An-Introduction.pdf"
              download="SkillKwiz-An-Introduction.pdf"
              className="text-[#00418d] font-medium hover:underline"
            >
              Read more
            </a>
            <span className="text-gray-300">|</span>
            <Link
              href="/services"
              className="text-[#00418d] font-medium hover:underline"
            >
              Try it
            </Link>
          </div>
        </div>
      </section>

      {/* Video - plays correctly with its actual thumbnail (poster frame) */}
      <section className="pb-8 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-[#000c2a]">
            <video
              ref={videoRef}
              className="w-full h-auto max-h-[420px] object-cover"
              poster="/images/homepage/banner_video_poster.jpg"
              controls
              muted
              loop
              playsInline
              preload="metadata"
              onPause={() => setShowPlay(true)}
              onPlay={() => setShowPlay(false)}
            >
              <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            {showPlay && (
              <button
                onClick={playVideo}
                aria-label="Play SkillKwiz video"
                className="absolute inset-0 flex items-center justify-center group"
              >
                <span className="w-20 h-20 bg-[#f73e5d] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-10 h-10 text-white ml-1" fill="white" />
                </span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Rest of the content */}
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
