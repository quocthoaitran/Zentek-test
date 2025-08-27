"use client";

import { slides } from "@/lib/dummyData";

const HeroSectionDots = ({
  currentSlide,
  setCurrentSlide,
}: {
  currentSlide: number;
  setCurrentSlide: React.Dispatch<React.SetStateAction<number>>;
}) => {
  return (
    <div className="absolute bottom-2 md:bottom-3 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
      {slides.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentSlide(index)}
          className={`w-8 h-1 rounded-full cursor-pointer transition-colors ${
            index === currentSlide ? "bg-yellow-400" : "bg-white/60"
          }`}
        />
      ))}
    </div>
  );
};

export default HeroSectionDots;
