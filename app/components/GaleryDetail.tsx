"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { dataGalery } from "../lib/DataGalery";
import ImageSlide from "./ImageSlide";

const GaleryDetail = ({ initialStep = 0 }: { initialStep?: number }) => {
  const [step, setStep] = useState(initialStep);
  const [showTerms, setShowTerms] = useState(false);

  const item = dataGalery[step];
  const total = dataGalery.length;

  const goTo = (next: number) => {
    setStep(next);
    setShowTerms(false);
  };

  return (
    <div className="flex flex-col md:flex-row w-full h-dvh overflow-hidden">
      <div className="w-full h-56 sm:h-72 md:hidden">
        <ImageSlide
          key={step}
          images={Array.isArray(item.image) ? item.image : [item.image]}
          className="h-60 sm:h-72"
        />
      </div>

      <div className="hidden md:block md:w-[45%] h-full shrink-0">
        <ImageSlide
          key={step}
          images={Array.isArray(item.image) ? item.image : [item.image]}
          className="h-160"
        />
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto px-6 py-6 sm:px-10 sm:py-8 xl:px-14">
        <span className="text-sm text-[#C69C4D] opacity-70 mb-4 sm:mb-6">
          {step + 1} / {total}
        </span>

        <div className="space-y-3 mb-6 sm:mb-8">
          {item.time && (
            <span className="inline-block text-xs uppercase tracking-widest text-[#C69C4D] opacity-70 border border-[#C69C4D] px-3 py-1 rounded-full">
              {item.time}
            </span>
          )}
          {item.subtitle && (
            <p className="text-sm italic opacity-60">{item.subtitle}</p>
          )}
          <h2 className="text-[#C69C4D] text-2xl sm:text-3xl xl:text-4xl font-light leading-tight max-w-md">
            {item.title}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed opacity-80 max-w-xl">
            {item.description}
          </p>
        </div>

        <div className="flex-1 space-y-5">
          {!showTerms ? (
            <>
              {item.opsional.length > 0 && (
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {item.opsional.map((opt, idx) => (
                    <li
                      key={idx}
                      className="border-b border-[#C69C4D] pb-3 text-xs sm:text-sm opacity-80"
                    >
                      {opt}
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <ul className="grid gap-3">
              {item.inclusions.map((inc, idx) => (
                <li
                  key={idx}
                  className="border-b border-[#C69C4D] pb-3 text-xs sm:text-sm opacity-80"
                >
                  {inc}
                </li>
              ))}
              <li className="border-b border-[#C69C4D] pb-3 text-xs sm:text-sm">
                Please contact our reservation team at{" "}
                <span className="text-[#C69C4D]">
                  reservations@ulamanbali.com
                </span>{" "}
                for more detail&apos;s information
              </li>
            </ul>
          )}

          {item.packages.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {item.packages.map((pkg, idx) => (
                <li key={idx} className="space-y-2">
                  <span className="block text-xs text-[#C69C4D] opacity-80 tracking-wide">
                    {pkg.name}
                  </span>
                  <span className="block border border-[#C69C4D]/30 bg-[#C69C4D]/5 text-xs sm:text-sm px-4 py-2 rounded-md">
                    {pkg.price}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-auto pt-6 sm:pt-8 flex items-center justify-between flex-wrap gap-4">
          <nav className="flex items-center gap-4 sm:gap-6">
            <button className="bg-[#C69C4D] text-white text-xs sm:text-sm px-6 sm:px-8 py-2.5 sm:py-3 rounded-tl-lg rounded-br-lg hover:bg-[#C69C4D]/80 transition-colors duration-300">
              Enquire
            </button>
            <button
              onClick={() => setShowTerms(!showTerms)}
              className="text-xs sm:text-sm uppercase tracking-widest text-[#C69C4D] opacity-70 hover:opacity-100 transition-opacity relative"
            >
              {showTerms ? "View Details" : "View Terms"}
              <span className="absolute left-0 bottom-0 h-px w-full bg-[#C69C4D] opacity-50" />
            </button>
          </nav>

          <nav className="flex gap-2 sm:gap-3">
            <button
              className="border border-[#C69C4D] text-[#C69C4D] rounded-md px-4 sm:px-6 py-2.5 sm:py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#C69C4D]/10 transition-colors"
              disabled={step === 0}
              onClick={() => goTo(Math.max(step - 1, 0))}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              className="border border-[#C69C4D] text-[#C69C4D] rounded-md px-4 sm:px-6 py-2.5 sm:py-3 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#C69C4D]/10 transition-colors"
              disabled={step === total - 1}
              onClick={() => goTo(Math.min(step + 1, total - 1))}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default GaleryDetail;
