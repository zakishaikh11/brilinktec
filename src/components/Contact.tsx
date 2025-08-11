import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/enhanced-button";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch for project inquiries",
      value: "hello@brilinktech.com",
      link: "mailto:hello@brilinktech.com"
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our experts directly",
      value: "+1 (555) 123-4567",
      link: "tel:+15551234567"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Our headquarters location",
      value: "San Francisco, CA",
      link: "#"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted");
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3 mb-6">
            <MessageSquare className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground-muted">Get In Touch</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Let's Start Your </span>
            <span className="text-gradient">Digital Journey</span>
          </h2>
          
          <p className="text-lg text-foreground-muted leading-relaxed">
            Ready to transform your business with cutting-edge technology? Our team of experts is here 
            to discuss your needs and create a customized solution that drives results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Connect With Our Experts
              </h3>
              <p className="text-foreground-muted leading-relaxed mb-8">
                Whether you need immediate support or want to explore future opportunities, 
                we're here to help you succeed with the right technology solutions.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="service-card p-6 rounded-xl group">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-foreground mb-2">
                          {info.title}
                        </h4>
                        <p className="text-foreground-muted text-sm mb-3">
                          {info.description}
                        </p>
                        <a
                          href={info.link}
                          className="text-primary hover:text-primary-glow font-medium transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Business Hours */}
            <div className="service-card p-6 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-xl">
                  <Clock className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    Business Hours
                  </h4>
                  <div className="space-y-1 text-foreground-muted text-sm">
                    <div>Monday - Friday: 9:00 AM - 6:00 PM PST</div>
                    <div>Emergency Support: 24/7 Available</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="service-card p-8 lg:p-10 rounded-2xl">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Send Us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  placeholder="Your Company"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                  Service Interest
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select a service</option>
                  <option value="cloud">Cloud Solutions</option>
                  <option value="automation">Automation & DevOps</option>
                  <option value="consultancy">IT Consultancy</option>
                  <option value="data">Data Management</option>
                  <option value="security">Security Solutions</option>
                  <option value="development">Custom Development</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <Button type="submit" variant="hero" className="w-full group">
                Send Message
                <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;