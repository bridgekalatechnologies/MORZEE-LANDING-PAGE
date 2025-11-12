import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface DistributorCTAProps {
  text?: string;
}

export const DistributorCTA = ({ text = "Become a Dealer" }: DistributorCTAProps) => {
  const scrollToForm = () => {
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex justify-center py-8">
      <Button 
        size="lg" 
        onClick={scrollToForm}
        className="shadow-premium text-lg px-8 animate-float"
      >
        {text}
        <ArrowRight className="ml-2 w-5 h-5" />
      </Button>
    </div>
  );
};
