"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

const FB_CONFIG = {
  params: [
    {
      calendar: {
        firstDayOfWeek: 1,
        nbMonths2display: "1",
        title: "",
        showBestPrice: true,
        showLastRoom: true,
        showLastRoomThreshold: 5,
        showMinStayDepartureDates: false,
        showChildrenAges: false,
        openBookingFunnel: true,
        themeDark: false,
        layoutNum: 1,
        roomRateFiltering: 0,
        rateFilter: [],
        roomFilter: [],
        useLoyalty: false,
        loyalty: "",
        loyaltyParams: {},
      },
      currency: "IDR",
      locale: "en_GB",
      pricesDisplayMode: "short",
      offerComputeRule: "lowerMinstay",
      maxAdults: 2,
      maxChildren: 0,
      mainColor: "#b0a06c",
      themeDark: false,
      openFrontInNewTab: true,
      property: "idbal31691",
      title: "Ulaman Eco Luxury Retreat",
      childrenMaxAge: 12,
      groupsNames: "",
      quicksearch: { showChildrenAges: false },
      fbWidget: "Calendar",
    },
  ],
  commonParams: {
    redirectUrl: "https://redirect.fastbooking.com/DIRECTORY/dispoprice.phtml",
    showPropertiesList: false,
    demoMode: false,
    allowGroupSelection: false,
    groupName: "",
  },
  _authCode:
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzY29wZXMiOiIuKiIsInByb3BlcnRpZXMiOiJpZGJhbDMxNjkxIiwiZ3JvdXBzIjoiXiQiLCJmb3IiOiJCYWNrb2ZmaWNlIiwiaWF0IjoxNzMwNzA1OTE1LCJqaWQiOiI2NzI4NWRkYjMxMmJhIn0.wH9zHzvJqrBr36y0WwJxre-Vbwax06qNEYlWgWKumYs",
  propertyIndex: 0,
  version: "1.63.0",
  baseHost: "websdk.fastbooking-services.com",
};

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal = ({ isOpen, onClose }: BookingModalProps) => {
  const widgetLoaded = useRef(false);

  useEffect(() => {
    if (!isOpen || widgetLoaded.current) return;
    widgetLoaded.current = true;

    const cssId = "fb-widget-css";
    if (!document.getElementById(cssId)) {
      const link = document.createElement("link");
      link.id = cssId;
      link.rel = "stylesheet";
      link.href = "//websdk.fastbooking-services.com/widgets/app.css";
      document.head.appendChild(link);
    }

    const scriptId = "fb-widget-js";
    type FBWindow = Window & { FB_Widget?: { init?: () => void } };

    const initWidget = () => {
      const fb = (window as FBWindow).FB_Widget;
      if (typeof fb?.init === "function") fb.init();
    };

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://websdk.fastbooking-services.com/widgets/app.js";
      script.async = true;
      script.onload = initWidget;
      document.body.appendChild(script);
    } else {
      initWidget();
    }
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="h-screen">
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 bg-[#efefeb] overflow-y-auto"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between px-6 sm:px-10 pt-5 pb-2">
              <div className="space-y-1 min-w-40">
                <p className="text-xs text-[#b0a06c] tracking-widest uppercase">
                  4.7 ★ / 742 Google Reviews
                </p>
                <p className="text-xs text-[#b0a06c] tracking-widest uppercase">
                  4.8 ★ / 295 Tripadvisor Reviews
                </p>
              </div>
              <div className="flex justify-center flex-1">
                <Link href="/">
                  <Image
                    src="/icons/logoUlaman.svg"
                    alt="Ulaman Eco Luxury Resort"
                    width={90}
                    height={90}
                    priority
                  />
                </Link>
              </div>

              <div className="min-w-40 flex justify-end">
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors text-[#b0a06c]"
                  aria-label="Tutup"
                >
                  <X className="w-10 h-10" />
                </button>
              </div>
            </div>
            <div className="px-4 sm:px-8 pb-10 max-w-3xl mx-auto">
              <div
                id="fb-widget-1"
                className="fb-widget w-full"
                data-fbconfig="0"
              >
                <div id="widgets--wrapper" className="widgets--wrapper" />
              </div>
              <script
                type="application/json"
                data-fbconfig="0"
                className="fb-widget-config"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(FB_CONFIG) }}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;