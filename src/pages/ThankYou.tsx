import { useEffect } from "react";
import { CheckCircle2, ArrowLeft, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 md:p-12 text-center border-primary/20 shadow-xl">
        <div className="mb-6 flex justify-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-in zoom-in duration-500">
            <CheckCircle2 className="w-12 h-12 text-primary animate-in zoom-in duration-700 delay-200" />
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
          Thank You for Your Application!
        </h1>

        <p className="text-lg text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500">
          We've received your dealer application and are excited about the possibility of working together.
        </p>

        <Card className="p-6 bg-primary/5 border-primary/20 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-700">
          <h2 className="text-xl font-semibold mb-4 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            What Happens Next?
          </h2>
          <ul className="space-y-3 text-left text-muted-foreground">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                1
              </div>
              <span>Our partnership team will review your application within 24-48 hours</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                2
              </div>
              <span>We'll reach out via email or phone to schedule a discovery call</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                3
              </div>
              <span>Discuss territory availability, pricing, and partnership terms</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-sm font-bold mt-0.5">
                4
              </div>
              <span>Begin the onboarding process and start your dealer journey</span>
            </li>
          </ul>
        </Card>

        <div className="grid md:grid-cols-2 gap-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-1000">
          <Card className="p-4 border-border/50">
            <Mail className="w-6 h-6 text-primary mb-2 mx-auto" />
            <p className="text-sm font-medium mb-1">Check Your Email</p>
            <p className="text-xs text-muted-foreground">
              We've sent a confirmation to your email address
            </p>
          </Card>
          <Card className="p-4 border-border/50">
            <Phone className="w-6 h-6 text-primary mb-2 mx-auto" />
            <p className="text-sm font-medium mb-1">Expect Our Call</p>
            <p className="text-xs text-muted-foreground">
              Our team will contact you within 48 hours
            </p>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-500 delay-1000">
          <Button 
            size="lg" 
            onClick={() => navigate("/")}
            className="shadow-premium"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            Back to Home
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={() => window.open("https://www.morzze.com/", "_blank")}
            className="shadow-premium"
          >
            Visit Our Website
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Application ID: #{Math.random().toString(36).substring(2, 9).toUpperCase()}
        </p>
      </Card>
    </div>
  );
};

export default ThankYou;
