"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const Highlights = () => {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 25%"],
  });

  const line1 = useTransform(scrollYProgress, [0, 0.25], ["100% 0%", "0% 0%"]);
  const line2 = useTransform(scrollYProgress, [0.25, 0.5], ["100% 0%", "0% 0%"]);
  const line3 = useTransform(scrollYProgress, [0.5, 0.75], ["100% 0%", "0% 0%"]);
  const line4 = useTransform(scrollYProgress, [0.75, 1], ["100% 0%", "0% 0%"]);

  const textStyle = `
    font-light leading-tight
    bg-[linear-gradient(to_right,#C69C4D_50%,rgba(198,156,77,0.2)_50%)]
    bg-[length:200%_100%]
    bg-clip-text
    text-transparent
  `;

  return (
    <div
      ref={ref}
      className=" flex flex-col text-2xl sm:text-4xl items-center justify-center text-center space-y-2"
    >
      <motion.h2 style={{ backgroundPosition: line1 }} className={textStyle}>
        Nestled among the rice fields and
      </motion.h2>
      <motion.h2 style={{ backgroundPosition: line2 }} className={textStyle}>
        coconut trees of Tabanan, Ulaman.
      </motion.h2>
      <motion.h2 style={{ backgroundPosition: line3 }} className={textStyle}>
        is only 20 minutes away from the
      </motion.h2>
      <motion.h2 style={{ backgroundPosition: line4 }} className={textStyle}>
        vibrant town of Canggu.
      </motion.h2>
    </div>
  );
};

export default Highlights;