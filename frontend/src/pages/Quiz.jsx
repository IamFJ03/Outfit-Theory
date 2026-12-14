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

export default function Quiz({
  imageSrc = "/hero.jpg",
  onContinue,
  onSocial,
  onSignIn,
}) {
  const [step, setStep] = useState("landing");
  const [leaving, setLeaving] = useState(false);
  const [email, setEmail] = useState("");

  function start() {
    setLeaving(true);
    setTimeout(() => {
      setStep("email");
      setLeaving(false);
      window.scrollTo(0, 0);
    }, 300);
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-white">
      <Header progress={step === "email" ? 100 / 6 : 0} />

      <main className="flex flex-1 flex-col">
        <div
          key={step}
          className={`flex flex-1 flex-col transition-all duration-300 ease-in ${
            leaving ? "-translate-x-10 opacity-0" : "translate-x-0 opacity-100"
          } ${step === "email" ? "animate-[stepIn_500ms_ease-out]" : ""}`}
        >
          {step === "landing" ? (
            <Landing imageSrc={imageSrc} onStart={start} />
          ) : (
            <EmailStep
              email={email}
              setEmail={setEmail}
              onContinue={onContinue}
              onSocial={onSocial}
              onSignIn={onSignIn}
            />
          )}
        </div>
      </main>

      <style>{`@keyframes stepIn { from { opacity: 0; transform: translateX(40px); } }`}</style>
    </div>
  );
}