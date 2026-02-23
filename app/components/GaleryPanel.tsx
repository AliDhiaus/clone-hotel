"use client"
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react'
import { imagePanels } from '../lib/DataGalery';
import { AnimatedLink } from './AnimatedLink';

const GaleryPanel = () => {
    const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-400, 400]);
  return (
    <div>
        <div className='text-center'>
            <h4 className="text-3xl text-[#C69C4D]">A world-class gastronomic journey where</h4>
            <h4 className="text-3xl text-[#C69C4D]">nature’s finest ingredients meet culinary</h4>
            <h4 className="text-3xl text-[#C69C4D]">craftsmanship.</h4>
            <AnimatedLink href='https://earthbyulaman.com/' className='mb-16 mt-6 text-sm text-[#C69C4D] uppercase' variant='wipe'>Visit the Website</AnimatedLink>
        </div>
        <div ref={ref}>
        <ul className="flex px-1.5 gap-1.5 sm:px-6 lg:px-9 lg:gap-3.5 xl:gap-5 xl:px-5">
            {imagePanels.map((item, index) => (
            <li
                key={item.id}
                className={`
                aspect-10/16 w-1/2 overflow-hidden rounded-md group
                sm:w-1/3 sm:aspect-10/14
                ${index === 2 ? "hidden sm:block" : ""}
                `}
            >
                <figure className="w-full h-full relative overflow-hidden">
                <motion.img
                    src={item.image}
                    alt={item.alt}
                    style={{ y }}
                    className="object-cover w-full h-full scale-125"
                />
                <figcaption className="absolute bottom-5 inset-x-0 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="px-4 py-2 rounded-md bg-white/90 backdrop-blur text-sm capitalize">
                    {item.label}
                    </span>
                </figcaption>

                </figure>
            </li>
            ))}
        </ul>
        </div>
    </div>
  )
}

export default GaleryPanel