"use client";

import ThankYouPopup from "@/components/thank-you-popup";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

// Registration success is shown as a prominent Thank You popup
// (previously this was inline text that was easy to miss).
export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <ThankYouPopup
      title={title}
      message={message}
      buttonText={buttonText}
      onClose={onContinue}
    />
  );
}
