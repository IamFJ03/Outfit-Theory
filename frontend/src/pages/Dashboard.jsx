import { useState } from "react";
import hero from '../assets/Landing_Page/hero.jpg'
import hero1 from '../assets/Landing_Page/hero1.png'
import trending1 from '../assets/Landing_Page/trending1.png'
import trending2 from '../assets/Landing_Page/trending2.png'
import trending3 from '../assets/Landing_Page/trending3.png'
import sneakers from '../assets/Landing_Page/sneakers.png'
import sunglasses from '../assets/Landing_Page/sunglasses.png'
import necklace from '../assets/Landing_Page/necklace.png'
import cap from '../assets/Landing_Page/cap.png'
import sandals from '../assets/Landing_Page/sandals.png'
import outfit1_shirt from '../assets/Landing_Page/outfit1_shirt.png'
import outfit1_pant from '../assets/Landing_Page/outfit1_pant.png'
import outfit1_shoe from '../assets/Landing_Page/outfit1_shoe.png'
import outfit2_shirt from '../assets/Landing_Page/outfit2_shirt.png'
import outfit2_pant from '../assets/Landing_Page/outfit2_pant.png'
import outfit2_shoe from '../assets/Landing_Page/outfit2_shoe.png'
import gq from "../assets/Landing_Page/GQ.png"
import gentlemens_journal from "../assets/Landing_Page/gentlemens-journal.avif"
import esquire from "../assets/Landing_Page/esquire.png"
import high_snobiety from "../assets/Landing_Page/high_snobiety.png"
import hm from "../assets/Landing_Page/hm.png"
import mr_potter from "../assets/Landing_Page/mr_potter.png"
import guide1 from "../assets/Landing_Page/guide1.png"
import guide2 from "../assets/Landing_Page/guide2.png"
import blog1 from "../assets/Landing_Page/blog1.png"
import blog2 from "../assets/Landing_Page/blog2.png"
import blog3 from "../assets/Landing_Page/blog3.png"
import blog4 from "../assets/Landing_Page/blog4.png"
import story1 from "../assets/Landing_Page/story1.jpg"
import story2 from "../assets/Landing_Page/story2.png"
import footerImage from "../assets/Landing_Page/footer_image.png"

const HERO_IMAGE = hero;
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Nunito+Sans:wght@500&family=Oswald:wght@400;500&family=Poppins:wght@400;500;600&display=swap');`;
const serif = "font-['Instrument_Serif',serif]";
const sans = "font-['Poppins',sans-serif]";
const condensed = "font-['Oswald',sans-serif]";
const caption = "font-['Nunito_Sans',Avenir,sans-serif]";

const FEATURES = [
  {
    tab: "Curated Outfits",
    title: "Shop Curated Outfits",
    text: "Discover Complete Looks Thoughtfully Selected By Style Experts, So Every Piece Works Perfectly Together. From Everyday Essentials To Occasion-Ready Outfits, Dressing Well Has Never Felt This Effortless.",
    image: hero1,
  },
  // The design only shows the first tab's text: replace the four below with your own copy
  { tab: "Capsule Wardrobe", title: "Build A Capsule Wardrobe", text: "A Small Set Of Versatile Pieces That Mix And Match With Ease.", image: "" },
  { tab: "Checked For Quality", title: "Checked For Quality", text: "Every Piece Is Reviewed For Fabric, Finish, And Fit.", image: "" },
  { tab: "Made To Measure", title: "Made To Measure", text: "Clothing Cut To Your Measurements And Preferences.", image: "" },
  { tab: "Virtually Try On", title: "Virtually Try On", text: "See How A Look Suits You Before You Buy.", image: "" },
];

const PRODUCTS = [
  { name: "Riviera Linen Co-Ord", image: trending1 },
  { name: "Refined City Blazer Look", image: trending2 },
  { name: "Resort Leopard Statement Outfit", image: trending3 },
];

