import { useEffect, useMemo, useState } from "react";
import AnnouncementBar from "../components/AnnouncementBar";
import Header from "../components/Header";
import Collection from "../components/Collection";
import Footer from "../components/Footer";
import home1 from "../assets/Home/home1.png"
import home2 from "../assets/Home/home2.png"
import home3 from "../assets/Home/home3.png"

/*
  Your <Header /> is positioned fixed/absolute, so it floats over the page and
  covers the title. This pushes the title band down by the header's height (96px).
  If you change Header.jsx to `relative` or `sticky top-0`, set this to "".
*/
const HEADER_OFFSET = "pt-24";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital@0;1&family=Poppins:wght@300;400&family=Barlow+Condensed:wght@400;500;600&family=Instrument+Serif&family=Oswald:wght@400;500&display=swap";

const OUTFITS = [
  {
    id: 1,
    name: "The Olive Statement Suit",
    season: "Spring/Summer",
    aesthetic: "Classic",
    occasion: "Formal",
    extra: 4,
    image: home1, // put the files in /public/images
  },
  {
    id: 2,
    name: "The Rustic Camel Suit",
    season: "Autumn/Fall",
    aesthetic: "Rustic",
    occasion: "Casual",
    extra: 4,
    image: home2,
  },
  {
    id: 3,
    name: "Pinstripe Power Suit",
    season: "Winter",
    aesthetic: "Business",
    occasion: "Work",
    extra: 4,
    image: home3,
  },
];

// Repeats the 3 sample looks to fill the grid (remove when using real data)
const ALL_OUTFITS = Array.from({ length: 12 }, (_, i) => ({
  ...OUTFITS[i % 3],
  id: i + 1,
}));

const PAGE_SIZE = 6;
const EMPTY_FILTERS = { season: "", aesthetic: "", occasion: "" };

const FILTERS = [
  { key: "season", label: "Season", options: ["Spring/Summer", "Autumn/Fall", "Winter"] },
  { key: "aesthetic", label: "Aesthetic", options: ["Classic", "Rustic", "Business"] },
  { key: "occasion", label: "Occasion", options: ["Formal", "Casual", "Work"] },
];

function FilterSelect({ label, options, value, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="h-9 w-full appearance-none rounded-none border border-neutral-300 bg-white px-3 pr-9 font-['Poppins',sans-serif] text-[11px] text-neutral-600 focus:border-neutral-900 focus:outline-none focus-visible:ring-1 focus-visible:ring-neutral-900"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-neutral-700"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M2 4l4 4 4-4" />
      </svg>
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="max-w-full truncate whitespace-nowrap bg-white px-1.5 py-1 font-['Poppins',sans-serif] text-[8px] leading-none text-neutral-900">
      {children}
    </span>
  );
}

function OutfitCard({ outfit, onShop }) {
  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
        <img
          src={outfit.image}
          alt={outfit.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-2 left-2 right-2 flex flex-wrap items-center gap-1">
          <Tag>{outfit.name}</Tag>
          <Tag>{outfit.season}</Tag>
          <Tag>+{outfit.extra}</Tag>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onShop?.(outfit)}
        className="mt-5 flex w-full items-center justify-center gap-2 border border-neutral-300 bg-white py-3.5 font-['Barlow_Condensed',sans-serif] text-[11px] font-medium uppercase leading-4 tracking-[0.2em] text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
      >
        Shop the look
        <svg
          className="h-3 w-3"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          aria-hidden="true"
        >
          <path d="M2 8h12M9 3l5 5-5 5" />
        </svg>
      </button>
    </article>
  );
}

export default function OutfitRecommendations() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Loads the fonts so you don't depend on index.html
  useEffect(() => {
    if (document.getElementById("outfit-fonts")) return;
    const link = document.createElement("link");
    link.id = "outfit-fonts";
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);

  const filtered = useMemo(
    () =>
      ALL_OUTFITS.filter((o) =>
        Object.entries(filters).every(([key, val]) => !val || o[key] === val)
      ),
    [filters]
  );

  const shown = filtered.slice(0, visible);
  const hasMore = visible < filtered.length;

  const setFilter = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setVisible(PAGE_SIZE);
  };

  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setVisible(PAGE_SIZE);
  };

  return (
    <>
      <AnnouncementBar />
      <Header />

      <main className="bg-white text-neutral-900">
        {/* Title band */}
        <section className={`bg-neutral-100 ${HEADER_OFFSET}`}>
          <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-12 sm:px-10 md:pb-16 md:pt-[118px] lg:px-[5%]">
            <h1 className="font-['Playfair_Display',serif] text-[32px] font-normal leading-tight tracking-tight sm:text-[40px]">
              Today Recommended <em className="italic">Outfit</em>
            </h1>
            <p className="mt-5 max-w-[800px] font-['Poppins',sans-serif] text-sm font-light leading-relaxed text-neutral-700 md:text-[15px]">
              Balanced Proportions With Structured Shoulder Alignment And Tapered Lower
              Silhouette.
              <br className="hidden md:block" /> Clean, Seasonally Layered, And Optimized
              For Your Build.
            </p>
          </div>
        </section>

        {/* Body */}
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-6 pb-12 pt-10 sm:px-10 lg:flex-row lg:gap-[100px] lg:px-[5%] lg:pt-16">
          {/* Filters */}
          <aside className="lg:w-64 lg:shrink-0 lg:pt-1">
            <p className="mb-5 font-['Barlow_Condensed',sans-serif] text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-700">
              Filter by:
            </p>
            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-8">
              {FILTERS.map((f) => (
                <FilterSelect
                  key={f.key}
                  label={f.label}
                  options={f.options}
                  value={filters[f.key]}
                  onChange={(v) => setFilter(f.key, v)}
                />
              ))}
            </div>
          </aside>

          {/* Grid */}
          <section className="min-w-0 flex-1" aria-live="polite">
            {shown.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-['Poppins',sans-serif] text-sm text-neutral-500">
                  No outfits match these filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 font-['Barlow_Condensed',sans-serif] text-xs font-medium uppercase tracking-[0.2em] underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-[120px]">
                {shown.map((outfit) => (
                  <OutfitCard key={outfit.id} outfit={outfit} />
                ))}
              </div>
            )}

            {hasMore && (
              <div className="mt-20 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisible((v) => v + PAGE_SIZE)}
                  className="font-['Barlow_Condensed',sans-serif] text-xs font-medium uppercase tracking-[0.2em] text-neutral-900 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-4"
                >
                  Load more +
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      <Collection />
      <Footer />
    </>
  );
}