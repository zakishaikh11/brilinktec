import { Button } from "@/components/ui/enhanced-button";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";
import DarkVeil from './DarkVeil.jsx';
import { useState, useEffect } from 'react';
import CurvedLoop from './CurvedLoop.js';

const Hero = () => {
  const [textColorClass, setTextColorClass] = useState('text-cyan-400');
  
  useEffect(() => {
    const colorInterval = setInterval(() => {
      const colors = ['text-cyan-400', 'text-blue-400', 'text-purple-400', 'text-indigo-400'];
      setTextColorClass(colors[Math.floor(Math.random() * colors.length)]);
    }, 1000);
    
    return () => {
      clearInterval(colorInterval);
    };
  }, []);

  return (
    <section id="home" className="relative h-[160vh] flex items-center justify-center overflow-hidden">
      {/* DarkVeil Background */}
      <div className="absolute inset-0 w-full h-full">
        <DarkVeil 
          hueShift={0}
          noiseIntensity={0.03}
          scanlineIntensity={0.08}
          speed={0.4}
          scanlineFrequency={0.008}
          resolutionScale={1}
        />
      </div>
      
      {/* Additional overlay effects */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/50"></div>
      
      {/* Floating animated elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="floating-element floating-element-1"></div>
        <div className="floating-element floating-element-2"></div>
        <div className="floating-element floating-element-3"></div>
        <div className="floating-element floating-element-4"></div>
        <div className="floating-element floating-element-5"></div>
        <div className="floating-element floating-element-6"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 mb-8 animate-fade-in shadow-lg animate-pulse-slow">
            <Sparkles className={`h-4 w-4 ${textColorClass} transition-colors duration-1000 animate-spin-slow`} />
            <span className="text-sm font-medium text-white/90 animate-text-shimmer">
              Your Link To Brilliance
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up">
            <span className="text-white drop-shadow-lg">Where  </span>
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent drop-shadow-lg animate-gradient-x">Innovation </span>
            <span className="text-white drop-shadow-lg">Meets</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-600 bg-clip-text text-transparent drop-shadow-lg animate-gradient-x">Expertise</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/85 max-w-4xl mx-auto mb-10 leading-relaxed animate-slide-up drop-shadow-md">
            Founded by industry veterans with over a decade of experience, BrilinkTech delivers 
            brilliant, customized IT solutions that solve complex challenges and drive operational excellence.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 animate-slide-up">
            <Button variant="hero" size="xl" className="group">
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline_glow" size="xl">
              Discover Our Solutions
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center justify-center space-x-3 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 group shadow-lg">
              <Shield className="h-8 w-8 text-cyan-400 group-hover:text-cyan-300 transition-colors drop-shadow-sm" />
              <div className="text-left">
                <div className="text-2xl font-bold text-white drop-shadow-sm">10+</div>
                <div className="text-sm text-white/70">Years Experience</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 group shadow-lg">
              <Zap className="h-8 w-8 text-blue-400 group-hover:text-blue-300 transition-colors drop-shadow-sm" />
              <div className="text-left">
                <div className="text-2xl font-bold text-white drop-shadow-sm">100%</div>
                <div className="text-sm text-white/70">Custom Solutions</div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-3 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300 group shadow-lg">
              <Sparkles className="h-8 w-8 text-purple-400 group-hover:text-purple-300 transition-colors drop-shadow-sm" />
              <div className="text-left">
                <div className="text-2xl font-bold text-white drop-shadow-sm">24/7</div>
                <div className="text-sm text-white/70">Dedicated Support</div>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* CurvedLoop positioned below cards with responsive positioning */}
      <div className="absolute top-[780px] sm:top-[350px] md:top-[450px] lg:top-[500px] xl:top-[480px] left-0 right-0 z-20 pointer-events-none">
        <CurvedLoop marqueeText="YOUR ✦ LINK ✦ TO ✦ BRILLIANCE ✦" className="w-full h-14" />
      </div>

    </section>
  );
};

export default Hero;