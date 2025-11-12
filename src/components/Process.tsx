import { Card } from "@/components/ui/card";
import { FileText, UserCheck, GraduationCap, Truck, TrendingUp } from "lucide-react";

export const Process = () => {
  const steps = [
    {
      icon: FileText,
      number: "01",
      title: "Submit Application",
      description: "Fill out the dealer inquiry form with your business details and territory information",
      timeline: "Day 1",
    },
    {
      icon: UserCheck,
      number: "02",
      title: "Evaluation & Agreement",
      description: "Our team reviews your application and discusses partnership terms and conditions",
      timeline: "Day 2-5",
    },
    {
      icon: GraduationCap,
      number: "03",
      title: "Onboarding & Training",
      description: "Comprehensive product training, marketing materials, and technical documentation provided",
      timeline: "Week 2",
    },
    {
      icon: Truck,
      number: "04",
      title: "Product Delivery",
      description: "First inventory shipment with marketing collateral and point-of-sale materials",
      timeline: "Week 3",
    },
    {
      icon: TrendingUp,
      number: "05",
      title: "Ongoing Support",
      description: "Continuous assistance with marketing, sales, technical support, and business growth",
      timeline: "Ongoing",
    },
  ];

  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How to <span className="text-primary">Become a Dealer</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A simple, transparent process to get you started in just a few weeks
            </p>
          </div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute left-0 right-0 top-20 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              {steps.map((step, index) => (
                <Card 
                  key={index} 
                  className="relative p-6 border-border/50 hover:shadow-premium transition-all duration-300 text-center group"
                >
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="absolute top-0 right-4 text-6xl font-bold text-primary/5 group-hover:text-primary/10 transition-colors">
                      {step.number}
                    </div>
                    <div className="mb-2">
                      <span className="inline-block px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary">
                        {step.timeline}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="mt-12 p-8 bg-card/50 border-primary/20">
            <h3 className="text-2xl font-bold mb-4 text-center">Common Requirements</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-primary">Business Prerequisites</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Registered business entity (proprietorship, partnership, or company)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>GST registration certificate</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Established distribution network or showroom space</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Financial capacity for initial inventory investment</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-primary">Partnership Terms</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Minimum order quantity varies by product category</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Credit facility available for qualified dealers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Flexible payment terms based on business relationship</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2" />
                    <span>Exclusive territory rights subject to performance targets</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
