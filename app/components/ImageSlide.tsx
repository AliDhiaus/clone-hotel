"use client";
import { FC, useState } from "react";
import Image from "next/image";
import { ImageSlideProps } from "../types/global";
import { ArrowLeft, ArrowRight } from "lucide-react";

const ImageSlide: FC<ImageSlideProps> = ({ images, className }) => {
  const [index, setIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const hasMultiple = images.length > 1;

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>  
    <figure className="relative w-full h-full group">  
      {images.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt="Slider Image"
          fill
          className={`object-cover transition-opacity duration-700 z-0 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {hasMultiple && (
        <div className="absolute bottom-5 inset-x-4 flex items-center justify-between">
          <button
            onClick={prevSlide}
            className="w-14 h-14 flex items-center justify-center 
                rounded-md border border-white/50 
                bg-white/20 backdrop-blur-xl 
                opacity-0 group-hover:opacity-100 
                transition-all duration-300"
          >
            <ArrowLeft className="stroke-1 text-white" />
          </button>

          <div className="flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-3 h-3 rounded-full transition-opacity duration-300 ${
                  i === index
                    ? "bg-white opacity-100"
                    : "bg-white opacity-50 hover:opacity-100"
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="w-14 h-14 flex items-center justify-center 
                rounded-md border border-white/50 
                bg-white/20 backdrop-blur-xl 
                opacity-0 group-hover:opacity-100 
                transition-all duration-300"
          >
            <ArrowRight className="stroke-1 text-white" />
          </button>
        </div>
      )}
    </figure>
  </div>
  );
};

export default ImageSlide;