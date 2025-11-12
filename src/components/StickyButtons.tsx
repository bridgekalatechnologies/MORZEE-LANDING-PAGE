import { Button } from "@/components/ui/button";
import { Phone, UserPlus } from "lucide-react";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

export const StickyButtons = () => {
  const scrollToForm = () => {
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCall = () => {
    // Google Ads conversion tracking
    if (typeof window.gtag !== 'undefined') {
      window.gtag('config', 'AW-11340824759/5AlLCLixsLobELeB3Z8q', {
        'phone_conversion_number': '1800 110 123'
      });
    }
    window.location.href = "tel:1800110123";
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-row gap-2 sm:gap-3 w-auto max-w-[95vw] sm:max-w-[90vw]">
      <Button
        onClick={scrollToForm}
        size="default"
        className="shadow-premium text-xs sm:text-base whitespace-nowrap px-3 sm:px-8 h-10 sm:h-11"
      >
        <UserPlus className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Become a Dealer</span>
        <span className="sm:hidden">Become a Dealer</span>
      </Button>
      <Button
        onClick={handleCall}
        size="default"
        variant="secondary"
        className="shadow-premium text-xs sm:text-base whitespace-nowrap px-3 sm:px-8 h-10 sm:h-11"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="hidden sm:inline">Call Us Now</span>
        <span className="sm:hidden">Call Now</span>
      </Button>
    </div>
  );
};
