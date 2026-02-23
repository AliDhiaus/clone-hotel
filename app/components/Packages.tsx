"use client";
import ImageSlide from "./ImageSlide";
import { AnimatedLink } from "./AnimatedLink";
import { dataPackages } from "../lib/DataPackages";

const Packages = () => {
  return (
    <section className="flex flex-col sm:flex-row justify-center items-center gap-12 w-full px-10 md:px-24">
      <div className="sm:flex-1 w-full h-100 sm:h-138.75">
        <ImageSlide
          images={dataPackages}
          className="h-full rounded-tl-lg rounded-br-lg"
        />
      </div>
      <div className="flex-1 space-y-9">
        <h2 className="text-[#C69C4D] text-xl md:text-2xl">
          An award-winning eco-luxury resort offering a unique hideaway
          experience. Embrace authenticity, balance, and harmony with nature in
          a healing, luxurious environment.
        </h2>
        <p className="text-base leading-relaxed">
          We believe nature and luxury can coexist. Ulaman Eco Luxury Resort
          offers{" "}
          <em>
            a secluded, lush haven with luxurious amenities and impeccable
            service
          </em>
          . Immerse yourself in traditional Balinese culture and leave feeling
          renewed, all while minimizing your ecological footprint. Recharge your
          mind, body, and soul in this unique holistic retreat.
        </p>
        <AnimatedLink
          href="https://ulamanbali.com/about"
          variant="wipe"
          className="uppercase text-[#C69C4D]"
        >
          Contact Us
        </AnimatedLink>
      </div>
    </section>
  );
};

export default Packages;
