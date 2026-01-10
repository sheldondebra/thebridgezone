import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroImage from '@/assets/hero-community.png';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.5);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${offsetY}px)` }}
      >
        <img
          src={heroImage}
          alt="Community walking together in Ghana"
          className="w-full h-[120%] object-cover object-center"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-secondary/60 to-secondary/80" />
        {/* Kente Pattern Overlay */}
        <div className="absolute inset-0 kente-pattern opacity-30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Tagline */}
        <p 
          className="font-montserrat text-sm md:text-base uppercase tracking-[0.3em] text-primary mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
        >
          All Roads Lead To Ghana
        </p>

        {/* Main Headline */}
        <h1 
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-secondary-foreground leading-tight mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}
        >
          Reconnecting Continents,
          <br />
          <span className="text-primary">Uniting Communities</span>
        </h1>

        {/* Subheading */}
        <p 
          className="font-montserrat text-lg md:text-xl text-secondary-foreground/90 max-w-2xl mx-auto mb-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
        >
          Rediscover heritage. Empower lives. Join a global family.
        </p>

        {/* CTA Buttons */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up"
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
          className="mt-16 flex justify-center gap-0 opacity-0 animate-fade-in"
          style={{ animationDelay: '1000ms', animationFillMode: 'forwards' }}
        >
          <div className="w-16 h-1 bg-ghana-red rounded-l-full" />
          <div className="w-16 h-1 bg-ghana-gold" />
          <div className="w-16 h-1 bg-ghana-green rounded-r-full" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-secondary-foreground/80 animate-float opacity-0 animate-fade-in"
        style={{ animationDelay: '1200ms', animationFillMode: 'forwards' }}
        aria-label="Scroll to learn more"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  );
};

export default Hero;
