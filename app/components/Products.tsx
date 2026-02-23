"use client";

import { useRef, useState, useEffect } from "react";
import { dataProducts } from "../lib/DataProducts";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Card from "./Card";
import ImageSlide from "./ImageSlide";

const Product = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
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
    el.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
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
    <section className="space-y-10">
      <div className="text-center">
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl">
          Discover cozy elegance, where tranquility
        </h2>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl">
          meets Bali&rsquo;s serene beauty.
        </h2>
      </div>
      <div className="flex justify-center items-center gap-12 w-full">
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
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          style={{ overflowX: "hidden" }}
        >
          {dataProducts.map((item, index) => (
            <Card
              key={index}
              title={item.title}
              description={item.description}
              link={item.link}
            >
              <ImageSlide
                images={item.img}
                className="h-[496.94px] w-[382.274px] rounded-lg"
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;