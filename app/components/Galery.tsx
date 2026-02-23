"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { dataGalery } from "../lib/DataGalery";
import { AnimatedLink } from "./AnimatedLink";
import GaleryDetail from "./GaleryDetail";
import Modal from "./Modal";

const FRAME_ASPECTS = [
  "aspect-[10/14] sm:aspect-[10/19] lg:aspect-[10/14] xl:aspect-[10/12.5]",
  "aspect-[10/13] sm:aspect-[10/16] lg:aspect-[10/12] xl:aspect-[10/9.5]",
  "aspect-[10.8/10] sm:aspect-[10/15] lg:aspect-[10.7/10] xl:aspect-[10/9]",
  "aspect-[10.3/10] sm:aspect-[10/20] lg:aspect-[10/16.7] xl:aspect-[10/13]",
  "aspect-[10/15.5] sm:aspect-[10/19.5] lg:aspect-[10/14] xl:aspect-[10/12.5]",
  "aspect-[10/11] sm:aspect-[10/15.5] lg:aspect-[10/12] xl:aspect-[10/9.5]",
];

const VISIBLE_COUNT = 6;

const getRandomIndexes = (): number[] => {
  const shuffled = [...Array(dataGalery.length).keys()].sort(
    () => Math.random() - 0.5,
  );
  return shuffled.slice(0, VISIBLE_COUNT);
};

const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

const Galery = () => {
  const isClient = useIsClient();
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([]);
  const initialized = useRef(false);

  // Modal state
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const init = setTimeout(() => {
      setVisibleIndexes(getRandomIndexes());
    }, 0);

    const interval = setInterval(() => {
      // Pause slideshow saat modal terbuka
      if (isOpen) return;

      setVisibleIndexes((prev) => {
        const newIndexes = [...prev];
        const randomFrame = Math.floor(Math.random() * VISIBLE_COUNT);
        const used = new Set(newIndexes);
        const available = dataGalery
          .map((_, i) => i)
          .filter((i) => !used.has(i));
        if (available.length === 0) return prev;
        newIndexes[randomFrame] =
          available[Math.floor(Math.random() * available.length)];
        return newIndexes;
      });
    }, 4000);

    return () => {
      clearTimeout(init);
      clearInterval(interval);
    };
  }, [isOpen]);

  if (!isClient || visibleIndexes.length === 0) return null;

  return (
    <div>
      <figure className="columns-2 md:columns-3 gap-2 space-y-2">
        {visibleIndexes.map((dataIndex, frameIndex) => {
          const item = dataGalery[dataIndex];
            const thumbnail = Array.isArray(item.image) ? item.image[0] : item.image;
          if (!item) return null;
          return (
            <div
              key={frameIndex}
              className={`break-inside-avoid mb-2 ${FRAME_ASPECTS[frameIndex]} relative`}
            >
              <div
                className="relative w-full h-full rounded-md overflow-hidden cursor-pointer group"
                onClick={() => {
                  setSelectedIndex(dataIndex);
                  setIsOpen(true);
                }}
              >
                <Image
                  src={thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-all duration-700 group-hover:scale-105"
                  priority={frameIndex < 3}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="px-3 py-1 text-xs bg-white/40 backdrop-blur-md rounded-md">
                    {item.title}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </figure>

      <div className="flex justify-center mt-4">
        <AnimatedLink
          href="https://ulamanbali.com/activities"
          className="uppercase text-[#C69C4D] text-sm"
          variant="wipe"
        >
          Discover All Experiences
        </AnimatedLink>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <GaleryDetail initialStep={selectedIndex} />
      </Modal>
    </div>
  );
};

export default Galery;
