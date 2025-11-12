import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { X } from "lucide-react";

export const PopupForm = () => {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    experience: "",
    message: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const makeWebhookUrl = "https://hook.us2.make.com/88vumux7dugyaj6g9gklu48n3hqh23ci";
      
      await fetch(makeWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          state: formData.state,
          experience: formData.experience,
          message: formData.message,
        }),
      });

      const { error } = await supabase.from("distributor_applications").insert([
        {
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          city: formData.city,
          state: formData.state,
          years_in_business: formData.experience,
          business_type: "",
          message: formData.message,
        },
      ]);

      if (error) throw error;

      setOpen(false);
      navigate("/thank-you");
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            Become a <span className="text-primary">Dealer</span>
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Input
              name="name"
              placeholder="Full Name *"
              required
              value={formData.name}
              onChange={handleChange}
            />
            <Input
              name="company"
              placeholder="Company Name *"
              required
              value={formData.company}
              onChange={handleChange}
            />
            <Input
              name="email"
              type="email"
              placeholder="Email Address *"
              required
              value={formData.email}
              onChange={handleChange}
            />
            <Input
              name="phone"
              type="tel"
              placeholder="Phone Number *"
              required
              value={formData.phone}
              onChange={handleChange}
            />
            <Input
              name="city"
              placeholder="City *"
              required
              value={formData.city}
              onChange={handleChange}
            />
            <Input
              name="state"
              placeholder="State *"
              required
              value={formData.state}
              onChange={handleChange}
            />
          </div>
          <Input
            name="experience"
            placeholder="Years in Business"
            value={formData.experience}
            onChange={handleChange}
          />
          <Textarea
            name="message"
            placeholder="Tell us about your business and why you'd like to partner with Morzze"
            className="min-h-[100px]"
            value={formData.message}
            onChange={handleChange}
          />
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
