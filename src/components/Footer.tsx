import { Code2, Mail, Phone, MapPin, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    "Cloud Solutions",
    "Automation & DevOps",
    "IT Consultancy", 
    "Data Management",
    "Security Solutions",
    "Custom Development"
  ];

  const company = [
    "About Us",
    "Our Team",
    "Careers",
    "News & Updates",
    "Case Studies",
    "Partner Program"
  ];

  const resources = [
    "Documentation",
    "API Reference",
    "Support Center",
    "Community",
    "Blog",
    "Whitepapers"
  ];

  return (
    <footer className="bg-background-secondary border-t border-border">
      <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <Code2 className="h-8 w-8 text-primary" />
                <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-sm animate-glow"></div>
              </div>
              <span className="text-xl font-bold text-gradient">
                BrilinkTech
              </span>
            </div>
            
            <p className="text-foreground-muted mb-6 leading-relaxed">
              Empowering businesses with cutting-edge technology solutions that drive 
              digital transformation and operational excellence.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-foreground-muted">
                <Mail className="h-4 w-4 text-primary" />
                <span>hello@brilinktech.com</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-foreground-muted">
                <Phone className="h-4 w-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-foreground-muted">
                <MapPin className="h-4 w-4 text-primary" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">Company</h3>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-foreground-muted hover:text-primary transition-colors duration-300 text-sm"
                  >
                    {resource}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="service-card p-8 rounded-2xl mb-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Stay Updated with Latest Tech Insights
            </h3>
            <p className="text-foreground-muted mb-6">
              Get exclusive insights, industry trends, and expert tips delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground-muted focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
              />
              <button className="btn-primary px-6 py-3 rounded-lg font-medium whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border">
          {/* Copyright */}
          <div className="text-sm text-foreground-muted mb-4 md:mb-0">
            © {currentYear} BrilinkTech Pvt. Ltd. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="text-foreground-muted hover:text-primary transition-colors duration-300"
              aria-label="Follow us on Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-foreground-muted hover:text-primary transition-colors duration-300"
              aria-label="Connect on LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a 
              href="#" 
              className="text-foreground-muted hover:text-primary transition-colors duration-300"
              aria-label="View our GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <a 
              href="#" 
              className="text-sm text-foreground-muted hover:text-primary transition-colors duration-300"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-sm text-foreground-muted hover:text-primary transition-colors duration-300"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;