"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const TechVideo = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const xLine1 = useTransform(scrollYProgress, [0, 1], [-200, 200]);
  const xLine2 = useTransform(scrollYProgress, [0, 1], [200, -200]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleClick = () => {
    if (isPlaying) {
      videoRef.current?.pause();
      if (videoRef.current) videoRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      setTimeout(() => {
        videoRef.current?.play().catch(() => {});
      }, 700);
    }
  };

  return (
    <section
      ref={sectionRef}
      data-slice-type="text_behind_image"
      data-slice-variation="video"
      className="relative flex items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {!isPlaying && (
          <motion.ul
            className="w-full absolute h-auto pointer-events-none select-none z-0"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <motion.li
              style={{ x: xLine1 }}
              className="min-w-full whitespace-nowrap font-brand leading-none text-brand opacity-10 flex
                text-[90px] sm:text-[120px] lg:text-[150px] xl:text-[206px]"
            >
              Balance - Relaxation
            </motion.li>
            <motion.li
              style={{ x: xLine2 }}
              className="min-w-full whitespace-nowrap font-brand leading-none text-brand opacity-10 flex justify-end
                text-[90px] sm:text-[120px] lg:text-[150px] xl:text-[206px]"
            >
              Renewal - Healing
            </motion.li>
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="relative w-full z-10">
        <div className="flex justify-center">
          <motion.div
            ref={containerRef}
            onClick={handleClick}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            animate={
              isPlaying
                ? { maxWidth: "100%", height: "56.25vw", borderRadius: "0px" }
                : { maxWidth: "40vw", height: "50vw", borderRadius: "500px 500px 0px 0px" }
            }
            initial={{ maxWidth: "65vw", height: "90vw", borderRadius: "500px 500px 0px 0px" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden relative w-full cursor-none
              sm:max-w-[53vw] sm:h-[74vw]
              xl:max-w-[37vw] xl:h-[49vw]"
            style={{ willChange: "max-width, height, border-radius" }}
          >
            <div className="w-full h-full relative">
              <video
                ref={videoRef}
                muted
                playsInline
                loop
                poster="https://images.prismic.io/ulaman/ZpH-Kx5LeNNTxIQm_riverside.jpg?auto=format,compress"
                preload="auto"
                className="object-cover w-full h-full"
              >
                <source src="https://ulaman.cdn.prismic.io/ulaman/ZnDvD5m069VX10t2_spa.mp4" type="video/mp4" />
                <source src="https://ulaman.cdn.prismic.io/ulaman/ZnDvnJm069VX10uC_spa.webm" type="video/webm" />
              </video>
              <Image
                src="/images/ulaman29.jpg"
                alt="riverside"
                fill
                className="object-cover"
              />
            </div>

          </motion.div>
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  className="pointer-events-none absolute z-20"
                  style={{
                    left: cursor.x,
                    top: cursor.y,
                    translateX: "-50%",
                    translateY: "-50%",
                  }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                >
                  <div className="rounded-full bg-[#C69C4D]/50 backdrop-blur-sm text-brand flex items-center gap-2.5 px-4 py-2 whitespace-nowrap shadow-sm">
                    <motion.span
                      className="inline-block w-2.5 h-2.5 rounded-full bg-white shrink-0"
                      animate={isPlaying ? { opacity: [1, 0.2, 1] } : { opacity: 1 }}
                      transition={{ repeat: isPlaying ? Infinity : 0, duration: 1.2 }}
                    />
                    <span className="text-sm text-white font-medium tracking-wide">
                      {isPlaying ? "Stop Video" : "Play Video"}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default TechVideo;