import { Hero } from "@/components/Hero";
import { Opportunity } from "@/components/Opportunity";
import { About } from "@/components/About";
import { Products } from "@/components/Products";
import { Benefits } from "@/components/Benefits";
import { Process } from "@/components/Process";
import { ApplicationForm } from "@/components/ApplicationForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { PopupForm } from "@/components/PopupForm";
import { StickyButtons } from "@/components/StickyButtons";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Opportunity />
      <About />
      <Products />
      <Benefits />
      <Process />
      <ApplicationForm />
      <FAQ />
      <Footer />
      <PopupForm />
      <StickyButtons />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
