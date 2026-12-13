import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SPORTSWEAR_CONFIG } from '../config/contactConfig';
import { BrandMarkIcon, WhatsAppIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Cricket Jerseys', href: '#jerseys' },
  { label: 'Teamwear', href: '#teamwear' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Sportswear Brand Logo Placeholder */}
        <a href="#home" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <BrandMarkIcon className="h-8 w-8 sm:h-9 sm:w-9 shrink-0" />
          <div className="leading-tight">
            <span className="block font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#111827]">
              {SPORTSWEAR_CONFIG.brandPlaceholder}
            </span>
            <span className="block text-[9px] tracking-[0.08em] sm:text-[11px] font-medium uppercase sm:tracking-[0.14em] text-[#6D28D9]">
              {SPORTSWEAR_CONFIG.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Links (lg+ so iPad portrait / narrow tablets use clean drawer instead of wrapping) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#374151] transition-colors hover:text-[#6D28D9]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header WhatsApp Enquiry CTA + Mobile/Tablet Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href={SPORTSWEAR_CONFIG.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-[#16A34A] px-3 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#15803D] active:scale-95"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">ENQUIRE ON WHATSAPP</span>
            <span className="hidden min-[420px]:inline sm:hidden">CHAT WITH US</span>
            <span className="min-[420px]:hidden">WHATSAPP</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#111827] transition hover:bg-slate-50 active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#1F2937] transition hover:bg-[#F5F3FF] hover:text-[#6D28D9]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
