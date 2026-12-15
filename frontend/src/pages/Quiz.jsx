import quiz1 from "../assets/Quiz/quiz1.png"
import { useState } from "react";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/500-italic.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/poppins/400.css";
import "@fontsource/barlow-condensed/600.css";

function Header({ progress }) {
  return (
    <header className="relative flex h-14 shrink-0 items-center justify-center border-b border-neutral-500 px-4 xl:h-[92px]">
      <h1
        aria-label="Outfit Theory"
        className="font-['EB_Garamond',serif] text-xl font-medium leading-none tracking-[0.3em] text-black sm:text-[22px] xl:text-[30px]"
      >
        <span aria-hidden="true">
          OUT<em className="text-[1.3em]">fit</em>THEORY
        </span>
      </h1>
      <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="absolute -bottom-px left-0 h-0.5 bg-[#f26b2b] transition-[width] duration-700 ease-out"
        style={{ width: `${progress}%` }}
      />
    </header>
  );
}

function Landing({ imageSrc, onStart }) {
  return (
    <div className="grid flex-1 content-center items-center gap-10 px-6 py-10 md:grid-cols-2 md:gap-0 md:px-0 md:pb-12">
      <div className="flex justify-center md:justify-start md:pl-[11.8%]">
        <img
          src={quiz1}
          alt="Man in a sage green overshirt standing beside an orange tree"
          className=" w-full max-w-md h-80 bg-neutral-200 object-cover object-top md:max-w-[86%]"
        />
      </div>

      <section className="flex flex-col items-center px-2 text-center">
        <h2 className="font-['Instrument_Serif',serif] text-[40px] italic sm:text-5xl md:text-[40px] lg:text-5xl leading-tight tracking-tight text-black xl:text-[64px]">
          Discover Your Look
        </h2>

        <p className="mt-3 max-w-[600px] font-['Poppins',sans-serif] text-sm leading-relaxed text-neutral-500 md:text-xs lg:text-sm xl:text-lg">
          This experience is currently designed exclusively for men.
          <br className="hidden lg:block" /> Answer a few quick questions and
          get styles tailored to you.
        </p>

        <button
          type="button"
          onClick={onStart}
          className="group mt-8 flex h-10 w-40 lg:h-12 lg:w-52 xl:h-[58px] xl:w-[246px] items-center justify-center gap-2 bg-[#1c1c1c] font-['Barlow_Condensed',sans-serif] text-sm font-semibold lg:text-base xl:text-lg uppercase tracking-[0.1em] text-white transition-colors hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          Start the quiz
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </button>
      </section>
    </div>
  );
}

function EmailStep({ email, setEmail, onContinue, onSocial, onSignIn }) {
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const link = "text-[#1a73e8] underline underline-offset-2";
 
  function handleSubmit(e) {
    e.preventDefault();
    if (valid) onContinue?.(email.trim());
  }
 
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center font-['Poppins',sans-serif] lg:py-24">
      <h2 className="font-['Instrument_Serif',serif] text-4xl italic leading-tight text-black sm:text-5xl">
        Before We Begin, What’s Your Email?
      </h2>
 
      <form
        noValidate
        onSubmit={handleSubmit}
        className="mt-10 flex w-full max-w-md flex-col items-center"
      >
        <input
          type="email"
          aria-label="Email address"
          autoComplete="email"
          placeholder="email@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-0 border-b border-neutral-300 bg-transparent pb-3 text-center text-lg text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
        />
 
        <p className="mt-3 text-[11px] text-neutral-700">
          By continuing, you accept Outfit Theory{" "}
          <a href="/terms" className={link}>Terms of Use</a> and{" "}
          <a href="/privacy" className={link}>Privacy Policy</a>
        </p>
 
        <button
          type="submit"
          disabled={!valid}
          className="mt-8 h-[52px] w-52 cursor-pointer bg-[#1c1c1c] font-['Barlow_Condensed',sans-serif] text-base font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 enabled:hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-800"
        >
          Continue <span aria-hidden="true">→</span>
        </button>
      </form>
 
      <p className="mt-12 text-xs text-neutral-600">Or continue with</p>
 
      <div className="mt-5 grid w-full max-w-md grid-cols-3 gap-3 sm:gap-6">
        {["Apple", "Google", "Facebook"].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => onSocial?.(name.toLowerCase())}
            className="h-10 cursor-pointer bg-neutral-100 font-['Barlow_Condensed',sans-serif] text-sm font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-neutral-200"
          >
            {name}
          </button>
        ))}
      </div>
 
      <p className="mt-5 text-[11px] text-neutral-500">
        Already have an account?{" "}
        <button type="button" onClick={onSignIn} className={`cursor-pointer ${link}`}>
          Sign in
        </button>
      </p>
    </div>
  );
}
 
