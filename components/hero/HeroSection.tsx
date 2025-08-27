"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { slides } from "@/lib/dummyData";
import HeroSectionDots from "./HeroSectionDots";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative max-h-min w-full bg-gradient-to-br from-primary via-primary/80 to-accent/20 overflow-hidden">
      <div className="w-full h-full">
        <Image
          src={slides[currentSlide] || "/placeholder.svg"}
          width={800}
          height={450}
          objectFit="cover"
          // sizes="full"
          alt="NFT Art"
          className="w-full h-full rounded-lg opacity-90 transition-all duration-500"
        />
      </div>

      <HeroSectionDots
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
      />
    </section>
  );
};

export default HeroSection;
