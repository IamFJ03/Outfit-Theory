import hero from '../assets/hero.jpg'

const HERO_IMAGE = hero;

// Instrument Serif  -> close to Editor's Note (headings, logo)
// Poppins           -> body copy
// Oswald            -> nav and buttons
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Oswald:wght@400;500&family=Poppins:wght@400;500;600&display=swap');`;

const serif = "font-['Instrument_Serif',serif]";
const sans = "font-['Poppins',sans-serif]";
const condensed = "font-['Oswald',sans-serif]";

const PROBLEMS = [
  {
    title: "Hard To Match Outfits.",
    text: "You Own Several Good Pieces, But Combining The Right Colours, Fits, Fabrics, And Accessories Into One Polished Look Feels Difficult.",
  },
  {
    title: "Not Enough Time.",
    text: "Busy Mornings Leave Little Time To Plan Outfits, Compare Options, And Decide What To Wear Without Feeling Rushed Or Uncertain.",
  },
  {
    title: "Unsure What Suits You.",
    text: "Understanding Which Colours, Silhouettes, Fits, And Styles Complement Your Body Type And Personality Can Feel Confusing Without Expert Guidance.",
  },
];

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
      {/* Darkens the photo so the white text stays readable */}
      <div className="absolute inset-0 bg-black/20" />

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

function ProblemCard({ title, text }) {
  return (
    <article className="bg-[#1e1e1e] p-3 text-center text-white">
      <div className="flex h-full min-h-[300px] flex-col items-center border border-dashed border-white/25 px-5 pt-9 pb-6">
        <h3 className={`${serif} max-w-[260px] text-[28px] uppercase leading-[1.2] tracking-wide`}>
          {title}
        </h3>
        <p className={`${sans} mt-10 text-base leading-relaxed`}>{text}</p>
      </div>
    </article>
  );
}

function Problems() {
  return (
    <section className="px-6 pt-14 pb-12 text-center">
      <h2 className={`${serif} text-4xl text-[#141414] md:text-[44px]`}>
        Does This Sound Familiar?
      </h2>

      <div className="mx-auto mt-14 grid max-w-[1165px] gap-6 md:grid-cols-3 lg:gap-[60px]">
        {PROBLEMS.map((problem) => (
          <ProblemCard key={problem.title} {...problem} />
        ))}
      </div>

      <button
        type="button"
        className={`${condensed} mt-12 bg-[#d64a0b] px-11 py-4 text-sm font-medium uppercase tracking-wide text-white transition-colors hover:bg-[#b83f08]`}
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

export default function OutfitTheory() {
  return (
    <div className="min-h-screen bg-white antialiased">
      <style>{FONTS}</style>
      <AnnouncementBar />
      <main>
        <Hero />
        <Problems />
        <Divider />
      </main>
    </div>
  );
}