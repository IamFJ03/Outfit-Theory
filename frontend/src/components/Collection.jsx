import footerImage from "../assets/Landing_Page/footer_image.png";

const serif = "font-['Instrument_Serif',serif]";
const sans = "font-['Poppins',sans-serif]";
const condensed = "font-['Oswald',sans-serif]";

const BRAND = { name: "Lee Cooper", logo: footerImage };

export default function Collection() {
  return (
    <section
      className="
        flex items-center justify-between bg-white
        px-[min(10.75vw,155px)]
        py-[clamp(64px,8vw,115px)]
        max-[559px]:flex-col
        max-[559px]:gap-8
        max-[559px]:px-6
        max-[559px]:py-12
      "
    >
      {/* Brand Logo */}
      <div className="flex w-[min(12.3vw,177px)] justify-center max-[559px]:w-40">
        {BRAND.logo ? (
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="h-auto w-full scale-[1.2] object-contain"
          />
        ) : (
          <span
            className={`${serif} whitespace-nowrap text-[length:min(2.6vw,38px)] text-[#111] max-[559px]:text-3xl`}
          >
            {BRAND.name}
          </span>
        )}
      </div>

      {/* Collection Details */}
      <div className="text-center">
        <p
          className={`${condensed} text-[length:min(1.1vw,16px)] uppercase tracking-[0.18em] text-[#6f6f6f] max-[559px]:text-sm`}
        >
          New Collection
        </p>

        <h2
          className={`${serif} mt-2 text-[length:min(2.75vw,40px)] leading-tight text-[#111] max-[559px]:text-3xl`}
        >
          Heritage in Every Detail
        </h2>

        <p
          className={`${sans} mt-2 text-[length:min(1.02vw,15px)] text-[#6f6f6f] max-[559px]:text-sm`}
        >
          Spring / Summer 2026
        </p>
      </div>

      {/* Shop Button */}
      <button
        type="button"
        className={`${condensed} h-[min(4.1vw,59px)] w-[min(17vw,245px)] cursor-pointer bg-[#1c1c1c] text-[length:min(1.15vw,16px)] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:bg-black max-[559px]:h-12 max-[559px]:w-60 max-[559px]:text-sm`}
      >
        Shop The Collection
      </button>
    </section>
  );
}