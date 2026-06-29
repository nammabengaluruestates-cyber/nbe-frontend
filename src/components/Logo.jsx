import { useState } from "react";

const LOGO_SOURCES = [
  "/images/nbe-logo.png",
  "/images/nbe-logo.jpg",
  "/images/nbe-logo.jpeg",
  "/images/nbe-logo.webp",
  "/images/nbe-logo.svg",
  "/images/logo.svg",
];

export default function Logo({ className = "h-11 w-11 object-contain" }) {
  const [srcIndex, setSrcIndex] = useState(0);

  if (srcIndex >= LOGO_SOURCES.length) {
    return (
      <div className={`flex items-center justify-center rounded-sm bg-nbe-gold text-nbe-dark font-bold text-sm ${className}`}>
        NBE
      </div>
    );
  }

  return (
    <img
      src={LOGO_SOURCES[srcIndex]}
      alt="Namma Bengaluru Estates Logo"
      className={className}
      onError={() => setSrcIndex((i) => i + 1)}
    />
  );
}
