import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { BrandMarkIcon, WhatsAppIcon } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-20 sm:pb-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 lg:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMarkIcon className="h-8 w-8" />
          <div>
            <p className="font-heading text-sm font-bold text-[#111827]">
              {SPORTSWEAR_CONFIG.brandPlaceholder} — {SPORTSWEAR_CONFIG.brandSubtitle}
            </p>
            <p className="text-xs text-[#6B7280]">
              Custom Cricket Jerseys &amp; Teamwear Enquiries
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#4B5563]"
        >
          <a href="#home" className="hover:text-[#6D28D9]">
            Home
          </a>
          <a href="#jerseys" className="hover:text-[#6D28D9]">
            Cricket Jerseys
          </a>
          <a href="#teamwear" className="hover:text-[#6D28D9]">
            Teamwear
          </a>
          <a href="#about" className="hover:text-[#6D28D9]">
            About
          </a>
          <a href="#contact" className="hover:text-[#6D28D9]">
            Contact
          </a>
        </nav>

        <a
          href={SPORTSWEAR_CONFIG.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#16A34A]/10 px-4 py-2 text-xs font-bold text-[#15803D] transition hover:bg-[#16A34A] hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>ENQUIRE ON WHATSAPP</span>
        </a>
      </div>
    </footer>
  );
}
