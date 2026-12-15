import Logo from "./Logo";
import FooterNav from "./FooterNav";
import SocialLinks from "./SocialLinks";
import LegalLinks from "./LegalLinks";
import Copyright from "./Copyright";

export default function Footer({ navLinks, socialLinks, legalLinks, credit }) {
  return (
    <footer className="border-t border-ot-border bg-white">
      <div className="flex flex-col gap-8 px-6 pb-6 pt-9">
        <div className="flex items-start justify-between gap-8 max-md:flex-col">
          <div className="flex flex-col gap-[18px]">
            <Logo variant="footer" />
            <LegalLinks links={legalLinks} />
          </div>
          <div className="flex flex-col gap-[18px] md:items-end">
            <FooterNav links={navLinks} />
            <SocialLinks links={socialLinks} />
          </div>
        </div>
        <Copyright credit={credit} />
      </div>
    </footer>
  );
}
