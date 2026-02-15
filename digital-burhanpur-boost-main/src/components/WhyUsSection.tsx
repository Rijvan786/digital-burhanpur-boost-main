import { MapPin, IndianRupee, HeadphonesIcon, Target } from "lucide-react";

const WhyUsSection = () => {
  const reasons = [
    {
      icon: MapPin,
      title: "We Work Locally",
      description: "We visit your shop, understand your business, and work with you personally. No online-only support.",
    },
    {
      icon: IndianRupee,
      title: "Affordable Pricing",
      description: "Prices made for small businesses. No hidden costs. Pay only for what you need.",
    },
    {
      icon: HeadphonesIcon,
      title: "Easy Support",
      description: "Call us anytime. We explain everything in simple Hindi/English. No confusing tech talk.",
    },
    {
      icon: Target,
      title: "Burhanpur Focus",
      description: "We know the local market. We help you reach customers in Burhanpur and nearby areas.",
    },
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 ">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Made for{" "}
              <span className="text-gradient">Burhanpur Businesses</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We understand local shops. We know what works for businesses in our area. 
              That's why we offer simple, effective digital solutions that actually help you grow.
            </p>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-3 bg-card rounded-xl px-5 py-3 shadow-soft border border-border/50">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <span className="text-2xl">🇮🇳</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">Local Business Initiative</p>
                <p className="text-sm text-muted-foreground">Supporting Burhanpur Entrepreneurs</p>
              </div>
            </div>
          </div>

          {/* Right - Reasons Grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {reasons.map((reason, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover:shadow-hover transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{reason.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
