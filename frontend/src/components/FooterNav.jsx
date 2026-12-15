const defaultLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Accessories", href: "/accessories" },
  { label: "Guides", href: "/guides" },
  { label: "Made to Measure", href: "/made-to-measure" },
  { label: "Customer Care", href: "/customer-care" },
];

export default function FooterNav({ links = defaultLinks }) {
  return (
    <nav aria-label="Footer" className="flex flex-wrap gap-8 md:justify-end">
      {links.map((l) => (
        <a key={l.label} href={l.href} className="text-[10px] text-ot-black hover:underline">
          {l.label}
        </a>
      ))}
    </nav>
  );
}