const TONES = [
  { id: "fair", label: "Fair / Light", color: "#fbc9a6" },
  { id: "medium", label: "Medium / Wheatish", color: "#f7b58c" },
  { id: "olive", label: "Olive / Tan", color: "#e9a070" },
  { id: "brown", label: "Brown", color: "#c97b4a" },
  { id: "deep", label: "Deep / Dark", color: "#8a4a1f" },
];
 
function Face({ color }) {
  return (
    <svg viewBox="0 0 64 72" className="h-[76px] w-[68px]" aria-hidden="true">
      <path d="M24 44h16v16c0 5-4 12-8 12s-8-7-8-12z" fill={color} />
      <path
        d="M17 30c0-11 6-18 15-18s15 7 15 18c0 11-6 22-15 22s-15-11-15-22z"
        fill={color}
      />
      <path
        d="M15 29c-1-14 7-21 17-21 9 0 17 5 17 18 0 2-.5 3-1 3-1-5-3-8-6-9-6 3-14 3-20 0-3 2-4 6-5 9-1 1-2 1-2 0z"
        fill="#111"
      />
      <path d="M15 24c0-5 3-9 7-10-3 3-4 7-4 11z" fill="#111" />
    </svg>
  );
}
 
function SkinStep({ tone, setTone, onBack, onContinue }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center font-['Poppins',sans-serif] lg:py-20">
      <h2 className="font-['Instrument_Serif',serif] text-4xl italic leading-tight text-black sm:text-5xl">
        Discover What Complements You Best
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-500">
        Your skin tone plays a powerful role in how colors and styles appear on
        you. Select your complexion so we can curate outfits that enhance your
        natural look.
      </p>
 
      <div
        role="radiogroup"
        aria-label="Skin tone"
        className="mt-12 flex flex-wrap justify-center gap-x-5 gap-y-6"
      >
        {TONES.map((t) => {
          const active = tone === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setTone(t.id)}
              className="group flex w-[92px] cursor-pointer flex-col items-center gap-2 sm:w-[100px]"
            >
              <span
                className={`relative flex h-[92px] w-full items-center justify-center border transition-colors duration-200 sm:h-[100px] ${
                  active
                    ? "border-neutral-300 bg-[#fdebdc]"
                    : "border-neutral-300 bg-white group-hover:bg-neutral-50"
                }`}
              >
                <Face color={t.color} />
                <span
                  className={`absolute right-1.5 top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                    active ? "border-black bg-white" : "border-neutral-400 bg-white"
                  }`}
                >
                  {active && <span className="h-2 w-2 rounded-full bg-black" />}
                </span>
              </span>
              <span className="text-[10px] leading-tight text-neutral-800">
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
 
      <div className="mt-16 flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-[52px] w-[60px] cursor-pointer items-center justify-center border border-neutral-300 bg-white text-lg text-neutral-700 transition-colors hover:border-black"
        >
          ←
        </button>
        <button
          type="button"
          disabled={!tone}
          onClick={() => onContinue(tone)}
          className="h-[52px] w-52 cursor-pointer bg-black font-['Barlow_Condensed',sans-serif] text-base font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#1c1c1c] disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-800"
        >
          Continue <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
 
const OCCASIONS = [
  "Casual",
  "Business Casual",
  "Night Out",
  "Leisure",
  "Active",
  "Special Occasion",
];

function DressStep({ selected, setSelected, onBack, onContinue }) {
  const toggle = (o) =>
    setSelected(selected.includes(o) ? selected.filter((x) => x !== o) : [...selected, o]);
  const none = selected.length === 0;

  return (
    <div className="flex flex-col items-center px-6 py-14 text-center font-['Poppins',sans-serif] lg:py-20">
      <h2 className="font-['Instrument_Serif',serif] text-4xl italic leading-tight text-black sm:text-5xl">
        Define Your Daily Dress Code
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-500">
        From relaxed mornings to important meetings, select the styles that
        match your routine. Choose all that apply so we can recommend outfits for
        every moment of your day.
      </p>

      <div
        role="group"
        aria-label="Dress code"
        className="mt-12 flex max-w-3xl flex-wrap justify-center gap-3 sm:gap-4"
      >
        {OCCASIONS.map((o) => {
          const active = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={active}
              onClick={() => toggle(o)}
              className={`relative flex h-10 min-w-[110px] cursor-pointer items-center justify-center rounded-md border px-6 text-[11px] text-black transition-colors duration-200 ${
                active
                  ? "border-neutral-300 bg-[#fdebdc]"
                  : "border-neutral-300 bg-white hover:bg-neutral-50"
              }`}
            >
              {o}
              <span
                aria-hidden="true"
                className={`absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full border text-[9px] leading-none ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-neutral-400 bg-white"
                }`}
              >
                {active && "✓"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-24 flex items-center gap-4">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="flex h-[52px] w-[60px] cursor-pointer items-center justify-center border border-neutral-300 bg-white text-lg text-neutral-700 transition-colors hover:border-black"
        >
          ←
        </button>
        <button
          type="button"
          disabled={none}
          onClick={() => onContinue(selected)}
          className="h-[52px] w-52 cursor-pointer bg-black font-['Barlow_Condensed',sans-serif] text-base font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-300 hover:bg-[#1c1c1c] disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-800"
        >
          Continue <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

const STEPS = ["landing", "email", "skin", "dress"];
const TOTAL = 6;

export default function Quiz({
  imageSrc = "/hero.jpg",
  onContinue,
  onSocial,
  onSignIn,
  onComplete,
}) {
  const [step, setStep] = useState("landing");
  const [dir, setDir] = useState(1);
  const [leaving, setLeaving] = useState(false);
  const [email, setEmail] = useState("");
  const [tone, setTone] = useState("medium");
  const [dress, setDress] = useState(["Casual"]);

  function go(next, d = 1) {
    setDir(d);
    setLeaving(true);
    setTimeout(() => {
      setStep(next);
      setLeaving(false);
      window.scrollTo(0, 0);
    }, 300);
  }

  const idx = STEPS.indexOf(step);
  const progress = (idx / TOTAL) * 100;

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Header progress={progress} />

      <main className="flex flex-1 flex-col">
        <div
          key={step}
          className={`flex flex-1 flex-col transition-all duration-300 ease-in ${
            leaving
              ? dir > 0
                ? "-translate-x-10 opacity-0"
                : "translate-x-10 opacity-0"
              : "translate-x-0 opacity-100"
          } ${
            idx > 0
              ? dir > 0
                ? "animate-[stepInR_500ms_ease-out]"
                : "animate-[stepInL_500ms_ease-out]"
              : ""
          }`}
        >
          {step === "landing" && (
            <Landing imageSrc={imageSrc} onStart={() => go("email")} />
          )}
          {step === "email" && (
            <EmailStep
              email={email}
              setEmail={setEmail}
              onContinue={(e) => {
                onContinue?.(e);
                go("skin");
              }}
              onSocial={onSocial}
              onSignIn={onSignIn}
            />
          )}
          {step === "skin" && (
            <SkinStep
              tone={tone}
              setTone={setTone}
              onBack={() => go("email", -1)}
              onContinue={() => go("dress")}
            />
          )}
          {step === "dress" && (
            <DressStep
              selected={dress}
              setSelected={setDress}
              onBack={() => go("skin", -1)}
              onContinue={(d) =>
                onComplete?.({ email, skinTone: tone, dressCodes: d })
              }
            />
          )}
        </div>
      </main>

      <style>{`
        @keyframes stepInR { from { opacity: 0; transform: translateX(40px); } }
        @keyframes stepInL { from { opacity: 0; transform: translateX(-40px); } }
      `}</style>
    </div>
  );
}

 
