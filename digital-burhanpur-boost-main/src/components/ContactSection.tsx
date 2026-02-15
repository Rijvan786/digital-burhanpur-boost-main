import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    business: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Message Sent! ✓",
      description: "We will contact you within 24 hours.",
    });

    setFormData({ name: "", phone: "  ", business: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 98765 43210",
      action: () => window.open("https://wa.me/919876543210?text=Hello! I want to know about Digital Burhanpur services.", "_blank"),
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 98765 43210",
      action: () => window.open("tel:+919876543210"),
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Burhanpur, Madhya Pradesh",
      action: null,
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 ">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Contact Info */}
          <div>
            <span className="inline-block text-primary font-semibold text-sm uppercase tracking-wider mb-3">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to <span className="text-gradient">Go Digital?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contact us today and let's discuss how we can help your business grow online. 
              Free consultation for all Burhanpur businesses!
            </p>

            {/* Contact Cards */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  onClick={info.action || undefined}
                  className={`flex items-center gap-4 bg-card rounded-xl p-4 shadow-soft border border-border/50 ${
                    info.action ? "cursor-pointer hover:shadow-hover transition-all duration-300" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{info.label}</p>
                    <p className="font-semibold text-foreground">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <Button
              variant="whatsapp"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => window.open("https://wa.me/919876543210?text=Hello! I want to know about Digital Burhanpur services.", "_blank")}
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp Now
            </Button>
          </div>

          {/* Right - Contact Form */}
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-card border border-border/50">
            <h3 className="text-xl font-bold text-foreground mb-6">
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Your Name *
                </label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <Input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Business Name
                </label>
                <Input
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  placeholder="Your shop/business name"
                  className="h-12"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you need help with..."
                  rows={4}
                />
              </div>

              <Button
                type="submit"
                variant="hero"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </Button>
            </form>

            {/* Trust Note */}
            <div className="flex items-center gap-2 mt-6 text-sm text-muted-foreground">
              <CheckCircle className="w-4 h-4 text-secondary" />
              <span>We reply within 24 hours. Your data is safe with us.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
