"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedLink } from "./AnimatedLink";
import BookingModal from "./BookingModal";
import UlamanNav from "./UlamanNav";
import { X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          menuOpen
            ? "bg-slate-100 text-[#C69C4D] shadow-sm"
            : scrolled
              ? "bg-slate-100 border-b border-[#C69C4D] text-[#C69C4D] shadow-sm"
              : "bg-transparent text-[#F4EFE8] shadow-none"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center flex-1 space-x-10">
            {!menuOpen && (
              <button
                className="relative group py-5 focus:outline-none cursor-pointer"
                onClick={() => setMenuOpen(true)}
              >
                <span className="sr-only">Open Menu</span>
                <div className="relative w-16 h-3">
                  <span className="absolute top-0 left-0 h-[1] bg-current w-1/2 transition-all duration-300 group-hover:w-11/12"></span>
                  <span className="absolute bottom-0 left-0 h-[1] bg-current w-full transition-all duration-300 group-hover:w-11/12"></span>
                </div>
              </button>
            )}

            {menuOpen && (
              <button
                className="text-3xl"
                onClick={() => setMenuOpen(false)}
              >
                <X className="w-10 h-10" />
              </button>
            )}

            <ul className="hidden sm:flex space-x-9 text-md tracking-wide">
              <li>
                <AnimatedLink href="https://ulamanbali.com/rooms">
                  Villas
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="https://riversidespabyulaman.com/">
                  Spa
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="https://earthbyulaman.com/">
                  Dine
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="https://ulamanbali.com/retreats">
                  Retreats
                </AnimatedLink>
              </li>
            </ul>
          </div>

          <div className="flex justify-center flex-1">
            <Link href="/">
              <Image
                src="icons/logoUlaman.svg"
                alt="Logo"
                width={100}
                height={100}
              />
            </Link>
          </div>

          <div className="flex justify-end flex-1">
            <button
              onClick={() => setBookingOpen(true)}
              className="border border-current rounded-tl-lg rounded-br-lg px-6 py-3 text-sm tracking-wide hover:bg-current hover:text-white transition-all duration-300"
            >
              <span className="hidden sm:inline">Stay With Us</span>
              <span className="inline sm:hidden uppercase">Book</span>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed h-screen inset-0 z-40 bg-slate-100 backdrop-blur-sm">
          <div className="absolute inset-0 flex justify-center items-center">
            <UlamanNav />
          </div>
        </div>
      )}

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </>
  );
};

export default Navbar;
