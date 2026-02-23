export const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const times = ["7 AM", "12 PM", "1 PM"];

export const schedule = [
  {
    time: "7 AM",
    events: days.map(() => ({
      title: "Yoga (All Levels)",
      color: "bg-[#D7DEBF]",
      height: "h-16",
    })),
  },
  {
    time: "12 PM",
    events: days.map(() => ({
      title: "Ulaman Sound Journey",
      color: "bg-[#CED5CE]",
      height: "h-20",
    })),
  },
  {
    time: "1 PM",
    events: days.map(() => null),
  },
];