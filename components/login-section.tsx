"use client";

import { useState } from "react";
import Image from "next/image";
import ThankYouPopup from "@/components/thank-you-popup";
import ScrollReveal from "@/components/scroll-reveal";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [popup, setPopup] = useState<{ title: string; message: string } | null>(
    null
  );

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setPopup({
      title: "Thank You!",
      message:
        "You are signed in successfully. Continue to Services to access your SkillKwiz account.",
    });
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setPopup({
      title: "Thank You for Signing Up!",
      message:
        "Your SkillKwiz account has been created successfully. Please sign in to continue.",
    });
  };

  return (
    <section id="signup" className="py-10 bg-[#000c2a] scroll-mt-20">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal direction="scale">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - light image (Skill Assessment graphic removed) */}
          <div className="w-full md:w-1/2 relative min-h-[260px]">
            <Image
              src="/images/homepage/Carousel/Secure Center.jpg"
              alt="Skill Assessment Library"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-lg px-4 py-3 shadow">
              <p className="text-[#00418d] font-bold text-lg leading-tight">
                Skill Assessment Library
              </p>
              <p className="text-gray-600 text-sm">
                The World&apos;s Largest Skill Assessment Library — 3000+
                skills
              </p>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Tabs */}
              <div className="flex rounded-full bg-white/10 p-1 mb-6">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`flex-1 py-2 rounded-full font-medium transition-colors ${
                    mode === "signin"
                      ? "bg-[#f73e5d] text-white"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`flex-1 py-2 rounded-full font-medium transition-colors ${
                    mode === "signup"
                      ? "bg-[#f73e5d] text-white"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {mode === "signin" ? (
                <>
                  <h2 className="text-xl font-bold text-white mb-6">
                    Sign in to SkillKwiz
                  </h2>
                  <form className="space-y-4" onSubmit={handleSignIn}>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        required
                        placeholder="Password"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <label className="flex items-center text-white">
                        <input type="checkbox" className="h-4 w-4 mr-2" />
                        Remember me
                      </label>
                      <button
                        type="button"
                        className="text-white hover:underline"
                        onClick={() =>
                          setPopup({
                            title: "Thank You!",
                            message:
                              "A password reset link has been sent to your email (demo).",
                          })
                        }
                      >
                        Forget Password?
                      </button>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                    >
                      Sign In
                    </button>
                    <p className="text-center text-white text-sm">
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        className="underline font-medium"
                        onClick={() => setMode("signup")}
                      >
                        Sign Up
                      </button>
                    </p>
                  </form>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-white mb-6">
                    Create your SkillKwiz account
                  </h2>
                  <form className="space-y-4" onSubmit={handleSignUp}>
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Email"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        required
                        placeholder="Password"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      />
                    </div>
                    <div>
                      <select
                        required
                        defaultValue="employee"
                        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                        aria-label="Account type"
                      >
                        <option value="employee">Employee</option>
                        <option value="employer">Employer</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
                    >
                      Sign Up
                    </button>
                    <p className="text-center text-white text-sm">
                      Already have an account?{" "}
                      <button
                        type="button"
                        className="underline font-medium"
                        onClick={() => setMode("signin")}
                      >
                        Sign In
                      </button>
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
        </ScrollReveal>
      </div>

      {popup && (
        <ThankYouPopup
          title={popup.title}
          message={popup.message}
          buttonText="Continue"
          onClose={() => {
            setPopup(null);
            if (popup.title.includes("Signing Up")) setMode("signin");
          }}
        />
      )}
    </section>
  );
}
