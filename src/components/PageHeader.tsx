import { useEffect, useState } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

const PageHeader = ({ title, subtitle, backgroundImage }: PageHeaderProps) => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[40vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90"
        style={{ transform: `translateY(${offsetY * 0.3}px)` }}
      >
        {backgroundImage && (
          <img 
            src={backgroundImage} 
            alt="" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        )}
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-[20%] w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 left-[10%] w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 kente-pattern opacity-50" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center py-16">
        <h1 
          className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p 
            className="font-montserrat text-lg md:text-xl text-secondary-foreground/80 max-w-2xl mx-auto opacity-0 animate-fade-in-up"
            style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
          >
            {subtitle}
          </p>
        )}
        
        {/* Ghana Colors */}
        <div 
          className="flex justify-center gap-0 mt-8 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
        >
          <div className="w-12 h-1 bg-ghana-red rounded-l-full" />
          <div className="w-12 h-1 bg-ghana-gold" />
          <div className="w-12 h-1 bg-ghana-green rounded-r-full" />
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
