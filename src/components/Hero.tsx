import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import founderImage from '@/assets/founder-hero.png';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-secondary">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 kente-pattern opacity-10" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen">
          
          {/* Text Content - Left Side */}
          <div className="order-2 lg:order-1 text-center lg:text-left pt-20 lg:pt-0">
            {/* Tagline */}
            <p 
              className="font-montserrat text-sm md:text-base uppercase tracking-[0.3em] text-primary mb-4 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
            >
              All Roads Lead To Ghana
            </p>

            {/* Main Headline */}
            <h1 
              className="font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-secondary-foreground leading-tight mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}
            >
              Reconnecting Continents,
              <br />
              <span className="text-primary">Uniting Communities</span>
            </h1>

            {/* Subheading */}
            <p 
              className="font-montserrat text-base md:text-lg lg:text-xl text-secondary-foreground/80 max-w-xl mx-auto lg:mx-0 mb-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
            >
              Rediscover heritage. Empower lives. Join a global family.
            </p>

            {/* CTA Buttons */}
            <div 
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
            >
              <Button variant="gold" size="xl" asChild>
                <a href="#about">Learn More</a>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="#involved">Get Involved</a>
              </Button>
            </div>

            {/* Ghana Flag Colors Accent Line */}
            <div 
              className="mt-10 flex justify-center lg:justify-start gap-0 opacity-0 animate-fade-in"
              style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
            >
              <div className="w-12 h-1 bg-ghana-red rounded-l-full" />
              <div className="w-12 h-1 bg-ghana-gold" />
              <div className="w-12 h-1 bg-ghana-green rounded-r-full" />
            </div>
          </div>

          {/* Founder Image - Right Side */}
          <div 
            className="order-1 lg:order-2 flex justify-center lg:justify-end opacity-0 animate-fade-in-up pt-24 lg:pt-0"
            style={{ animationDelay: '300ms', animationFillMode: 'forwards', transform: `translateY(${offsetY * 0.2}px)` }}
          >
            <div className="relative">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-primary/40 rounded-tl-3xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-primary/40 rounded-br-3xl" />
              
              {/* Gold accent glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl transform scale-110" />
              
              {/* Founder Image */}
              <div className="relative">
                <img
                  src={founderImage}
                  alt="Prince Anthony Bart-Appiah, Founder of The BridgeZone Foundation"
                  className="w-64 sm:w-80 md:w-96 lg:w-[420px] xl:w-[480px] h-auto object-contain drop-shadow-2xl"
                />
              </div>
              
              {/* Founder Name Tag */}
              <div 
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-background/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-primary/20 opacity-0 animate-fade-in-up"
                style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
              >
                <p className="font-montserrat text-xs uppercase tracking-wider text-muted-foreground">Founder</p>
                <p className="font-playfair text-sm font-semibold text-foreground">Prince Anthony Bart-Appiah</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-secondary-foreground/60 hover:text-secondary-foreground transition-colors animate-float opacity-0 animate-fade-in"
        style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}
        aria-label="Scroll to learn more"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
};

export default Hero;
