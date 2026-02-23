"use client";
import { useRef, useState, useEffect } from "react";
import { dataPackagesSpesial } from "../lib/DataPackages";
import Card from "./Card";
import ImageSlide from "./ImageSlide";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PackageDetail from "./PackageDetail";
import Modal from "./Modal";

const PackagesSpesial = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll);
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector("div")?.offsetWidth ?? 384;
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX;
    scrollLeft.current = el.scrollLeft;
    el.classList.add("cursor-grabbing");
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const dx = e.pageX - startX.current;
    el.scrollLeft = scrollLeft.current - dx;
  };

  const stopDrag = () => {
    isDragging.current = false;
    scrollRef.current?.classList.remove("cursor-grabbing");
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const preventDefault = (e: WheelEvent) => e.preventDefault();
    el.addEventListener("wheel", preventDefault, { passive: false });
    return () => el.removeEventListener("wheel", preventDefault);
  }, []);

  return (
    <div>
      <div>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl text-center">
          Book one of our special packages
        </h2>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl text-center">
          packages for a getaway you&apos;ll
        </h2>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl text-center">
          never forget.
        </h2>
      </div>

      <div className="flex justify-center items-center md:gap-12 w-full mt-10">
        <div className="hidden sm:flex flex-col gap-4 md:pl-32 md:pr-12 pl-10 pr-6">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="p-6 border border-[#C69C4D] text-[#C69C4D] rounded-sm transition-colors hover:bg-[#C69C4D]/10 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          >
            <ArrowLeft className="stroke-1" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="p-6 border border-[#C69C4D] text-[#C69C4D] rounded-sm transition-colors hover:bg-[#C69C4D]/10 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent"
          >
            <ArrowRight className="stroke-1" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 snap-x snap-mandatory cursor-grab"
          style={{ overflowX: "hidden" }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
        >
          {dataPackagesSpesial.map((item, index) => (
            <div key={item.id} className="relative">
              <div className="bg-[#C39132] h-[183.715px] w-[218.993px] -top-2 -left-2 absolute rounded-xl opacity-40" />
              <Card duration={item.duration} title={item.title}>
                <ImageSlide
                  images={item.img}
                  className="h-[311.128px] rounded-lg"
                />
              </Card>
              <div>
                <button
                  onClick={() => {
                    setSelectedIndex(index);
                    setIsOpen(true);
                  }}
                  className="relative inline-block group uppercase font-medium text-[#C69C4D]"
                >
                  Discover
                  <span className="absolute left-0 bottom-0 h-px w-full bg-[#C69C4D] transform scale-x-100 origin-left transition-transform duration-300 group-hover:scale-x-0 group-hover:origin-right" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <PackageDetail initialStep={selectedIndex} />
      </Modal>
    </div>
  );
};

export default PackagesSpesial;
