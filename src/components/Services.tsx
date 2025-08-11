import { Cloud, Cog, Users, Database, Shield, Code2 } from "lucide-react";
import CircularGallery from './CircularGallery.jsx';
import Threads from './Threads';

const Services = () => {
  const services = [
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Comprehensive cloud migration, optimization, and management services for various cloud platforms.",
      features: ["Cloud Migration", "Infrastructure as Code", "Cost Optimization", "Multi-Cloud Strategy"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"
    },
    {
      icon: Cog,
      title: "Automation And Devops",
      description: "Streamline your operations with intelligent automation, CI/CD pipelines, and modern DevOps practices.",
      features: ["Process Automation", "CI/CD Pipelines",, "Infrastructure Automation", "Monitoring And Alerts"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"  
    },
    {
      icon: Users,
      title: "IT Consultancy",
      description: "Strategic technology consulting to align your IT infrastructure with business objectives and drive growth.",
      features: ["Technology Strategy", "Digital Transformation", "Architecture Review", "Best Practices"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"  
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Robust data solutions including database optimization, analytics platforms, and data governance frameworks.",
      features: ["Database Optimization", "Data Analytics", "Data Governance", "Business Intelligence"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"
    },
    {
      icon: Shield,
      title: "Security Solutions",
      description: "Comprehensive cybersecurity services to protect your infrastructure and ensure compliance with standards.",
      features: ["Security Audits", "Compliance Management", "Threat Detection", "Incident Response"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"  
    },
    {
      icon: Code2,
      title: "Custom Development",
      description: "Tailored software solutions and enterprise applications designed to meet your specific business needs.",
      features: ["Custom Applications", "API Development", "Legacy Modernization", "Integration Services"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"  
    },
    {
      icon: Code2,
      title: "Custom Development",
      description: "Tailored software solutions and enterprise applications designed to meet your specific business needs.",
      features: ["Custom Applications", "API Development", "Legacy Modernization", "Integration Services"],
      // ADDED: Background image for the card
      backgroundImage: "/services-bg.png"  
    }
  ];

  return (
    <section id="services" className="py-20 lg:py-32 relative bg-black overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.05] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
      
      {/* Floating animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element floating-element-1"></div>
        <div className="floating-element floating-element-2"></div>
        <div className="floating-element floating-element-3"></div>
        <div className="floating-element floating-element-4"></div>
        <div className="floating-element floating-element-5"></div>
        <div className="floating-element floating-element-6"></div>
      </div>
      
      <div className="container mx-auto px-0 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div style={{ 
            position: 'absolute', 
            top: '-300px', 
            left: '-50%', 
            right: '-50%', 
            bottom: '-100px', 
            zIndex: -1 
          }}>
            <Threads
              color={[0.5, 0.3, 1.0]}
              amplitude={1}
              distance={0}
              enableMouseInteraction={true}
            />
          </div>
          
          <div className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-6">
            <Cog className="h-4 w-4 text-blue-400" />
            <span className="text-sm font-medium text-gray-300">Our Services</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
            Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">IT Solutions</span>
          </h2>
          
          <p className="text-lg text-gray-400 leading-relaxed">
            From cloud infrastructure to custom development, we provide end-to-end technology solutions 
            that empower your business to thrive in the digital age.
          </p>
        </div>
        <div style={{ height: '650px', position: 'relative', marginTop: '-2rem' }}>
          <CircularGallery 
            items={services} 
            bend={4} 
            borderRadius={0.08} 
            scrollEase={0.03}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;