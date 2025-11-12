import { TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

export const Opportunity = () => {
  const marketChallenges = [
    "Difficulty sourcing reliable, high-quality products",
    "Long delivery times & broken supply chains",
    "Limited access to innovative, premium products",
    "Inconsistent product quality and standards",
  ];

  const morzzeAdvantages = [
    {
      title: "In-house Manufacturing",
      description: "Complete control on quality and lead times",
    },
    {
      title: "Broad Product Portfolio",
      description: "Sinks, basins, faucets, disposers & more",
    },
    {
      title: "Attractive Margins",
      description: "Competitive pricing with healthy profit margins",
    },
    {
      title: "Complete Support",
      description: "Marketing, training & after-sales assistance",
    },
  ];

  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-4">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Market Opportunity</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The Premium Kitchen & Bath Market is Booming
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Rising demand in residential and commercial sectors creates unprecedented opportunities for dealers
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8 border-destructive/20 bg-destructive/5">
              <div className="flex items-start gap-4 mb-6">
                <AlertCircle className="w-8 h-8 text-destructive flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Market Challenges</h3>
                  <p className="text-muted-foreground">Common pain points for local dealers</p>
                </div>
              </div>
              <ul className="space-y-3">
                {marketChallenges.map((challenge, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-destructive flex-shrink-0 mt-2" />
                    <span className="text-foreground/90">{challenge}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8 border-primary/20 bg-primary/5">
              <div className="flex items-start gap-4 mb-6">
                <CheckCircle2 className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Morzze Solution</h3>
                  <p className="text-muted-foreground">Why partnering with Morzze is your competitive advantage</p>
                </div>
              </div>
              <div className="space-y-4">
                {morzzeAdvantages.map((advantage, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-foreground">{advantage.title}</div>
                      <div className="text-sm text-muted-foreground">{advantage.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
