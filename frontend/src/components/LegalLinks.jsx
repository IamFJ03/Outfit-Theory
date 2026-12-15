const defaultLinks = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function LegalLinks({ links = defaultLinks }) {
  return (
    <ul className="m-0 flex list-none gap-[26px] p-0">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            className="font-condensed text-[9px] uppercase tracking-[0.12em] text-ot-muted hover:text-ot-black"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
