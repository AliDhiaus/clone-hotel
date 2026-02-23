"use client";
import { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed h-screen inset-0 z-50 flex justify-center items-start bg-black/50 overflow-auto"
      onClick={onClose} 
    >
      <div
        className="bg-white w-full shadow-lg relative z-50"
        onClick={(e) => e.stopPropagation()} 
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl font-bold text-[#C69C4D]"
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;