const PROBLEMS = [
  {
    title: ["Hard To Match", "Outfits."],
    text: [
      "You Own Several Good Pieces, But",
      "Combining The Right Colours, Fits,",
      "Fabrics, And Accessories Into One",
      "Polished Look Feels Difficult.",
    ],
  },
  {
    title: ["Not Enough", "Time."],
    text: [
      "Busy Mornings Leave Little Time",
      "To Plan Outfits, Compare Options,",
      "And Decide What To Wear",
      "Without Feeling Rushed Or",
      "Uncertain.",
    ],
  },
  {
    title: ["Unsure What Suits", "You."],
    text: [
      "Understanding Which Colours,",
      "Silhouettes, Fits, And Styles",
      "Complement Your Body Type And",
      "Personality Can Feel Confusing",
      "Without Expert Guidance.",
    ],
  },
];

const IMAGE_MAP = {
  sneakers,
  sunglasses,
  necklace,
  cap,
  sandals,
};

function Icon({ label, children }) {
  return (
    <button type="button" aria-label={label} className="transition-opacity hover:opacity-70">
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}

function AnnouncementBar() {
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

function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 flex flex-wrap items-center justify-between gap-4 px-6 py-6 text-white md:px-[60px] md:py-8">
      <a href="#" className={`${serif} text-2xl leading-none tracking-[0.2em] md:text-[30px]`}>
        OUT<em className="text-[1.2em] tracking-[0.08em]">fit</em>THEORY
      </a>

      <nav className="flex items-center gap-5 md:gap-12">
        {["Shop", "Accessories"].map((item) => (
          <a
            key={item}
            href="#"
            className={`${condensed} text-sm font-medium uppercase tracking-wider hover:opacity-70 md:text-base`}
          >
            {item}
          </a>
        ))}
        <Icon label="Search">
          <circle cx="11" cy="11" r="8" />
          <path d="m17 17 4 4" />
        </Icon>
        <Icon label="Account">
          <circle cx="12" cy="8" r="4.5" />
          <path d="M4 21c1-5 4-7 8-7s7 2 8 7" />
        </Icon>
        <Icon label="Bag">
          <path d="M5 7h14v14H5z" />
          <path d="M9 10V6a3 3 0 0 1 6 0v4" />
        </Icon>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-[560px] items-end overflow-hidden bg-[#6f6e6b] md:h-[760px]">
      {HERO_IMAGE && (
        <img
          src={HERO_IMAGE}
          alt="Man in a herringbone overcoat"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <Navbar />

      <div className="relative w-full px-6 pb-20 text-white md:px-[60px] md:pb-32">
        <p className={`${condensed} text-sm uppercase tracking-[0.3em] md:text-base`}>
          Maison Of Heritage
        </p>
        <h1 className={`${serif} mt-2 text-6xl leading-none md:text-[90px]`}>
          Build Your Wardrobe
        </h1>
        <p className={`${sans} mt-3 text-sm md:text-[19px]`}>
          Curated Menswear, Timeless Style. Everything You Need. Nothing You Don’t.
        </p>
        <button
          type="button"
          className={`${condensed} mt-8 bg-white px-12 py-5 text-sm font-medium uppercase tracking-wide text-[#1c1c1c] transition-colors hover:bg-neutral-200`}
        >
          Take The Style Quiz <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

// Sizes use min(vw, px): the row keeps the design's proportions and stops growing at 1440px.
function ProblemCard({ title, text }) {
  return (
    <article className="bg-[#1e1e1e] p-[min(0.45vw,6px)] text-center text-white max-[559px]:p-2">
      <div className="flex h-full min-h-[min(21.6vw,312px)] flex-col items-center border border-dashed border-white/25 px-1 pt-[min(2.6vw,38px)] pb-[min(1.8vw,26px)] max-[559px]:min-h-0 max-[559px]:py-8">
        <h3 className={`${serif} text-[length:min(2.3vw,33px)] uppercase leading-[1.1] tracking-wide max-[559px]:text-2xl`}>
          {title.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h3>
        <p className={`${sans} mt-[min(2.7vw,39px)] text-[length:min(1.12vw,16px)] font-medium leading-[1.5] max-[559px]:mt-6 max-[559px]:text-sm`}>
          {text.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </p>
      </div>
    </article>
  );
}

function Problems() {
  return (
    <section className="pt-[min(3.9vw,56px)] pb-[min(3.5vw,50px)] text-center max-[559px]:py-10">
      <h2 className={`${serif} text-[length:min(3.1vw,44px)] leading-tight text-[#141414] max-[559px]:text-3xl`}>
        Does This Sound Familiar?
      </h2>

      {/* Three cards in one row (stacked only on phones) */}
      <div className="mx-auto mt-[min(3.4vw,49px)] grid w-[min(81.4vw,1172px)] grid-cols-3 gap-[min(4.2vw,60px)] max-[559px]:mt-8 max-[559px]:w-[85vw] max-[559px]:grid-cols-1 max-[559px]:gap-5">
        {PROBLEMS.map((problem) => (
          <ProblemCard key={problem.title[0]} {...problem} />
        ))}
      </div>

      <button
        type="button"
        className={`${condensed} mt-[min(3.3vw,48px)] bg-[#d64a0b] px-[min(3.1vw,44px)] py-[min(1.1vw,16px)] text-[length:min(1.15vw,15px)] font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#b83f08] max-[559px]:mt-8 max-[559px]:px-10 max-[559px]:py-4 max-[559px]:text-sm`}
      >
        Let’s Fix This <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-8 px-6 pt-6 pb-20 md:px-[60px]" aria-hidden="true">
      <span className="flex-1 border-t border-dashed border-neutral-300" />
      {/* "OT" monogram: T layered over O */}
      <span className={`${serif} relative h-12 w-8 text-[#1c1c1c]`}>
        <span className="absolute inset-0 flex items-center justify-center text-[44px]">O</span>
        <span className="absolute inset-0 flex -translate-y-1 items-center justify-center text-[40px]">
          T
        </span>
      </span>
      <span className="flex-1 border-t border-dashed border-neutral-300" />
    </div>
  );
}

// Grey box until you add a link
function Photo({ src, alt, className }) {
  return (
    <div className={`overflow-hidden bg-neutral-300 ${className}`}>
      {src && <img src={src} alt={alt} className="h-full w-full object-cover" />}
    </div>
  );
}

function OrangeButton({ children, className = "" }) {
  return (
    <button
      type="button"
      className={`${condensed} cursor-pointer bg-[#d64a0b] px-[min(1.1vw,16px)] py-[min(0.85vw,12px)] text-[length:min(1.05vw,15px)] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#b83f08] max-[559px]:px-8 max-[559px]:py-3 max-[559px]:text-sm ${className}`}
    >
      {children} <span aria-hidden="true">→</span>
    </button>
  );
}

function Reimagined() {
  const [active, setActive] = useState(0);
  const feature = FEATURES[active];

  return (
    <section className="bg-[#fef4f0] pt-[min(6vw,86px)] pb-[min(5.8vw,84px)] text-center max-[559px]:px-6 max-[559px]:py-12">
      <h2 className={`${serif} text-[length:min(4.3vw,62px)] leading-tight text-[#111] max-[559px]:text-4xl`}>
        Men’s shopping, reimagined
      </h2>

      <div className="mt-[min(3.5vw,50px)] grid grid-cols-[28.8%_41.5%_29.7%] items-center max-[559px]:mt-8 max-[559px]:grid-cols-1 max-[559px]:gap-8">
        <ul className="pl-[min(2vw,29px)] max-[559px]:pl-0">
          {FEATURES.map((item, i) => (
            <li key={item.tab}>
              <button
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`${condensed} text-[length:min(2vw,29px)] font-medium uppercase leading-[1.95] transition-colors max-[559px]:text-xl ${i === active ? "text-[#d64a0b]" : "text-[#f6bda3] hover:text-[#e8875a]"
                  }`}
              >
                {item.tab}
              </button>
            </li>
          ))}
        </ul>

        <Photo src={feature.image} alt={feature.title} className="aspect-[287/177] w-full" />

        <div aria-live="polite" className="mx-auto w-[min(19.6vw,282px)] max-[559px]:w-full">
          <p className={`${serif} text-[length:min(3.5vw,50px)] leading-none text-[#b9aaa6] max-[559px]:text-4xl`}>
            {active + 1}
          </p>
          <h3 className={`${sans} mt-[min(1.4vw,20px)] text-[length:min(1.18vw,17px)] font-semibold uppercase text-[#111] max-[559px]:text-base`}>
            {feature.title}
          </h3>
          <p className={`${sans} mt-[min(0.8vw,12px)] text-[length:min(1.03vw,15px)] leading-[1.3] text-[#7d7472] max-[559px]:text-sm`}>
            {feature.text}
          </p>
        </div>
      </div>

      <OrangeButton className="mt-[min(5vw,72px)] max-[559px]:mt-8">Get Started</OrangeButton>
    </section>
  );
}

function Trending() {
  return (
    <section className="px-[min(4.5vw,65px)] pt-[min(5.8vw,84px)] pb-[min(5.5vw,80px)] max-[559px]:px-6 max-[559px]:py-12">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className={`${serif} text-[length:min(2.8vw,40px)] leading-tight text-[#111] max-[559px]:text-3xl`}>
            Trending for spring/summer
          </h2>
          <p className={`${sans} mt-[min(0.8vw,12px)] text-[length:min(1.3vw,19px)] text-[#6f6f6f] max-[559px]:text-sm`}>
            Check Out These Stylish Spring/Summer Wardrobe Additions From The He Spoke Style Shop.
          </p>
        </div>
        <OrangeButton className="shrink-0">Shop All</OrangeButton>
      </div>

      <div className="mt-[min(4.3vw,62px)] grid grid-cols-3 gap-[min(6.2vw,90px)] max-[559px]:mt-8 max-[559px]:grid-cols-1 max-[559px]:gap-8">
        {PRODUCTS.map((product) => (
          <a key={product.name} href="#" className="group">
            <Photo
              src={product.image}
              alt={product.name}
              className="aspect-[181/245] w-full transition-opacity group-hover:opacity-90"
            />
            <p className={`${caption} mt-[min(1.1vw,16px)] text-[length:min(0.98vw,14px)] text-[#111] max-[559px]:text-sm`}>
              {product.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}
const MINI_CAPSULE = [
  {
    name: "Street Fashion Capsule - Made In Italy",
    layers: [
      { src: outfit1_shirt, left: 13.39, top: 0, width: 55.43, z: 100 },
      { src: outfit1_pant, left: 36.0, top: 20.81, width: 50.84, z: 1 },
      { src: outfit1_shoe, left: 63.6, top: 60.03, width: 26.71, z: 100 },
    ]
  },
  {
    name: "Summer Capsule - Made In Italy",
    layers: [
      { src: outfit2_shirt, left: 13.73, top: 0, width: 55.43, z: 10 },
      { src: outfit2_pant, left: 36.21, top: 20.81, width: 50.09, z: 1 },
      { src: outfit2_shoe, left: 63.79, top: 62.32, width: 25.31, z: 10 },
    ]
  },
];

const CAPSULES = [
  { tab: "Mini Capsule", items: MINI_CAPSULE },
  { tab: "Full Capsule", items: MINI_CAPSULE },
];

const ACCESSORIES = ["Sneakers", "Sunglasses", "Necklace", "Cap", "Sandals"].map((name) => ({
  name,
  image: IMAGE_MAP[name.toLowerCase()],
}));

function CapsuleShop() {
  const [active, setActive] = useState(0);

  return (
    <section className="grid grid-cols-[25.6%_1fr] bg-[#f7f7f7] px-[min(4.6vw,66px)] pt-[min(5.3vw,76px)] pb-[min(5.8vw,84px)] max-[559px]:grid-cols-1 max-[559px]:gap-8 max-[559px]:px-6 max-[559px]:py-12">
      <div className="flex flex-col items-start">
        <h2 className={`${serif} text-[length:min(2.9vw,42px)] leading-tight text-[#111] max-[559px]:text-3xl`}>Shop</h2>
        <p className={`${sans} mt-[min(0.3vw,4px)] w-[min(33vw,480px)] text-[length:min(1.3vw,19px)] leading-[1.4] text-[#6f6f6f] max-[559px]:w-full max-[559px]:text-sm`}>
          Every Capsule Is Unique, Because It Is Created Just For You.
        </p>

        <div className="mt-[min(12vw,173px)] max-[559px]:mt-6">
          {CAPSULES.map((capsule, i) => (
            <button
              key={capsule.tab}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`${condensed} block text-[length:min(2.4vw,35px)] font-medium uppercase leading-[1.75] transition-colors max-[559px]:text-2xl ${i === active ? "text-[#111]" : "text-[#9a9a9a] hover:text-[#555]"
                }`}
            >
              {capsule.tab}
            </button>
          ))}
        </div>

        <OrangeButton className="mt-[min(14vw,202px)] max-[559px]:mt-6">Shop Capsule</OrangeButton>
      </div>

      <div className="grid grid-cols-2 items-end pt-[min(9.8vw,141px)] max-[559px]:pt-0">
        {CAPSULES[active].items.map((item) => (
          <a key={item.name} href="#" className="group flex flex-col items-center text-center">
            {/* Add 'relative' so absolute layers stay inside this box */}
            <div className="relative flex h-[min(29.6vw,426px)] w-full items-center justify-center max-[559px]:h-48">

              {/* Render layered outfit items */}
              {item.layers ? (
                <div className="relative h-full w-full transition-transform group-hover:scale-[1.03]">
                  {item.layers.map((layer, index) => (
                    <img
                      key={index}
                      src={layer.src}
                      alt={`${item.name} layer ${index + 1}`}
                      style={{
                        left: `${layer.left}%`,
                        top: `${layer.top}%`,
                        width: `${layer.width}%`,
                        zIndex: layer.z ?? 1,
                      }}
                      className="absolute h-auto object-contain"
                    />
                  ))}
                </div>
              ) : (
                /* Fallback for tabs that still use a single image */
                item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain mix-blend-darken transition-transform group-hover:scale-[1.03]"
                  />
                )
              )}

            </div>
            <p className={`${sans} mt-[min(2.6vw,37px)] text-[length:min(1.05vw,15px)] font-medium text-[#111] max-[559px]:mt-3 max-[559px]:text-xs`}>
              {item.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

function Accessories() {
  return (
    <section className="pt-[min(6.1vw,88px)]">
      <div className="flex items-center justify-between px-[min(4.6vw,66px)] max-[559px]:px-6">
        <h2 className={`${serif} text-[length:min(2.8vw,40px)] leading-tight text-[#111] max-[559px]:text-3xl`}>
          Accessories
        </h2>
        <OrangeButton>Shop All</OrangeButton>
      </div>

      <div className="mt-[min(3.5vw,50px)] grid grid-cols-5 gap-[min(0.9vw,13px)] max-[559px]:mt-8 max-[559px]:grid-cols-2 max-[559px]:gap-2">
        {ACCESSORIES.map((item) => (
          <a key={item.name} href="#" className="group text-center">
            <Photo src={item.image} alt={item.name} className="aspect-square w-full transition-opacity group-hover:opacity-90" />
            <p className={`${sans} mt-[min(1.4vw,20px)] text-[length:min(1.05vw,15px)] text-[#111] max-[559px]:mt-2 max-[559px]:text-sm`}>
              {item.name}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

const GUIDES = [
  { title: "Groom’s Guide", text: "Everything You Need For Your Big Day", image: guide1, rule: true },
  { title: "Gift Guide", text: "Timeless Gift For Every Occasion", image: guide2 },
];

// Add each publication's official logo file in "logo". Until then its name shows as text.
const PRESS = [
  { name: "GQ", logo: gq, scale: "scale-90" },
  { name: "Esquire", logo: esquire, scale: "scale-[2.2]" },
  { name: "Mr Porter", logo: mr_potter, scale: "scale-[2.5]" },
  { name: "Highsnobiety", logo: high_snobiety, scale: "scale-[2.5]" },
  { name: "Gentleman's Journal", logo: gentlemens_journal, scale: "scale-[1.2]" },
  { name: "H&M", logo: hm, scale: "scale-100" },
];


function Guides() {
  return (
    <section className="grid grid-cols-[394fr_374fr] gap-[min(4.15vw,60px)] bg-[#fdf9f6] px-[min(4.8vw,69px)] pt-[min(3vw,44px)] pb-[min(4vw,58px)] max-[559px]:grid-cols-1 max-[559px]:gap-5 max-[559px]:p-5">
      {GUIDES.map((guide) => (
        <article key={guide.title} className="relative h-[min(49vw,706px)] overflow-hidden bg-neutral-700 text-center text-white max-[559px]:h-[420px]">
          {guide.image && <img src={guide.image} alt="" className="absolute inset-0 h-full w-full object-cover" />}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-[min(1.9vw,28px)] pt-[min(8vw,115px)] pb-[min(2vw,29px)] max-[559px]:px-4 max-[559px]:pb-6">
            <h3 className={`${serif} text-[length:min(2.9vw,42px)] uppercase leading-tight tracking-[0.06em] max-[559px]:text-3xl`}>
              {guide.title}
            </h3>
            <p className={`${caption} mt-[min(0.4vw,6px)] text-[length:min(1.35vw,19px)] max-[559px]:text-sm`}>{guide.text}</p>
            <div className={`mt-[min(0.6vw,9px)] border-t ${guide.rule ? "border-white/25" : "border-transparent"}`} />
            <p className={`${condensed} mt-[min(0.6vw,9px)] text-[length:min(1.2vw,17px)] font-medium uppercase tracking-[0.5em] max-[559px]:mt-2 max-[559px]:text-xs`}>
              Coming Soon
            </p>
          </div>
        </article>
      ))}
    </section>
  );
}

function AsSeenIn() {
  return (
    <section className="overflow-hidden pt-[min(8vw,115px)] pb-[min(7.5vw,108px)] text-center max-[559px]:py-12">
      <style>{`
        @keyframes press-scroll { to { transform: translateX(-50%); } }
        .press-track { animation: press-scroll 30s linear infinite; }
        .press-track:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .press-track { animation: none; } }
      `}</style>
      <h2 className={`${serif} text-[length:min(2.7vw,39px)] leading-tight text-[#111] max-[559px]:text-3xl`}>As Seen In</h2>

      <div className="press-track mt-[min(3.6vw,52px)] flex w-max items-center max-[559px]:mt-8">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center gap-35">
            {PRESS.map(({ name, logo, scale }) => (
              <li
                key={name}
                className="flex h-[min(3.4vw,49px)] w-36 shrink-0 items-center justify-center overflow-hidden px-2 max-[559px]:h-8 max-[559px]:w-24"
              >
                <img
                  src={logo}
                  alt={name}
                  className={`h-full w-full object-contain ${scale || "scale-100"}`}
                />
              </li>
            ))}

          </ul>
        ))}
      </div>
    </section>
  );
}

const BLOGS = [
  { title: "How To Build A Capsule Wardrobe That Works Every Day", image: blog1 },
  { title: "Trending Spring Outfits For A Fresh Luxury Look", image: blog2 },
  { title: "How To Choose Outfits Based On Body Type And Skin Tone", image: blog3 },
  { title: "How AI Virtual Try-On Is Changing Online Fashion Shopping", image: blog4 },
];

const STORY_IMAGES = { left: story1, right: story2 };

function Blogs() {
  return (
    <section className="bg-[#1e1e1e] px-[min(4.85vw,70px)] pt-[min(10vw,144px)] pb-[min(11vw,158px)] text-white max-[559px]:px-6 max-[559px]:py-12">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className={`${serif} text-[length:min(2.65vw,38px)] leading-tight max-[559px]:text-3xl`}>Blogs</h2>
          <p className={`${caption} mt-[min(0.7vw,10px)] text-[length:min(1.17vw,17px)] max-[559px]:text-sm`}>
            Style Tips And Ideas To Help You Dress With Confidence.
          </p>
        </div>
        <OrangeButton className="shrink-0">Read All</OrangeButton>
      </div>

      <div className="mt-[min(6.6vw,95px)] grid grid-cols-4 gap-[min(5.6vw,81px)] max-[559px]:mt-8 max-[559px]:grid-cols-2 max-[559px]:gap-4">
        {BLOGS.map((blog) => (
          <a key={blog.title} href="#" className="group">
            <Photo src={blog.image} alt="" className="aspect-[143/156] w-full transition-opacity group-hover:opacity-90" />
            <h3 className={`${caption} mt-[min(1.8vw,26px)] text-[length:min(0.92vw,14px)] leading-[1.45] group-hover:underline max-[559px]:mt-2 max-[559px]:text-xs`}>
              {blog.title}
            </h3>
          </a>
        ))}
      </div>
    </section>
  );
}

function StyleStory() {
  return (
    <section className="grid h-[min(31vw,447px)] grid-cols-[193fr_385fr_203fr] bg-[#fff0da] max-[559px]:h-auto max-[559px]:grid-cols-2">
      <Photo src={STORY_IMAGES.left} alt="Man in a brown suit" className="h-full min-h-0 max-[559px]:h-56" />

      <div className="flex flex-col items-center justify-center text-center text-[#1c1c1c] max-[559px]:order-last max-[559px]:col-span-2 max-[559px]:px-6 max-[559px]:py-10">
        <h2 className={`${serif} text-[length:min(2.8vw,40px)] leading-tight max-[559px]:text-3xl`}>
          Style Is Personal We Make It Effortless
        </h2>
        <p className={`${sans} mt-[min(0.6vw,9px)] text-[length:min(0.9vw,13px)] max-[559px]:mt-3 max-[559px]:text-sm`}>
          Outfit Theory Is Built For Men Who Value Quality, Simplicity And Timeless Style.
        </p>
        <button
          type="button"
          className={`${condensed} mt-[min(2.4vw,35px)] bg-[#1c1c1c] px-[min(1.7vw,25px)] py-[min(0.8vw,12px)] text-[length:min(1.05vw,15px)] font-medium uppercase tracking-wider text-white transition-colors hover:bg-black max-[559px]:mt-6 max-[559px]:px-6 max-[559px]:py-3 max-[559px]:text-sm`}
        >
          Our Story
        </button>
      </div>

      <Photo src={STORY_IMAGES.right} alt="Man in a black leather jacket" className="h-full min-h-0 max-[559px]:h-56" />
    </section>
  );
}

const BRAND = { name: "Lee Cooper", logo: footerImage };

const FOOTER_LINKS = ["Shop", "Accessories", "Guides", "Made to Measure", "Customer Care"];
const LEGAL_LINKS = ["Terms & Conditions", "Privacy Policy"];
const SOCIAL_LINKS = ["Youtube", "Instagram", "Facebook", "Pinterest", "Twitter"];

function Collection() {
  return (
    <section className="flex items-center justify-between px-[min(10.75vw,155px)] pt-[min(9.6vw,138px)] pb-[min(5.5vw,79px)] max-[559px]:flex-col max-[559px]:gap-6 max-[559px]:px-6 max-[559px]:py-12">
      <div className="flex w-[min(12.3vw,177px)] justify-center max-[559px]:w-40">
        {BRAND.logo ? (
          <img src={BRAND.logo} alt={BRAND.name} className="w-full scale-120" />
        ) : (
          <span className={`${serif} whitespace-nowrap text-[length:min(2.6vw,38px)] text-[#111] max-[559px]:text-3xl`}>{BRAND.name}</span>
        )}
      </div>

      <div className="text-center">
        <p className={`${condensed} text-[length:min(1.1vw,16px)] uppercase tracking-[0.18em] text-[#6f6f6f] max-[559px]:text-sm`}>
          New Collection
        </p>
        <h2 className={`${serif} mt-[min(0.7vw,10px)] text-[length:min(2.75vw,40px)] leading-tight text-[#111] max-[559px]:text-3xl`}>
          Heritage in Every Detail
        </h2>
        <p className={`${sans} mt-[min(0.6vw,9px)] text-[length:min(1.02vw,15px)] text-[#6f6f6f] max-[559px]:text-sm`}>
          Spring / Summer 2026
        </p>
      </div>

      <button
        type="button"
        className={`${condensed} h-[min(4.1vw,59px)] cursor-pointer w-[min(17vw,245px)] bg-[#1c1c1c] text-[length:min(1.15vw,16px)] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-black max-[559px]:h-12 max-[559px]:w-60 max-[559px]:text-sm`}
      >
        Shop The Collection
      </button>
    </section>
  );
}

function LinkRow({ items, className }) {
  return (
    <ul className={`flex flex-wrap gap-x-[min(3.3vw,48px)] gap-y-2 max-[559px]:justify-center max-[559px]:gap-x-5 ${className}`}>
      {items.map((item) => (
        <li key={item}>
          <a href="#" className="hover:underline">{item}</a>
        </li>
      ))}
    </ul>
  );
}

function Footer() {
  const row = "flex items-center justify-between max-[559px]:flex-col max-[559px]:gap-5";
  const small = `${condensed} uppercase tracking-[0.12em] text-[#333] text-[length:min(0.82vw,12px)] max-[559px]:text-xs`;

  return (
    <footer className="px-[min(4.7vw,68px)] pt-[min(1.5vw,22px)] pb-[min(3.8vw,55px)] text-[#111] max-[559px]:px-6 max-[559px]:pb-8">
      <div className={row}>
        <a href="#" className={`${serif} text-[length:min(2.15vw,31px)] leading-none tracking-[0.2em] max-[559px]:text-2xl`}>
          OUT<em className="text-[1.2em] tracking-[0.08em]">fit</em>THEORY
        </a>
        <LinkRow items={FOOTER_LINKS} className={`${caption} text-[length:min(0.9vw,13px)] max-[559px]:text-sm`} />
      </div>

      <div className={`${row} mt-[min(1.8vw,26px)] max-[559px]:mt-6`}>
        <LinkRow items={LEGAL_LINKS} className={small} />
        <LinkRow items={SOCIAL_LINKS} className={small} />
      </div>

      <div className={`${row} ${caption} mt-[min(4.8vw,69px)] text-[length:min(0.9vw,13px)] max-[559px]:mt-8 max-[559px]:text-xs`}>
        <p>© 2026 Outfit Theory India</p>
        
      </div>
    </footer>
  );
}

export default function OutfitTheory() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <style>{FONTS}</style>
      <AnnouncementBar />
      <main>
        <Hero />
        <Problems />
        <Divider />
        <Reimagined />
        <Trending />
        <CapsuleShop />
        <Accessories />
        <Divider />
        <Guides />
        <AsSeenIn />
        <Blogs />
        <StyleStory />
        <Collection />
        <Divider />
      </main>
      <Footer />
    </div>
  );
}