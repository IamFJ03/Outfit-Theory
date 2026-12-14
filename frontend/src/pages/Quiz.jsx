import React from 'react'
import quiz1 from "../assets/Quiz/quiz1.png"
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/500-italic.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/poppins/400.css";
import "@fontsource/barlow-condensed/600.css";

function Header() {
  return (
    <header className="flex h-14 items-center justify-center border-b border-neutral-500 px-4 xl:h-[92px]">
      <h1
        aria-label="Outfit Theory"
        className="font-['EB_Garamond',serif] text-xl font-medium leading-none tracking-[0.3em] text-black sm:text-[22px] xl:text-[30px]"
      >
        <span aria-hidden="true">
          OUT<em className="text-[1.3em]">fit</em>THEORY
        </span>
      </h1>
    </header>
  );
}

export default function Quiz({ imageSrc = "/hero.jpg", onStart }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="grid flex-1 content-center items-center gap-10 px-6 py-10 md:grid-cols-2 md:gap-0 md:px-0 md:pb-12">
        <div className="flex justify-center md:justify-start md:pl-[11.8%]">
          <img
            src={quiz1}
            alt="Man in a sage green overshirt standing beside an orange tree"
            className="aspect-[3/2] w-full max-w-xl bg-neutral-200 object-cover md:max-w-[86%]"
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
      </main>
    </div>
  );
}