const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const SearchIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5L21 21" />
  </svg>
);

export const UserIcon = (props) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 21c.6-4.2 3.6-6.5 7.5-6.5s6.9 2.3 7.5 6.5" />
  </svg>
);

export const BagIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M5 8h14l-1 12H6L5 8z" />
    <path d="M9 8V6a3 3 0 016 0v2" />
  </svg>
);

/** Icon button used for header actions. Pass `href` for a link, `onClick` for a button. */
export function IconButton({ label, href, onClick, children }) {
  const cls = "inline-flex items-center justify-center bg-transparent p-1 text-ot-black hover:opacity-60 cursor-pointer";
  return href ? (
    <a href={href} className={cls} aria-label={label} title={label}>{children}</a>
  ) : (
    <button type="button" onClick={onClick} className={cls} aria-label={label} title={label}>{children}</button>
  );
}
