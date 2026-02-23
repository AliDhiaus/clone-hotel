import Image from "next/image";
import { mapMarkers } from "../lib/DataMap";

const Map = () => {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-4 pb-6">
        <div>
          <h3 className="font-light leading-tight text-2xl md:text-4xl text-[#C69C4D]">
            Discover Ulaman <br />
            From Above
          </h3>
        </div>
        <div
          className="w-fit bg-[#C69C4D] text-white rounded-full 
                      hidden xl:flex items-center gap-2 
                      px-4 py-2"
        >
          <span className="bg-slate-100 rounded-full w-2 aspect-square" />
          <span className="text-sm text-[#EDE6D8]">Tap on an icon</span>
        </div>
        <div className="xl:hidden text-sm font-medium text-gray-600">
          <span>* Use your finger to navigate</span>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="relative w-full max-w-432 overflow-x-auto" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          <div className="relative min-w-7xl aspect-[14.8/10]">
            <Image
              src="/images/map.jpg"
              alt="Resort Map"
              fill
              className="object-cover"
            />

            {mapMarkers.map((item) => (
              <div
                key={item.id}
                style={{ top: item.top, left: item.left }}
                className="absolute"
              >
                <div
                  className="cursor-pointer group bg-slate-100 text-[#C69C4D] 
                                rounded-full flex items-center h-9 px-2 
                                transition-all duration-300 hover:gap-3"
                >
                  <div className="w-5 shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={20}
                      height={20}
                    />
                  </div>

                  <div
                    className="font-medium overflow-hidden 
                                    transition-all duration-300
                                    max-w-0 group-hover:max-w-50 
                                    whitespace-nowrap"
                  >
                    <span className="invisible group-hover:visible text-sm ml-2">
                      {item.name}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;
