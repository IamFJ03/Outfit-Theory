const defaultLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Accessories", href: "/accessories" },
  { label: "Made to Measure", href: "/made-to-measure" },
];

export default function NavLinks({ links = defaultLinks, className = "" }) {
  return (
    <nav aria-label="Main" className={`max-md:hidden ${className}`}>
      <ul className="m-0 flex list-none gap-7 p-0">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="font-condensed text-[11px] uppercase tracking-[0.08em] text-ot-black hover:opacity-60"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
