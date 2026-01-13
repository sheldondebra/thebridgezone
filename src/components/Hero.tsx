import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Quote, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import founderImage from '@/assets/founder-hero.png';

const Hero = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [showQuote, setShowQuote] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * 0.15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Solid Background */}
      <div className="absolute inset-0 bg-muted" />
      
      {/* Subtle Gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted to-primary/5" />
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      {/* Decorative Shapes */}
      <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen py-32 lg:py-24">
          
          {/* Text Content - Mobile: single column with specific order */}
          <div className="text-center lg:text-left flex flex-col">
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6 opacity-0 animate-fade-in-up self-center lg:self-start"
              style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-montserrat text-xs font-medium text-primary uppercase tracking-wider">
                All Roads Lead To Ghana
              </span>
            </div>

            {/* Headline */}
            <h1 
              className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] mb-6 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}
            >
              Reconnecting{' '}
              <span className="relative inline-block">
                <span className="text-primary">Communities</span>
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 8" preserveAspectRatio="none">
                  <path d="M0 7 Q50 0 100 4 T200 3" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              Across Continents
            </h1>

            {/* Subheadline */}
            <p 
              className="font-montserrat text-lg lg:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed opacity-0 animate-fade-in-up"
              style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}
            >
              Bridging the African diaspora through culture, education, and 
              economic empowerment. Join a global movement creating lasting change.
            </p>

            {/* Founder Image - Mobile Only (between subtitle and CTAs) */}
            <div 
              className="lg:hidden flex justify-center mb-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '350ms', animationFillMode: 'forwards' }}
            >
              <div 
                className="relative cursor-pointer"
                style={{ transform: `translateY(${offsetY * 0.1}px)` }}
                onClick={() => setShowQuote(true)}
              >
                {/* Background Elements */}
                <div className="absolute -inset-8 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl" />
                
                {/* Image Container */}
                <div className="relative w-48 sm:w-56 group">
                  {/* Decorative Ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110" />
                  <div className="absolute inset-0 rounded-full border border-primary/10 scale-[1.2]" />
                  
                  {/* Image with Mask */}
                  <div 
                    className="relative overflow-hidden rounded-full bg-gradient-to-b from-muted/50 to-muted"
                    style={{ aspectRatio: '1' }}
                  >
                    <img
                      src={founderImage}
                      alt="Prince Anthony Bart-Appiah, Founder of TheBridgeZone Global"
                      className="w-full h-full object-cover object-top scale-110 transition-transform duration-500 group-hover:scale-115"
                    />
                    {/* Tap hint */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white/0 group-hover:text-white/80 text-xs font-montserrat transition-all duration-300">Tap for quote</span>
                    </div>
                  </div>
                  
                  {/* Founder Badge */}
                  <div 
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background shadow-lg px-4 py-2 rounded-full border border-border opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
                  >
                    <p className="font-montserrat text-[9px] uppercase tracking-[0.15em] text-primary font-medium text-center">Founder</p>
                    <p className="font-playfair text-xs text-foreground font-medium whitespace-nowrap">Prince Anthony Bart-Appiah</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div 
              className="flex flex-col sm:flex-row flex-wrap items-center lg:items-start justify-center lg:justify-start gap-4 mb-10 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}
            >
              <Button 
                variant="gold" 
                size="xl" 
                className="min-w-[180px] group shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
                asChild
              >
                <Link to="/get-involved" className="flex items-center gap-2">
                  Get Involved
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                variant="hero" 
                size="xl" 
                className="min-w-[200px] group"
                asChild
              >
                <Link to="/what-we-do/events" className="flex items-center gap-2">
                  Akwamu Rising 2026
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="xl" 
                className="min-w-[160px] border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5"
                asChild
              >
                <Link to="/about">Learn More</Link>
              </Button>
            </div>

            {/* Stats */}
            <div 
              className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-0 animate-fade-in-up"
              style={{ animationDelay: '500ms', animationFillMode: 'forwards' }}
            >
              <div className="text-center lg:text-left">
                <p className="font-playfair text-3xl font-bold text-foreground">50+</p>
                <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Programs</p>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="font-playfair text-3xl font-bold text-foreground">10K+</p>
                <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Lives Touched</p>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block" />
              <div className="text-center lg:text-left">
                <p className="font-playfair text-3xl font-bold text-foreground">15+</p>
                <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Countries</p>
              </div>
            </div>
          </div>

          {/* Founder Image - Desktop Only */}
          <div 
            className="hidden lg:flex justify-center lg:justify-end opacity-0 animate-fade-in-up"
            style={{ animationDelay: '150ms', animationFillMode: 'forwards' }}
          >
            <div 
              className="relative cursor-pointer"
              style={{ transform: `translateY(${offsetY * 0.1}px)` }}
              onClick={() => setShowQuote(true)}
            >
              {/* Background Elements */}
              <div className="absolute -inset-8 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-2xl" />
              
              {/* Image Container */}
              <div className="relative w-64 sm:w-72 lg:w-80 xl:w-[340px] group">
                {/* Decorative Ring */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 scale-110" />
                <div className="absolute inset-0 rounded-full border border-primary/10 scale-[1.2]" />
                
                {/* Image with Mask */}
                <div 
                  className="relative overflow-hidden rounded-full bg-gradient-to-b from-muted/50 to-muted"
                  style={{ aspectRatio: '1' }}
                >
                  <img
                    src={founderImage}
                    alt="Prince Anthony Bart-Appiah, Founder of TheBridgeZone Global"
                    className="w-full h-full object-cover object-top scale-110 transition-transform duration-500 group-hover:scale-115"
                  />
                  {/* Click hint overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
                    <span className="text-white/0 group-hover:text-white/80 text-sm font-montserrat transition-all duration-300">Click for quote</span>
                  </div>
                </div>
                
                {/* Founder Badge */}
                <div 
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background shadow-lg px-5 py-2.5 rounded-full border border-border opacity-0 animate-fade-in-up"
                  style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}
                >
                  <p className="font-montserrat text-[10px] uppercase tracking-[0.15em] text-primary font-medium text-center">Founder</p>
                  <p className="font-playfair text-sm text-foreground font-medium whitespace-nowrap">Prince Anthony Bart-Appiah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0 animate-fade-in"
        style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}
      >
        <Link
          to="/about"
          className="flex flex-col items-center gap-2 text-muted-foreground/60 hover:text-primary transition-colors group"
        >
          <span className="font-montserrat text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-current animate-bounce" />
          </div>
        </Link>
      </div>

      {/* Quote Modal */}
      {showQuote && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowQuote(false)}
        >
          <div 
            className="relative max-w-lg w-full bg-secondary rounded-2xl p-8 shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowQuote(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
            >
              <X className="w-4 h-4 text-secondary-foreground" />
            </button>
            
            <Quote className="w-10 h-10 text-primary mx-auto mb-6 rotate-180" />
            
            <p className="font-playfair text-xl md:text-2xl text-secondary-foreground italic leading-relaxed text-center mb-6">
              "History doesn't change by noise. It changes when brave people build bridges where the world built borders."
            </p>
            
            <div className="w-16 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-4" />
            
            <div className="text-center">
              <p className="font-montserrat text-sm text-secondary-foreground font-semibold">
                Prince Anthony Bart-Appiah
              </p>
              <p className="font-montserrat text-xs text-secondary-foreground/70">
                Founder, TheBridgeZone Global
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
