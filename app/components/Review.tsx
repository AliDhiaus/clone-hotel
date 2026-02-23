"use client";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { dataReviews } from "../lib/DataReviews";
import { AnimatedLink } from "./AnimatedLink";

const Review = () => {
  const [current, setCurrent] = useState(0);
  const nextSlide = () => {
    setCurrent((prev) => (prev === dataReviews.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? dataReviews.length - 1 : prev - 1));
  };

  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="border-b pb-10 flex flex-col sm:flex-row sm:justify-between gap-8">
          <div className="space-y-6">
            <h3 className="text-4xl md:text-5xl font-light leading-tight text-[#C69C4D]">
              What Our Guests <br /> Have To Say About Us
            </h3>
            <div className="flex gap-10 text-sm text-[#C69C4D]">
              <div className="flex items-center gap-2">
                <span>4.8</span>
                <Star className="w-4 h-4 fill-current stroke-none" />
                <span className="opacity-70">/ 295 Tripadvisor Reviews</span>
              </div>

              <div className="flex items-center gap-2">
                <span>4.7</span>
                <Star className="w-4 h-4 fill-current stroke-none" />
                <span className="opacity-70">/ 742 Google Reviews</span>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4 text-[#C69C4D]">
            <button
              onClick={prevSlide}
              disabled={current === 0}
              className="border p-6 rounded-md disabled:opacity-40"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={nextSlide}
              disabled={current === dataReviews.length - 1}
              className="border p-6 rounded-md disabled:opacity-40"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="mt-12 overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {dataReviews.map((review) => (
              <div key={review.id} className="min-w-full">
                <div className="space-y-5 sm:flex sm:space-y-0 sm:gap-14 sm:justify-between xl:gap-44">
                  <header className="grid grid-cols-[1fr_auto] gap-4 sm:grid-rows-[auto_1fr] sm:grid-cols-[auto_auto] sm:gap-x-11 sm:gap-y-2.5 xl:gap-x-36">
                    <h3 className="text-2xl col-span-1 order-first sm:order-0">
                      {review.name}
                    </h3>
                    <h3 className="text-2xl sm:row-span-2 order-last sm:order-0">
                      &quot;{review.title}&quot;
                    </h3>
                    <span className="text-sm opacity-60 order-1 sm:order-0">
                      {review.month} {review.year}
                    </span>
                  </header>
                  <div className="space-y-5 sm:w-1/2 max-w-lg">
                    <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                      {review.content}
                    </p>
                    {review.link && (
                      <AnimatedLink
                        href={review.link}
                        variant="wipe"
                        className="uppercase text-[#C69C4D] mt-6 z-10"
                      >
                        Continue Reading
                      </AnimatedLink>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
