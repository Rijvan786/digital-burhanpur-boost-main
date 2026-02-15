import { Globe, MapPin, ShoppingBag, MessageCircle, Megaphone, Search } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: "Business Website",
      description: "Professional website for your shop that works on mobile and computer. Show your products and services online.",
      color: "from-primary to-primary/80",
    },
    {
      icon: MapPin,
      title: "Google Business Profile",
      description: "Get your business on Google Maps. Customers can find you easily when they search online.",
      color: "from-secondary to-secondary/80",
    },
    {
      icon: ShoppingBag,
      title: "Online Shop Listing",
      description: "List your products online so customers can see what you sell before visiting your shop.",
      color: "from-accent to-accent/80",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Integration",
      description: "Add WhatsApp button to your website. Customers can directly message you for orders.",
      color: "from-[hsl(142_70%_45%)] to-[hsl(142_60%_40%)]",
    },
    {
      icon: Megaphone,
      title: "Product Promotion",
      description: "We help you promote your offers and new products to reach more customers in Burhanpur.",
      color: "from-primary to-secondary",
    },
    {
      icon: Search,
      title: "Local SEO",
      description: "Make your business appear when people search for shops like yours in Burhanpur area.",
      color: "from-secondary to-primary",
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 ">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to{""}
            <span className="text-gradient">Grow Online</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Simple digital solutions made for local Burhanpur businesses. No complicated tech - just results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-6 md:p-8 shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border/50"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
