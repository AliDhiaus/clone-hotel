import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const basisGrotesque = localFont({
  src: [
    {
      path: "../public/fonts/BasisGrotesqueArabicPro-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/BasisGrotesqueArabicPro-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/BasisGrotesqueArabicPro-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-basis",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ulaman Bali Clone",
  description: "Luxury eco retreat website clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={basisGrotesque.variable}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
