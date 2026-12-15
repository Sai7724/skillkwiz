"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface ThankYouPopupProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onClose: () => void;
}

export default function ThankYouPopup({
  title = "Thank You!",
  message = "Your request has been submitted successfully. We will get back to you shortly.",
  buttonText = "Continue",
  onClose,
}: ThankYouPopupProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 p-1"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="flex justify-center mb-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-[#00418d] mb-2">{title}</h2>
        <p className="text-gray-600 mb-6">{message}</p>
        <button
          onClick={onClose}
          className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-full font-medium hover:bg-[#d92f4c] transition-colors"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
