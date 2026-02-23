"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { dataPackagesSpesial } from "../lib/DataPackages";
import ImageSlide from "./ImageSlide";

interface PackageDetailProps {
  initialStep?: number; 
}

const PackageDetail = ({ initialStep = 0 }: PackageDetailProps) => {
  const [step, setStep] = useState(initialStep); 
  const [isHovered, setIsHovered] = useState(false);

  const item = dataPackagesSpesial[step];

  return (
    <div className="max-h-screen hide-scrollbar overflow-scroll xl:overflow-hidden xl:flex xl:gap-x-16">
      <div className="aspect-[10/10.7] relative sm:aspect-19/10 lg:aspect-16/10 xl:aspect-[unset] xl:w-[45%] xl:h-screen">
        <ImageSlide images={item.img} className="h-full" />
      </div>
      <div className="app-container py-7 px-4 xl:max-h-screen xl:pl-0 xl:pb-7 xl:pr-12 xl:flex xl:flex-col flex-1">
        <span className="text-brand opacity-70 text-[#C69C4D]">
          {step + 1} / {dataPackagesSpesial.length}
        </span>
        <header className="pt-7 space-y-4 sm:pt-11 sm:space-y-5 max-w-3xl">
          <div>
            <h2 className="display-3 max-w-md text-[#C69C4D] text-4xl">
              {item.title}
            </h2>
          </div>
          <div className="max-w-xl space-y-2 sm:space-y-3">
            <p>{item.description}</p>
          </div>
        </header>
        <div className="mt-7 sm:mt-11 xl:flex-1 xl:flex xl:flex-col">
          <div className="flex-1 xl:relative">
            <div className="xl:absolute xl:h-full xl:overflow-auto w-full">
              <div className="relative w-full xl:text-smaller space-y-5 bg-light">
                {!isHovered && (
                  <ul className="grid grid-cols-2 gap-4">
                    {item.inclusions.map((feature, idx) => (
                      <li key={idx} className="border-b pb-2 border-[#C69C4D]">
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
                {isHovered && (
                  <ul className="grid gap-4">
                    <li className="border-b pb-2 border-[#C69C4D]">
                      {item.prePaymentNote}
                    </li>
                    <li className="border-b pb-2 border-[#C69C4D]">
                      <span className="block">Booking Period : {item.bookingPeriod}</span>
                      <span className="block">Stay Period : {item.stayPeriod}</span>
                    </li>
                    <li className="border-b pb-2 border-[#C69C4D]">
                      Please contact our reservation team at{" "}
                      <span className="text-[#C69C4D]">{item.email}</span> for
                      more detail&apos;s information
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
        <footer className="mt-11 sm:mt-10 space-y-11 sm:space-y-10">
          <header>
            <ul className="grid grid-cols-1 gap-8 sm:gap-11 sm:grid-cols-2">
              <li className="space-y-2">
                <h6 className="text-brand font-medium text-smaller text-[#C69C4D]">
                  Price
                </h6>
                <span className="bg-slate-200 text-xs px-3 py-2 rounded-md">
                  {item.price}
                </span>
              </li>
            </ul>
          </header>
          <div className="space-y-8 sm:flex sm:space-y-0 sm:justify-between sm:items-end">
            <nav className="flex justify-between flex-wrap gap-4 items-end sm:justify-start lg:gap-10">
              <button className="rounded-asymetrical border bg-brand text-light px-10 py-3.5 hover:bg-transparent hover:text-brand hover:border-brand transition-colors duration-300">
                BOOK NOW
              </button>
              <div>
                <button
                  onClick={() => setIsHovered(!isHovered)}
                  className="btn-primary ui-underline-anim reverse text-smaller opacity-70"
                >
                  View Terms
                </button>
              </div>
            </nav>
            <nav className="flex gap-5 sm:gap-3.5 lg:gap-6 text-brand">
              <button
                className="aspect-square border-current border rounded-md text-current p-0 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed px-6 cursor-pointer"
                disabled={step === 0}
                onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
              >
                <ArrowLeft />
              </button>
              <button
                className="aspect-square border-current border rounded-md text-current p-0 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed px-6 cursor-pointer"
                disabled={step === dataPackagesSpesial.length - 1}
                onClick={() =>
                  setStep((prev) => Math.min(prev + 1, dataPackagesSpesial.length - 1))
                }
              >
                <ArrowRight />
              </button>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PackageDetail;