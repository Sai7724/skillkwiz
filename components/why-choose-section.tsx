"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

const ROWS = [
  {
    icon: "/images/homepage/books.gif",
    alt: "Animated books representing the SkillKwiz skill library",
    title: "Skill Library",
    text: "Our huge skill library of over 3000 skills means you can choose a wide variety of skill sets against which to measure candidates. You can pick and choose skills and we will take care of the testing for you.",
  },
  {
    icon: "/images/homepage/guard.gif",
    alt: "Animated shield representing secure testing at SkillKwiz",
    title: "Secure Testing",
    text: "Our testing is done in secure centers around the world. Candidates are authenticated with Government-approved identification such as passports, tax IDs, and social security numbers, which are then prominently displayed on their test reports.",
  },
  {
    icon: "/images/homepage/dollar.gif",
    alt: "Animated coin representing flexible SkillKwiz pricing",
    title: "Flexible Pricing",
    text: "We provide you with flexible pricing options. You could pay per report, or you could choose to save by subscribing to pricing plans that offer you unlimited reports.",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative py-14 text-white overflow-hidden bg-[#003b8e]">
      {/* Full-section background (single layer — no white band) */}
      <div aria-hidden="true" className="absolute inset-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#003b8e]/85 via-[#00418d]/75 to-[#000c2a]/90" />
        <img
          src="/images/homepage/home_globe.gif"
          alt=""
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] max-w-none opacity-20 pointer-events-none"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Why Choose Skill<span className="text-[#f73e5d]">Kwiz</span> ?
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-14 text-sm md:text-base text-blue-100">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br />
            Experience the difference SkillKwiz can make for your organization.
          </p>
        </ScrollReveal>

        {/* Zigzag rows — image and text alternate sides on desktop,
            stacking image-first on mobile */}
        <div className="relative space-y-16 md:space-y-20">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />
          {ROWS.map((row, i) => {
            const imageLeft = i % 2 === 0;
            return (
              <div
                key={row.title}
                className="relative grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center"
              >
                {/* Image panel */}
                <ScrollReveal
                  direction={imageLeft ? "left" : "right"}
                  className={imageLeft ? "" : "md:order-2"}
                >
                  <div className="group relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -top-4 z-10 w-12 h-12 rounded-full bg-[#f73e5d] text-white font-bold flex items-center justify-center shadow-lg ${
                        imageLeft ? "-left-3 sm:-left-4" : "-right-3 sm:-right-4"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white shadow-2xl">
                      <img
                        src={row.icon}
                        alt={row.alt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </ScrollReveal>

                {/* Text panel */}
                <ScrollReveal
                  direction={imageLeft ? "right" : "left"}
                  delay={0.12}
                  className={imageLeft ? "" : "md:order-1"}
                >
                  <div>
                    <span className="text-[#f6c648] text-xs font-bold tracking-widest uppercase">
                      0{i + 1}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-3">
                      {row.title}
                    </h3>
                    <div
                      aria-hidden="true"
                      className="w-16 h-1 rounded bg-[#f73e5d] mb-4"
                    />
                    <p className="text-blue-100 leading-relaxed max-w-lg">
                      {row.text}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="text-center mt-16">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Join the Talent Revolution
            </h3>
            <p className="max-w-2xl mx-auto mb-6 text-sm md:text-base text-blue-100">
              Take the first step towards transforming your hiring process.
              Make selection a breeze with our tried and tested platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-full font-medium hover:bg-[#e6bc2a] transition-colors"
              >
                Get Started
              </Link>
              <a
                href="/downloads/SkillKwiz-An-Introduction.pdf"
                download="SkillKwiz-An-Introduction.pdf"
                className="inline-flex items-center gap-2 text-white font-medium hover:underline"
              >
                <Download className="w-4 h-4" />
                Download Introduction
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
