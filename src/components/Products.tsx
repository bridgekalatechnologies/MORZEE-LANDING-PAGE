import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import sinkImage from "@/assets/products/sink.png";
import faucetImage from "@/assets/products/faucet.png";
import basinImage from "@/assets/products/basin.jpg";

export const Products = () => {
  const products = [
    {
      title: "Kitchen Sinks",
      description: "Premium stainless steel and granite sinks in various sizes and finishes",
      features: ["Multiple bowl configurations", "Scratch-resistant", "Premium finishes"],
      image: sinkImage,
    },
    {
      title: "Kitchen & Bath Faucets",
      description: "Elegant faucets with superior finish and long-lasting performance",
      features: ["Air Tap technology", "Chrome & matte finishes", "Water-efficient designs"],
      image: faucetImage,
    },
    {
      title: "Bathroom Basins",
      description: "Contemporary granite and ceramic basins for modern bathrooms",
      features: ["Designer styles", "Easy maintenance", "Durable materials"],
      image: basinImage,
    },
  ];

  const additionalCategories = [
    "Food Waste Disposers",
    "Towel Warmers",
    "Floor Drainers",
    "Kitchen Accessories",
    "Bathroom Accessories",
  ];

  return (
    <section id="products" className="py-20 bg-gradient-dark">
      <div className="container px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-primary">Product Range</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A comprehensive portfolio of premium kitchen and bathroom fixtures designed for modern living
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {products.map((product, index) => (
              <Card key={index} className="overflow-hidden border-border/50 hover:shadow-premium transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 border-primary/20 bg-card/50">
            <h3 className="text-2xl font-bold mb-4 text-center">Additional Product Categories</h3>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {additionalCategories.map((category, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium"
                >
                  {category}
                </span>
              ))}
            </div>
            <div className="text-center">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary/30"
                asChild
              >
                <a href="/catelogue.pdf" download="Morzze-Catalogue.pdf">
                  Download Complete Catalogue
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
