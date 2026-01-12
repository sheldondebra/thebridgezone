import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import founderImage from '@/assets/founder-hero.png';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.2);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Refined Background with Warm Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(30,25%,96%)] via-[hsl(35,30%,94%)] to-[hsl(40,20%,90%)]" />
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 kente-pattern opacity-[0.03]" />
      
      {/* Warm Accent Glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-primary/3 to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 xl:px-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-screen py-24 lg:py-0">
          
          {/* Text Content - Left Side */}
          <div className="lg:col-span-6 xl:col-span-5 order-2 lg:order-1 text-center lg:text-left">
            {/* Tagline */}
            <p 
              className="font-montserrat text-xs md:text-sm uppercase tracking-[0.25em] text-primary/80 mb-6 opacity-0 animate-fade-in-up font-medium"
              style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
            >
              All Roads Lead To Ghana
            </p>

            {/* Main Headline */}
            <h1 
              className="font-playfair text-[2.5rem] sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold text-foreground leading-[1.1] mb-6 opacity-0 animate-fade-in-up tracking-[-0.02em]"
              style={{ animationDelay: '350ms', animationFillMode: 'forwards' }}
            >
              Reconnecting Continents,{' '}
              <span className="text-primary relative">
                Uniting Communities
                <svg className="absolute -bottom-2 left-0 w-full h-2 text-primary/30" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0 7 Q50 0 100 4 T200 3" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              className="font-montserrat text-base md:text-lg text-muted-foreground/90 max-w-md mx-auto lg:mx-0 mb-10 leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
            >
              Rediscover your heritage. Empower communities. 
              <span className="block mt-1">Join a global family building bridges across continents.</span>
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '650ms', animationFillMode: 'forwards' }}
            >
              <Button 
                variant="gold" 
                size="xl" 
                className="min-w-[160px] shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                asChild
              >
                <a href="#involved">Get Involved</a>
              </Button>
              <Button 
                variant="ghost" 
                size="xl" 
                className="text-foreground/70 hover:text-foreground hover:bg-foreground/5 min-w-[140px]"
                asChild
              >
                <a href="#about">Learn More</a>
              </Button>
            </div>

            {/* Ghana Flag Accent */}
            <div 
              className="mt-12 flex justify-center lg:justify-start gap-1 opacity-0 animate-fade-in"
              style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
            >
              <div className="w-8 h-0.5 bg-ghana-red rounded-full" />
              <div className="w-8 h-0.5 bg-ghana-gold rounded-full" />
              <div className="w-8 h-0.5 bg-ghana-green rounded-full" />
            </div>
          </div>

          {/* Founder Image - Right Side */}
          <div 
            className="lg:col-span-6 xl:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end opacity-0 animate-fade-in-up"
            style={{ animationDelay: '250ms', animationFillMode: 'forwards' }}
          >
            <div 
              className="relative"
              style={{ transform: `translateY(${offsetY * 0.15}px)` }}
            >
              {/* Warm Background Circle */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[85%] h-[85%] rounded-full bg-gradient-to-br from-primary/10 via-primary/5 to-transparent blur-3xl" />
              </div>
              
              {/* Secondary Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1/3 bg-gradient-to-t from-secondary/50 to-transparent blur-2xl" />
              
              {/* Founder Image Container */}
              <div className="relative">
                {/* Image with Mask for Soft Edges */}
                <div className="relative overflow-hidden" style={{ 
                  maskImage: 'radial-gradient(ellipse 85% 90% at 50% 45%, black 60%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 85% 90% at 50% 45%, black 60%, transparent 100%)'
                }}>
                  <img
                    src={founderImage}
                    alt="Prince Anthony Bart-Appiah, Founder of The BridgeZone Foundation"
                    className="w-72 sm:w-80 md:w-[360px] lg:w-[400px] xl:w-[440px] h-auto object-contain"
                  />
                </div>
                
                {/* Founder Label - Minimal & Elegant */}
                <div 
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in-up bg-background/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm"
                  style={{ animationDelay: '900ms', animationFillMode: 'forwards' }}
                >
                  <div className="text-center">
                    <p className="font-montserrat text-[10px] uppercase tracking-[0.2em] text-primary mb-0.5">Founder</p>
                    <p className="font-playfair text-sm text-foreground font-medium">Prince Anthony Bart-Appiah</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-foreground/30 hover:text-foreground/60 transition-colors duration-300 opacity-0 animate-fade-in"
        style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
        aria-label="Scroll to learn more"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-montserrat text-[10px] uppercase tracking-widest">Explore</span>
          <ChevronDown size={20} className="animate-float" />
        </div>
      </a>
    </section>
  );
};

export default Hero;
