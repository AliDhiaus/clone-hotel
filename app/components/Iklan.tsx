"use client";
import { motion } from "framer-motion";
import {
  useRef,
  useLayoutEffect,
  useState,
  ReactNode,
} from "react";

interface MarqueeProps {
  children: ReactNode;
  duration?: number;
}

export default function Marquee({
  children,
  duration = 30,
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const calculateWidth = () => {
      if (contentRef.current) {
        setWidth(contentRef.current.scrollWidth);
      }
    };

    calculateWidth();

    const resizeObserver = new ResizeObserver(calculateWidth);
    if (contentRef.current) {
      resizeObserver.observe(contentRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden w-full"
    >
      <motion.div
        className="flex w-max gap-18"
        animate={{ x: [0, -width] }}
        transition={{
          repeat: Infinity,
          duration,
          ease: "linear",
        }}
      >
        <div ref={contentRef} className="flex gap-x-18">
          {children}
        </div>

        <div className="flex gap-x-18">
          {children}
        </div>
      </motion.div>
    </div>
  );
}