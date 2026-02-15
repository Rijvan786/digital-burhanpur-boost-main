import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, CheckCircle } from "lucide-react";

const HeroSection = () => {
  const benefits = [
    "Get More Customers",
    "Build Trust Online",
    "Increase Your Sales",
  ];

  return (
    <section className="relative min-h-screen flex items-center  overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan- rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto pt-24 pb-16 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-up">
            <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-white/90">Local Business Support Initiative</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Helping Burhanpur Businesses{" "}
            <span className="relative">
              Go Digital
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                <path  />
              </svg>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/85 mb-8 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: "0.2s" }}>
            Websites, online visibility & digital growth for local shops. 
            We help you get more customers and build trust in the market.
          </p>

          {/* Benefits */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-up" style={{ animationDelay: "0.3s" }}>
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2"
              >
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span className="text-sm font-medium text-white">{benefit}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Button
              variant="hero"
              size="xl"
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get Your Business Online
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              onClick={() => window.open("https://wa.me/919876543210?text=Hello! I want to know about Digital Burhanpur services.", "_blank")}
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </Button>
          </div>

          {/* Trust indicator */}
          <p className="mt-10 text-white/60 text-sm animate-fade-up" style={{ animationDelay: "0.5s" }}>
            🏪 Trusted by 50+ local businesses in Burhanpur
          </p>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        
      </div>
    </section>
  );
};

export default HeroSection;
