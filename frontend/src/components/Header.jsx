
import AnnouncementBar from "./AnnouncementBar";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import { IconButton, SearchIcon, UserIcon, BagIcon } from "./Icons";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Nunito+Sans:wght@500&family=Oswald:wght@400;500&family=Poppins:wght@400;500;600&display=swap');`;

const serif = "font-['Instrument_Serif',serif]";
const sans = "font-['Poppins',sans-serif]";
const condensed = "font-['Oswald',sans-serif]";
const caption = "font-['Nunito_Sans',Avenir,sans-serif]";

export default function Header({
  announcementItems,
  navLinks,
  onSearch,
  accountHref = "/account",
  cartHref = "/cart",
}) {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
      <AnnouncementBar items={announcementItems} />

      <div className="border-b border-white shadow-sm bg-white">
        <div className="flex min-h-[58px] items-center justify-between gap-4 px-6 py-6 md:px-[60px] md:py-8">

          <div className={serif}>
            <Logo variant="header" />
          </div>

          <div className="flex items-center gap-5 md:gap-12">
            <div className={condensed}>
              <NavLinks links={navLinks} />
            </div>

            <div className="flex items-center gap-[18px]">
              <IconButton label="Search" onClick={onSearch}>
                <SearchIcon />
              </IconButton>

              <IconButton label="Account" href={accountHref}>
                <UserIcon />
              </IconButton>

              <IconButton label="Cart" href={cartHref}>
                <BagIcon />
              </IconButton>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
