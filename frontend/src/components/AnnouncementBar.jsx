const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Nunito+Sans:wght@500&family=Oswald:wght@400;500&family=Poppins:wght@400;500;600&display=swap');`;
const serif = "font-['Instrument_Serif',serif]";
const sans = "font-['Poppins',sans-serif]";
const condensed = "font-['Oswald',sans-serif]";
const caption = "font-['Nunito_Sans',Avenir,sans-serif]";
const defaultItems = [
  { text: "Complimentary shipping across India", align: "left" },
  { text: "Spring / Summer 2026 — Now available", align: "center" },
  { text: "Book a made to measure appointment", href: "/made-to-measure", align: "right" },
];

const alignClass = {
  left: "justify-self-start max-md:hidden",
  center: "justify-self-center",
  right: "justify-self-end max-md:hidden",
};

export default function AnnouncementBar({ items = defaultItems }) {
  return (
    <div
      className={`${sans} flex items-center justify-center bg-[#1c1c1c] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white md:justify-between md:px-[60px]`}
    >
      <span className="hidden md:block">Complimentary Shipping Across India</span>
      <span className="text-center">Spring / Summer 2026 — Now Available</span>
      <a href="#" className="hidden hover:underline md:block">
        Book A Made To Measure Appointment
      </a>
    </div>
  );
}
