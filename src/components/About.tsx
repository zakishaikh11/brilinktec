import { Target, Users, Award, TrendingUp, CheckCircle, Lightbulb, Zap, Shield, Heart } from "lucide-react";
import LightRays from "./LightRays";
import GlareHover from "./GlareHover";

const About = () => {
  const coreValues = [
    {
      icon: Lightbulb,
      title: "Innovation First",
      description: "We thrive on solving complex IT challenges with cutting-edge solutions that push boundaries and unlock new potential."
    },
    {
      icon: Zap,
      title: "Excellence in Execution",
      description: "Our decade-plus experience in multinational companies ensures we deliver results where success is non-negotiable."
    },
    {
      icon: Shield,
      title: "Trust & Reliability",
      description: "We build lasting partnerships founded on mutual trust, transparency, and shared success with every client."
    },
    {
      icon: Heart,
      title: "Client-Centric Approach",
      description: "Your business needs come first. We craft customized strategies tailored to your unique challenges and goals."
    }
  ];

  const expertiseAreas = [
    "IT Consultancy & Strategy",
    "Cloud Solutions & Migration",
    "Advanced Automation",
    "OSS & BSS Application Support",
    "Oracle Fusion Middleware",
    "Identity & Access Management",
    "Order & Service Management",
    "WebLogic Administration"
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative bg-black overflow-hidden">
      {/* Light Rays Background */}
      <div className="absolute inset-0 z-0">
        <LightRays
    raysOrigin="top-center"
    raysColor="#ffffff"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
      </div>
      
      {/* Floating animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="floating-element floating-element-1"></div>
        <div className="floating-element floating-element-2"></div>
        <div className="floating-element floating-element-3"></div>
        <div className="floating-element floating-element-4"></div>
        <div className="floating-element floating-element-5"></div>
        <div className="floating-element floating-element-6"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-border rounded-full px-6 py-3 mb-6">
            <Target className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground-muted">About BrilinkTech</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Your Link To </span>
            <span className="text-gradient">Brilliance</span>
          </h2>
          
          <p className="text-xl text-foreground-muted leading-relaxed max-w-3xl mx-auto">
            Founded in September 2024 by seasoned IT professionals with over a decade of experience in multinational corporations, 
            BrilinkTech brings enterprise-grade expertise to businesses of all sizes.
          </p>
        </div>

        {/* Main Content - Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start mb-20">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Founding Story */}
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                Born from Experience, Built for Excellence
              </h3>
              
              <p className="text-foreground-muted leading-relaxed">
                BrilinkTech was born out of a shared vision among seasoned IT professionals who recognized a gap in the market 
                for high-quality, affordable IT services. After spending over a decade working in leading multinational corporations, 
                our founders witnessed firsthand the challenges businesses face when it comes to accessing reliable, cost-effective 
                technology solutions.
              </p>
              
              <p className="text-foreground-muted leading-relaxed">
                In an industry often dominated by large players with high costs and rigid structures, our founders wanted to create 
                a company that could offer the same level of expertise and innovation but with a more personalized, flexible, and 
                affordable approach.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                Our Mission & Vision
              </h3>
              
              <p className="text-foreground-muted leading-relaxed">
                We are committed to democratizing access to top-tier IT services, bringing the skills and knowledge acquired from 
                years in the corporate world to businesses that need it most. Our motivation is simple: to bridge the gap between 
                high-quality IT services and affordability.
              </p>
              
              <p className="text-foreground-muted leading-relaxed">
                At BrilinkTech, we don't just provide services—we deliver excellence that transforms the way you work. 
                We thrive on solving complex problems and delivering technological brilliance that transforms your business.
              </p>
            </div>

            {/* Core Values */}
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                Our Core Values
              </h3>
              
              <div className="grid gap-4">
                {coreValues.map((value, index) => {
                  const IconComponent = value.icon;
                  return (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                        <p className="text-sm text-foreground-muted leading-relaxed">{value.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Image Space */}
          <div className="relative">
            <div className="w-full h-[600px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-2xl border border-border/50 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-12 w-12 text-primary" />
                </div>
                <p className="text-foreground-muted text-sm">
                  Your Image Space
                </p>
                <p className="text-foreground-muted text-xs mt-2">
                  Add your company image, team photo, or<br />
                  relevant visual content here
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expertise Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Enterprise-Grade Expertise
            </h3>
            <p className="text-lg text-foreground-muted max-w-3xl mx-auto">
              Our team brings deep expertise in managing and optimizing complex telecom and enterprise applications, 
              ensuring your critical systems run smoothly, efficiently, and without interruption.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {expertiseAreas.map((area, index) => (
              <GlareHover
                key={index}
                width="100%"
                height="auto"
                background="#1a1a2e"
                borderRadius="12px"
                borderColor="#2d2d44"
                glareColor="#ffffff"
                glareOpacity={0.4}
                glareSize={200}
                transitionDuration={400}
                className="p-4 service-card rounded-xl text-center hover:bg-[#1f1f3a] transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <p className="text-sm font-medium text-foreground">{area}</p>
              </GlareHover>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <GlareHover
            width="100%"
            height="auto"
            background="#1a1a2e"
            borderRadius="16px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.4}
            className="service-card p-8 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="h-8 w-8 text-primary" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-4">Proven Track Record</h4>
            <p className="text-foreground-muted">
              Our founders have consistently delivered top-tier solutions in roles where success was non-negotiable, 
              now bringing that same excellence to your business.
            </p>
          </GlareHover>
          
          <GlareHover
            width="100%"
            height="auto"
            background="#1a1a2e"
            borderRadius="16px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.4}
            className="service-card p-8 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-4">Seasoned Professionals</h4>
            <p className="text-foreground-muted">
              Over a decade of experience in multinational companies, managing complex IT infrastructures 
              and implementing large-scale solutions across various sectors.
            </p>
          </GlareHover>
          
          <GlareHover
            width="100%"
            height="auto"
            background="#1a1a2e"
            borderRadius="16px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.4}
            className="service-card p-8 rounded-2xl text-center"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <TrendingUp className="h-8 w-8 text-primary" />
            </div>
            <h4 className="text-xl font-bold text-foreground mb-4">Future-Ready Solutions</h4>
            <p className="text-foreground-muted">
              We don't just solve problems—we create future-proof solutions that help your business 
              grow and stay competitive in an ever-evolving digital landscape.
            </p>
          </GlareHover>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <GlareHover
            width="100%"
            height="auto"
            background="#1a1a2e"
            borderRadius="16px"
            borderColor="transparent"
            glareColor="#ffffff"
            glareOpacity={0.4}
            className="service-card p-12 rounded-2xl max-w-4xl mx-auto"
          >
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Ready to Experience Brilliance?
            </h3>
            <p className="text-lg text-foreground-muted mb-8 max-w-2xl mx-auto">
              Let us be your link to brilliance, where experience meets innovation, and your business is poised for success. 
              Partner with BrilinkTech for solutions that are not just smart—they're exceptional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors">
                Get Started Today
              </button>
              <button className="px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:bg-card/50 transition-colors">
                Learn More
              </button>
            </div>
          </GlareHover>
        </div>
      </div>
    </section>
  );
};

export default About;