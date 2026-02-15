import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rajesh Sharma",
      business: "Sharma Electronics",
      text: "Digital Burhanpur created a beautiful website for my electronics shop. Now customers find me on Google and call for products. Very happy with their service!",
      rating: 5,
    },
    {
      name: "Priya Gupta",
      business: "Gupta Fashion House",
      text: "They set up my Google Business Profile and WhatsApp button. Getting 10-15 new customer calls every week now. Best decision for my clothing shop!",
      rating: 5,
    },
    {
      name: "Mohammad Hussain",
      business: "Hussain Mobile Center",
      text: "The team visited my shop, took photos, and created everything. I didn't have to do anything. Now my mobile shop appears on top when people search!",
      rating: 5,
    },
  ];

  return (
    <section className="py-16 md:py-24 ">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real shop owners from Burhanpur sharing their experience with Digital Burhanpur.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50 hover:shadow-hover transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Quote className="w-5 h-5 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
