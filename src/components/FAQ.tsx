import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "What is the minimum order quantity (MOQ)?",
      answer: "MOQ varies by product category. Typically, kitchen sinks require 50-100 units minimum, faucets 100-200 units, and accessories 200-500 units. Exact requirements will be shared during partnership discussions based on your territory and business size.",
    },
    {
      question: "Do you offer exclusive territories?",
      answer: "Yes, we provide exclusive distribution rights for specific territories. Territory assignment is based on market potential, your business capacity, and commitment to performance targets. We ensure no overlap to protect your investment and market share.",
    },
    {
      question: "What are the payment terms and credit facility options?",
      answer: "We offer flexible payment terms including advance payment discounts, credit facilities for qualified dealers (30-45 days), and special financing options for first-time orders. Terms are customized based on business credentials and relationship history.",
    },
    {
      question: "How are products delivered and what about logistics?",
      answer: "We handle end-to-end logistics from our manufacturing facility to your location. Delivery timelines are 7-15 days for most regions. We also provide packaging, loading assistance, and insurance options for transit. Transportation costs are shared or absorbed based on order value.",
    },
    {
      question: "What warranty and support do you provide?",
      answer: "All Morzze products come with a comprehensive 5-year warranty against manufacturing defects. We provide technical support, replacement parts, after-sales service training, and a dedicated dealer helpline for quick resolution of customer issues.",
    },
    {
      question: "Can products be customized with different colors or finishes?",
      answer: "Yes, we offer multiple finish options including chrome, matte black, brushed nickel, gold, and custom colors for bulk orders. Customization availability depends on the product line and order quantity. Our team will share the full customization catalogue during onboarding.",
    },
    {
      question: "What marketing support does Morzze provide?",
      answer: "We provide comprehensive marketing support including point-of-sale materials (brochures, banners, displays), digital marketing assets (images, videos, social media content), co-branded advertising support, product samples for demonstrations, and seasonal promotional campaigns.",
    },
    {
      question: "How long does the dealer application process take?",
      answer: "The entire process typically takes 2-3 weeks from application to first order delivery. Initial application review is done within 48 hours, followed by evaluation calls, agreement finalization (3-5 days), training (1 week), and first inventory setup.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Find answers to common questions about becoming a Morzze dealer
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border/50 rounded-lg px-6 bg-card/30"
              >
                <AccordionTrigger className="text-left hover:text-primary hover:no-underline">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Still have questions? We're here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:info@morzze.com" 
                className="text-primary hover:underline font-medium"
              >
                info@morzze.com
              </a>
              <span className="text-muted-foreground hidden sm:inline">|</span>
              <a 
                href="tel:1800110123" 
                className="text-primary hover:underline font-medium"
              >
                1800 110 123 (Toll Free)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
