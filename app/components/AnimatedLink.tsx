import Link from "next/link";
import { AnimatedLinkProps } from "../types/global";
import { AnimatedLinkVariant } from "../types/global";

const BASE = "absolute -bottom-1 left-0 h-px w-full bg-current transition-transform duration-500";

const UNDERLINES: Record<AnimatedLinkVariant, { className: string }[]> = {
  fill: [
    { className: `${BASE} scale-x-0 origin-left group-hover:scale-x-100 group-hover:origin-right` },
  ],
  wipe: [
    { className: `${BASE} scale-x-100 origin-left group-hover:scale-x-0 group-hover:origin-right` },
  ]
};

export function AnimatedLink({
  href,
  children,
  variant = "fill",
  className = "",
  ...props
}: AnimatedLinkProps) {
  return (
    <Link href={href} target="blank" className={`group relative inline-block ${className}`} {...props}>
      {children}
      {UNDERLINES[variant].map((underline, i) => (
        <span key={i} className={underline.className} />
      ))}
    </Link>
  );
}