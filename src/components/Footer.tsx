import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-primary mb-4">MORZZE</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Premium kitchen and bathroom solutions that blend impeccable design, innovation, and quality.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <span className="text-muted-foreground">
                    A-42, Phase-1, Naraina Industrial Area, New Delhi, 110012
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://www.morzze.com/" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/about" className="text-muted-foreground hover:text-primary transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/kitchen" className="text-muted-foreground hover:text-primary transition-colors">
                    Kitchen Products
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/bathroom" className="text-muted-foreground hover:text-primary transition-colors">
                    Bathroom Products
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/catalogue" className="text-muted-foreground hover:text-primary transition-colors">
                    Catalogue
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="https://www.morzze.com/support" className="text-muted-foreground hover:text-primary transition-colors">
                    Customer Support
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/contact" className="text-muted-foreground hover:text-primary transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/media" className="text-muted-foreground hover:text-primary transition-colors">
                    Media
                  </a>
                </li>
                <li>
                  <a href="https://www.morzze.com/videos" className="text-muted-foreground hover:text-primary transition-colors">
                    Videos
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Contact Us</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <a href="tel:1800110123" className="text-muted-foreground hover:text-primary transition-colors">
                    1800 110 123
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <a href="mailto:info@morzze.com" className="text-muted-foreground hover:text-primary transition-colors">
                    info@morzze.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Morzze. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
