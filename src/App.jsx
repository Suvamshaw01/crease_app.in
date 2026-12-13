import { ContactSection } from './components/ContactSection';
import { CustomJerseysSection } from './components/CustomJerseysSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { WhatsAppIcon } from './components/Icons';
import { Navbar } from './components/Navbar';
import { ProductCategories } from './components/ProductCategories';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { SPORTSWEAR_CONFIG } from './config/contactConfig';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />

      <main>
        <HeroSection />
        <SpecialOfferSection />
        <ProductCategories />
        <WhyChooseSection />
        <CustomJerseysSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Subtle persistent floating WhatsApp button for easy enquiry */}
      <a
        href={SPORTSWEAR_CONFIG.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="whatsapp-pulse fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-30 inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#15803D] active:scale-95"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden sm:inline">ENQUIRE ON WHATSAPP</span>
      </a>
    </div>
  );
}
