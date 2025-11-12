import { Card } from "@/components/ui/card";
import { TrendingUp, MapPin, Megaphone, GraduationCap, Truck, Shield } from "lucide-react";
import { DistributorCTA } from "./DistributorCTA";

export const Benefits = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "High Profit Margins",
      description: "Earn competitive margins on every sale with attractive pricing structure",
    },
    {
      icon: MapPin,
      title: "Exclusive Territory",
      description: "Protected distribution area to avoid market overlap and ensure growth",
    },
    {
      icon: Megaphone,
      title: "Marketing Support",
      description: "Banners, brochures, digital assets, and promotional campaign assistance",
    },
    {
      icon: GraduationCap,
      title: "Product Training",
      description: "Comprehensive onboarding and ongoing technical training programs",
    },
    {
      icon: Truck,
      title: "Reliable Supply Chain",
      description: "In-house manufacturing ensures faster lead times and consistent availability",
    },
    {
      icon: Shield,
      title: "Warranty & After-sales",
      description: "Backed by Morzze's comprehensive warranty and customer service support",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Dealer <span className="text-primary">Benefits</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join our network and unlock a complete ecosystem of support designed for your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card 
                key={index} 
                className="p-6 border-border/50 hover:border-primary/30 hover:shadow-premium transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <benefit.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-12 p-8 bg-gradient-primary border-0">
            <div className="text-center text-primary-foreground">
              <h3 className="text-3xl font-bold mb-4">Ready to Grow Your Business?</h3>
              <p className="text-lg mb-6 opacity-90">
                Join 500+ successful dealers who trust Morzze for their premium product needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="flex items-center justify-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold">30-40% Average Margins</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold">5-Year Warranty Support</span>
                </div>
              </div>
            </div>
          </Card>
          <DistributorCTA text="Join as a Morzze Dealer" />
        </div>
      </div>
    </section>
  );
};
