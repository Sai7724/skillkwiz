"use client";

import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import ScrollReveal from "@/components/scroll-reveal";

const ROWS = [
  {
    image: "/images/homepage/skills_1.png",
    alt: "Professional working at night on assessment tasks",
    title: "Evaluated Accurately",
    text: "Professionals are evaluated accurately in their chosen fields, with every skill benchmarked against the abilities the role actually demands.",
  },
  {
    image: "/images/homepage/skills_3.png",
    alt: "Professional at a workstation in a secure testing center",
    title: "Authenticated in Secure Centers",
    text: "Assessments are authenticated in our secure testing centers, so the person who took the test is the person your report describes — no impersonation, no fraud.",
  },
  {
    image: "/images/homepage/skills_4.png",
    alt: "Business professional reviewing a verified digital skill report",
    title: "Instant Verified Reports",
    text: "You get instant access to verified reports — giving you measured, evidence-backed skill information and eliminating the need for lengthy technical interviews.",
  },
];

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-14 bg-gradient-to-b from-white to-[#f2f7ff] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <ScrollReveal direction="up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block bg-[#f73e5d]/10 text-[#f73e5d] text-xs font-bold tracking-widest uppercase rounded-full px-4 py-1.5 mb-4">
              Why SkillKwiz
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4 leading-tight">
              Authenticate Skills, Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in
              their chosen fields. Our secure testing centers provide
              authenticated skill assessments, giving you instant access to
              verified reports—eliminating the need for lengthy technical
              interviews.
            </p>
          </div>
        </ScrollReveal>

        {/* Zigzag rows — image and text alternate sides (previous
            image collage removed) */}
        <div className="relative space-y-16 md:space-y-20">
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
                        imageLeft
                          ? "-left-3 sm:-left-4"
                          : "-right-3 sm:-right-4"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#0b2a4a] shadow-xl">
                      <Image
                        src={row.image}
                        alt={row.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover scale-[1.12] transition-transform duration-700 group-hover:scale-[1.2]"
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
                    <span className="text-[#f73e5d] text-xs font-bold tracking-widest uppercase">
                      0{i + 1}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#00418d] mt-2 mb-3">
                      {row.title}
                    </h3>
                    <div
                      aria-hidden="true"
                      className="w-16 h-1 rounded bg-[#f6c648] mb-4"
                    />
                    <p className="text-gray-700 leading-relaxed max-w-lg">
                      {row.text}
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>

        {/* CTAs */}
        <ScrollReveal direction="up" delay={0.15}>
          <div className="flex flex-wrap justify-center gap-3 mt-16">
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-7 py-3 rounded-full font-medium hover:bg-[#d92f4c] transition-colors"
            >
              Get Started
            </Link>
            <a
              href="/downloads/SkillKwiz-Sample-Report.pdf"
              download="SkillKwiz-Sample-Report.pdf"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-medium text-[#00418d] border border-[#00418d]/30 hover:bg-[#00418d] hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              View Sample Report
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
