import { Award, Factory, Sparkles, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import manufacturingImage from "@/assets/about-morzze.png";
import { DistributorCTA } from "./DistributorCTA";

export const About = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Minimalist Design",
      description: "Contemporary aesthetics that complement any interior",
    },
    {
      icon: Shield,
      title: "Unmatched Quality",
      description: "Premium materials and rigorous quality control",
    },
    {
      icon: Award,
      title: "Premium Finishes",
      description: "Multiple color options and luxury aesthetic",
    },
    {
      icon: Factory,
      title: "In-house Manufacturing",
      description: "State-of-the-art facility ensuring consistent supply",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-primary">Morzze</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Delivering premium kitchen and bathroom solutions that blend impeccable design, innovation, and quality
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src={manufacturingImage} 
                alt="Morzze Manufacturing Facility" 
                className="rounded-lg shadow-card w-full"
                loading="lazy"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-4">Why Choose Morzze?</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  With over 15 years of excellence in the industry, Morzze has established itself as a trusted name in premium kitchen and bathroom fixtures. Our in-house manufacturing ensures quality control, faster delivery, and competitive pricing for our distribution partners.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-semibold">ISO Certified Manufacturing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-semibold">200+ Premium Product Variants</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-semibold">Pan-India Distribution Network</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-semibold">Comprehensive Warranty & Support</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-premium transition-all duration-300 border-border/50">
                <feature.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
          <DistributorCTA text="Become an Official Morzze Dealer" />
        </div>
      </div>
    </section>
  );
};
