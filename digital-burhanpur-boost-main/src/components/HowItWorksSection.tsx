import { Store, ClipboardList, Wrench, TrendingUp } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Store,
      step: "01",
      title: "We Visit Your Shop",
      description: "Our team comes to your shop to understand your business, products, and goals.",
    },
    {
      icon: ClipboardList,
      step: "02",
      title: "Collect Details",
      description: "We take photos, collect product info, and note down everything needed for your online presence.",
    },
    {
      icon: Wrench,
      step: "03",
      title: "Build Your Profile",
      description: "We create your website, Google profile, or whatever you need. You just approve it.",
    },
    {
      icon: TrendingUp,
      step: "04",
      title: "Get Customers",
      description: "Your business goes online and starts attracting new customers from the internet.",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 md:py-24 ">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple <span className="text-gradient">4-Step Process</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Getting your business online is easy. We do all the work - you just focus on your shop.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center group">
                {/* Step Number Badge */}
                <div className="relative inline-block mb-6">
                  <div className="w-20 h-20 rounded-2xl gradient-hero flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-9 h-9 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold shadow-md">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
