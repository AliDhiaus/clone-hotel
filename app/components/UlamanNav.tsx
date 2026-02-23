"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { connectLinks } from "../lib/FooterLinks";
import { menuItems, navImages } from "../lib/NavLinks";

const UlamanNav = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderMenu = (items: typeof menuItems) =>
    items.map((item, idx) => (
      <li
        key={item.label}
        className={`inline-block group space-x-3 menu-link ${idx === 3 ? "pr-5" : ""}`}
        onMouseEnter={() => item.target !== undefined && setCurrentIndex(item.target)}
        onMouseLeave={() => setCurrentIndex(0)}
      >
        {idx !== 0 && <span className="group-first:hidden">/</span>}
        {item.external ? (
          <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:opacity-50 transition-opacity duration-300">
            {item.label}
          </a>
        ) : (
          <Link href={item.href} className="hover:opacity-50 transition-opacity duration-300">
            {item.label}
          </Link>
        )}
      </li>
    ));

  return (
    <div className="flex h-100 items-center mt-20 gap-10 text-4xl text-[#C69C4D]">
      <nav className="w-fit px-10">
        <ul className="gap-3 flex flex-wrap">{renderMenu(menuItems.slice(0, 7))}</ul>
        <ul className="gap-3 flex flex-wrap text-sm mt-10">
          {connectLinks.map((item, idx) => (
            <li key={item.label} className="inline-block group space-x-3 menu-link">
              {idx !== 0 && <span className="group-first:hidden">/</span>}
              <Link href={item.href} className="hover:opacity-50 transition-opacity duration-300">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <figure className="relative w-full h-full rounded-t-full overflow-hidden">
        {navImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${idx === currentIndex ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={img.src} alt={img.alt} fill className="object-cover" />
          </div>
        ))}
      </figure>

      <nav className="w-fit px-10">
        <ul className="gap-3 flex justify-end flex-wrap">{renderMenu(menuItems.slice(7))}</ul>
        <div className="flex justify-end mt-10 ">
            <div className="w-20">
            <Image src="/icons/logo2.svg" alt="Ulaman Bali" width={80} height={80} className="w-full h-auto" />
            </div>
        </div>
      </nav>
    </div>
  );
};

export default UlamanNav;