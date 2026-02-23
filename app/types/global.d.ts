
import type { ComponentProps } from "react";
import type Link from "next/link";

export type AnimatedLinkVariant = "fill" | "wipe";

export type AnimatedLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: AnimatedLinkVariant;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href">;

export interface cardProps {
  children: React.ReactNode;
  title: string;
  description?: string;
  link?: string;
  duration?: string;
};

export interface IklanProps {
  data: LogoItem[];
}

export interface PackageSpecial {
  id: number;
  img: string[]; 
  title: string;
  duration: string;
  description: string;
  inclusions: string[];
  price: string;
  prePaymentNote: string;
  bookingPeriod: string;
  stayPeriod: string;
  email: string;
}

export interface ImageSlideProps {
  images: string[]; 
  className?: string;
}

