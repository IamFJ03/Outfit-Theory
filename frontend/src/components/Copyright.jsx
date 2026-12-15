export default function Copyright({
  year = new Date().getFullYear(),
  brand = "Outfit Theory India",
  credit = { label: "Riyaz", href: "#" },
}) {
  return (
    <div className="flex items-center justify-between text-[9px] text-ot-black">
      <span>© {year} {brand}</span>
      {credit && (
        <span>
          Made by <a href={credit.href} className="font-bold">{credit.label}</a>
        </span>
      )}
    </div>
  );
}
