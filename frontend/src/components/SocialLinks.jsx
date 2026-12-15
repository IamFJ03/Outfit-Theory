const defaultLinks = [
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
  { label: "Twitter", href: "https://twitter.com" },
];

export default function SocialLinks({ links = defaultLinks }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-[26px] p-0 md:justify-end">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-condensed text-[9px] uppercase tracking-[0.12em] text-ot-muted hover:text-ot-black"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
