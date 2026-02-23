"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import BookingModal from "./BookingModal";

const HeroCinematic = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.25],
    ["50vw 50vw 0 0", "0vw 0vw 0 0"]
  );

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);

  return (
    <div>
      <div>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl text-center">
          Experience a blend of nature, comfort and
        </h2>
        <h2 className="text-[#C69C4D] font-light leading-tight text-3xl text-center">
          luxury like never before.
        </h2>
      </div>
      <div onClick={() => setIsOpen(true)} className="flex justify-center items-center gap-12 w-full">
        <button className="relative group uppercase mt-4 font-medium text-[#C69C4D]">
          book your stay
          <span className="absolute left-0 -bottom-1 h-px w-full bg-[#C69C4D] scale-x-100 origin-left transition-transform duration-300 group-hover:scale-x-0 group-hover:origin-right" />
        </button>
      </div>

      <section
        ref={sectionRef}
        className="relative flex justify-center mt-10 h-[150vh] xl:h-[200vh]"
      >
        <div className="sticky top-0 w-full h-screen">
          <motion.div
            style={{ borderRadius }}
            className="relative w-full h-full overflow-hidden"
          >
            <motion.div
              style={{ y }}
              className="absolute inset-0 scale-120"
            >
              <Image
                src="/images/hulaman25.jpg"
                alt="Ulaman Bali"
                fill
                priority
                className="object-cover"
              />
            </motion.div>

            <div className="absolute inset-0 bg-black/20 z-10" />
          </motion.div>
        </div>
      </section>

      <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
};

export default HeroCinematic;