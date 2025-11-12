import { Button } from "@/components/ui/button";
import whatsappIcon from "@/assets/whatsapp.svg";

export const WhatsAppButton = () => {
  const handleWhatsApp = () => {
    window.open("https://wa.me/918750314000", "_blank");
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-24 sm:bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-premium p-0 border-0 cursor-pointer hover:scale-110 transition-transform"
    >
      <img src={whatsappIcon} alt="WhatsApp" className="w-full h-full rounded-full" />
    </button>
  );
};
