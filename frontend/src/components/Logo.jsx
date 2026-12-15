/**
 * variant="header" -> OUT fit THEORY (italic "fit")
 * variant="footer" -> OUTFIT THEORY (plain, two words)
 */
export default function Logo({ variant = "header", href = "/", className = "" }) {
  const isHeader = variant === "header";
  return (
    <a
      href={href}
      aria-label="Outfit Theory home"
      className={`inline-flex items-baseline font-logo font-light uppercase text-ot-black ${
        isHeader ? "gap-[0.2em] text-[17px] tracking-[0.32em]" : "gap-[0.9em] text-[15px] tracking-[0.4em]"
      } ${className}`}
    >
      {isHeader ? (
        <>
          <span>OUT</span>
          <em className="font-italic text-[1.15em] lowercase italic tracking-[0.12em]">fit</em>
          <span>THEORY</span>
        </>
      ) : (
        <>
          <span>OUTFIT</span>
          <span>THEORY</span>
        </>
      )}
    </a>
  );
}
