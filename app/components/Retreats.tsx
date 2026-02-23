"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Retreats() {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 50%", "end 50%"],
  });

  const rawLeftX = useTransform(scrollYProgress, [0, 0.35], [0, -500]);
  const rawRightX = useTransform(scrollYProgress, [0, 0.35], [0, 500]);

  const rawLeftRotate = useTransform(scrollYProgress, [0, 0.35], [0, -12]);
  const rawRightRotate = useTransform(scrollYProgress, [0, 0.35], [0, 12]);

  const rawTextOpacity = useTransform(scrollYProgress, [0.15, 0.4], [0, 1]);
  const rawTextY = useTransform(scrollYProgress, [0.15, 0.4], [40, 0]);

  const leftX = useSpring(rawLeftX, { stiffness: 60, damping: 20 });
  const rightX = useSpring(rawRightX, { stiffness: 60, damping: 20 });

  const leftRotate = useSpring(rawLeftRotate, { stiffness: 60, damping: 20 });
  const rightRotate = useSpring(rawRightRotate, { stiffness: 60, damping: 20 });

  const textOpacity = useSpring(rawTextOpacity, { stiffness: 60, damping: 20 });
  const textY = useSpring(rawTextY, { stiffness: 60, damping: 20 });

  return (
    <section ref={ref} className="relative h-[150vh] w-full -mt-10">      
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ x: leftX, rotate: leftRotate }}
          className="absolute left-1/2 -translate-x-[75%] w-[320px] h-112.5 z-40"
        >
          <div className="relative w-full h-full">
            <Image
              src="/images/ulaman28.jpg"
              alt="Left"
              fill
              className="object-cover rounded-md shadow-[0_20px_60px_rgba(0,0,0,0.2)]"
            />
          </div>
        </motion.div>
        <motion.div
          style={{ x: rightX, rotate: rightRotate }}
          className="absolute right-1/2 translate-x-[75%] top-60 w-[320px] h-112.5 z-30"
        >
          <div className="relative w-full h-full">
            <Image
              src="/images/ulaman27.jpg"
              alt="Right"
              fill
              className="object-cover rounded-md shadow-[0_20px_60px_rgba(0,0,0,0.2)]"
            />
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 max-w-md px-8 text-center"
        >
          <h2 className="text-3xl md:text-4xl text-[#C69C4D] font-light mb-6 leading-snug">
            Discover your path to wellness and growth.
          </h2>

          <p className="text-neutral-700 text-sm md:text-base leading-relaxed">
            At Ulaman we redefine luxury as an experience that not only pampers
            the senses but also nurtures the soul. Nestled in pristine nature,
            our eco-luxury retreat offers a sanctuary for healing and transformation.
          </p>

          <Link
            href="https://ulamanbali.com/retreats"
            className="inline-block mt-6 text-[#C69C4D] border-b border-[#C69C4D]"
          >
            Learn More
          </Link>
        </motion.div>

      </div>
    </section>
  );
}