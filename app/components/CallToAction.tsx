"use client";
import { useState } from "react";
import BookingModal from "./BookingModal";

const CallToAction = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <section className="app-container">
      <div className="max-w-[24.35rem] lg:max-w-120 mx-auto text-center">
        <h4 className="text-3xl text-[#C69C4D]">Reconnect With Yourself In</h4>
        <h4 className="text-3xl text-[#C69C4D]">Luxurious Comfort.</h4>
        <div>
          <button onClick={() => setIsOpen(true)} className="relative group uppercase mt-6 text-sm text-[#C69C4D]">
            book your stay
            <span className="absolute left-0 -bottom-1 h-px w-full bg-[#C69C4D] scale-x-100 origin-left transition-transform duration-300 group-hover:scale-x-0 group-hover:origin-right" />
          </button>
        </div>
        <div>
          <BookingModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </div>
      </div>
    </section>
  )
}

export default CallToAction;