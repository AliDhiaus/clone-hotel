"use client";
import { Minus, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatedLink } from "./AnimatedLink";
import {
  awardLogos,
  connectLinks,
  footerLinks,
  promoPackages,
} from "../lib/FooterLinks";
import Marquee from "./Iklan";

const Footer = () => {
  const [adults, setAdults] = useState(2);

  const incrementAdults = () => setAdults((prev) => Math.min(prev + 1, 2));
  const decrementAdults = () => setAdults((prev) => Math.max(1, prev - 1));

  const handleSearch = () => {
    const url =
      adults === 1
        ? "https://www.book-secure.com/index.php?s=results&property=idbal31691&arrival=2026-02-22&departure=2026-02-23&adults1=1&children1=0&locale=en_GB&currency=IDR&stid=q5i1ps4yw&redir=BIZ-so5523q0o4&Clusternames=ASIAIDHTLUlamanEcoLu&rt=1727753574&connectName=ASIAIDHTLUlamanEcoLu&cname=ASIAIDHTLUlamanEcoLu&Hotelnames=Asia-Id-Ulaman-Eco-Luxury-Retreat%26hname%3DAsia-Id-Ulaman-Eco-Luxury-Retreat&cluster=ASIAIDHTLUlamanEcoLu&arrivalDateValue=1970-01-1&fromyear=1970&frommonth=1&fromday=1&nbNightsValue=0&daterange=1970-01-1-1970-01-1"
        : `https://www.book-secure.com/index.php?s=results&property=idbal31691&arrival=2026-02-22&departure=2026-02-23&adults1=2&children1=0&locale=en_GB&currency=IDR&stid=0d2tr835h&redir=BIZ-so5523q0o4&Clusternames=ASIAIDHTLUlamanEcoLu&rt=1727753574&connectName=ASIAIDHTLUlamanEcoLu&cname=ASIAIDHTLUlamanEcoLu&Hotelnames=Asia-Id-Ulaman-Eco-Luxury-Retreat%26hname%3DAsia-Id-Ulaman-Eco-Luxury-Retreat&cluster=ASIAIDHTLUlamanEcoLu&arrivalDateValue=1970-01-1&fromyear=1970&frommonth=1&fromday=1&nbNightsValue=0&daterange=1970-01-1-1970-01-1`;
    window.open(url, "_blank");
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <Link
          href="https://www.instagram.com/ulamanbali/"
          className="text-[#C69C4D]"
        >
          @ulamanbali
        </Link>
      </div>
      <div className="bg-[#343E35]/75 text-slate-100/85 xl:py-16 space-y-16">
        <div className="app-container">
          <section className="pt-20 flex flex-col items-center">
            <ul className="flex flex-col gap-y-3 items-center">
              <li>
                <Link
                  href="https://www.google.com/travel/search?q=ulaman%20bali"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <span className="flex items-center">
                    4.7
                    <Star className="w-3.5 h-3.5 fill-current stroke-none" />
                  </span>
                  <span>/</span>
                  <span className="opacity-50">742 Google Reviews</span>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.tripadvisor.com/Hotel_Review-g608496-d21058098-Reviews-Ulaman_Eco_Luxury_Retreat-Tabanan_Bali.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <span className="flex items-center">
                    4.8
                    <svg
                      className="w-3.5 fill-current stroke-none"
                      viewBox="0 0 24 24"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </span>
                  <span>/</span>
                  <span className="opacity-50">295 TripAdvisor Reviews</span>
                </Link>
              </li>
            </ul>
          </section>
        </div>
        <div className="app-container p-10 w-full max-w-3xl mx-auto flex flex-col space-y-8 sm:flex-row sm:justify-center md:space-y-0 md:px-0">
          <div className="cursor-pointer flex items-center  justify-between sm:w-1/3 pr-12 sm:border-r border-light pb-6 sm:pb-0">
            <div className="relative h-min">
              <p>Check In</p>
            </div>
            <div className="h-px bg-slate-100 w-20 ml-4 mr-5 sm:w-8"></div>
            <div className="relative h-min">
              <p>Check Out</p>
            </div>
          </div>

          <div className="flex items-center justify-between sm:w-1/2 lg:w-2/3">
            <div className="flex items-center gap-5 flex-1 justify-start sm:justify-center">
              <label htmlFor="adult">Adult</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={decrementAdults}
                  disabled={adults <= 1}
                  className="border border-light rounded-full aspect-square w-7 flex items-center justify-center transition-colors duration-300 hover:bg-brand hover:border-brand disabled:opacity-50 disabled:pointer-events-none"
                >
                  <Minus className="w-5 h-8" />
                </button>
                <div className="text-center w-5">
                  <span className="inline-block">{adults}</span>
                </div>
                <button
                  onClick={incrementAdults}
                  className="border border-light rounded-full aspect-square w-7 flex items-center justify-center transition-colors duration-300 hover:bg-brand hover:border-brand"
                >
                  <Plus className="w-5 h-8" />
                </button>
              </div>
            </div>
            <button
              onClick={handleSearch}
              className="h-12 px-12 flex items-center justify-center rounded-asymetrical border border-light hover:bg-brand hover:border-brand transition-colors duration-300 rounded-tl-lg rounded-br-xl"
            >
              Search
            </button>
          </div>
        </div>
        <section className="flex flex-col items-center justify-between sm:gap-x-5 sm:flex-row-reverse max-w-6xl mx-auto px-6">
          <div className="w-full h-80 sm:w-auto lg:h-96 xl:w-164 xl:h-auto aspect-11/10 overflow-hidden">
            <Image
              src="/images/map2.jpg"
              alt="ulaman bali map"
              width={600}
              height={600}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 pt-7 sm:w-64 lg:w-1/3">
            <h4 className="text-4xl">
              Tucked Within Majestic Balinese Nature.
            </h4>
            <p className="text-sm">
              Strategically located near popular areas like Canggu and Ubud,
              experience tranquil nature and luxury. With endless activities,
              you&apos;ll never want to leave Ulaman.
            </p>
          </div>
        </section>
        <div className="flex flex-col p-10 xl:flex-row xl:justify-between xl:items-start max-w-6xl mx-auto">
          <div className="py-2.5">
            <div className="max-w-2xl">
              <h6 className="display-6 mb-7 text-2xl">
                Get Notified On Our Offers
              </h6>
              <form className="space-y-7" name="newsletter-signup">
                <input
                  type="hidden"
                  name="form-name"
                  value="newsletter-signup"
                />
                <p className="hidden">
                  <label>
                    Don’t fill this out if you’re human:
                    <input name="bot-field" />
                  </label>
                </p>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name*"
                    required
                    className="input-field w-full placeholder:text-slate-100/80 focus:outline-none focus:ring-0 border-b"
                    autoComplete="name"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email*"
                    required
                    className="input-field w-full placeholder:text-slate-100/80 focus:outline-none focus:ring-0 border-b"
                    autoComplete="email"
                  />
                </div>
                <button
                  type="submit"
                  className="ui-underline-anim reverse text-light disabled:opacity-50"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
          <nav className="pt-20 xl:pt-0">
            <h6 className="display-6 text-2xl">Explore</h6>
            <ul className="grid grid-cols-2 pt-7 gap-x-12 gap-y-5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <AnimatedLink href={link.href}>{link.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="pt-16 xl:pt-0">
            <h6 className="display-6 text-2xl">Connect</h6>
            <ul className="grid grid-cols-2 pt-7 gap-x-12 gap-y-5">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <AnimatedLink href={link.href}>{link.label}</AnimatedLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Marquee duration={30}>
          {awardLogos.map((logo, index) => (
            <Image
              key={index}
              src={logo.src}
              alt={logo.alt}
              width={200}
              height={80}
              className="h-14 w-auto object-contain"
            />
          ))}
        </Marquee>
        <div className="p-10 max-w-6xl mx-auto">
          <nav>
            <ul className="flex flex-wrap justify-between gap-y-4 text-sm">
              <li>
                <AnimatedLink href="/https://ulamanbali.com/legal/terms">
                  Terms
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="/https://ulamanbali.com/legal/privacy-policy">
                  Privacy
                </AnimatedLink>
              </li>
              <li>
                <AnimatedLink href="/https://ulamanbali.com/contact/ulaman-bookings">
                  Ulaman Bookings
                </AnimatedLink>
              </li>
              <li>
                <span>Kids under 6 are not advised.</span>
              </li>
              <li>
                <span>
                  © {new Date().getFullYear()} Two Moons Studio for
                  ulamanbali.com. All Rights Reserved
                </span>
              </li>
              <li>
                <a
                  href="https://www.twomoonsstudio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-underline-anim"
                >
                  Made With ❤︎ By <span>Two Moons Studio</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <Marquee duration={25}>
        {promoPackages.map((item, index) => (
          <button
            key={index}
            className="flex items-center gap-6 text-[#606D61] p-6 whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-current" />
            <div className="space-x-1">
              <span>{item.title}</span>
              <span>|</span>
              <span>{item.duration}</span>
            </div>
          </button>
        ))}
      </Marquee>
    </div>
  );
};

export default Footer;
