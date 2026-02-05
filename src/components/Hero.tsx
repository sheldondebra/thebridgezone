import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, X, Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import founderImage from '@/assets/founder-hero.png';

// Import slideshow images
import slide1 from '@/assets/event-akwaaba-large.jpg';
import slide2 from '@/assets/event-forbes-summit.jpg';
import slide3 from '@/assets/event-traditional-dance.jpg';
import slide4 from '@/assets/event-panafest.jpg';
import slide5 from '@/assets/event-dignitaries.jpg';
import slide6 from '@/assets/event-airport-kente-dance.jpg';

const heroSlides = [
  { image: slide1, alt: 'Akwaaba Welcome Ceremony' },
  { image: slide2, alt: 'Forbes Summit Conference' },
  { image: slide3, alt: 'Traditional Dance Performance' },
  { image: slide4, alt: 'Panafest Cultural Festival' },
  { image: slide5, alt: 'Meeting with Dignitaries' },
  { image: slide6, alt: 'Airport Welcome Dance' },
];

// Countdown timer component
const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('2026-07-15T00:00:00');
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-0.5 sm:gap-2 md:gap-4">
      {[
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Min' },
        { value: timeLeft.seconds, label: 'Sec' },
      ].map((item, index) => (
        <div key={item.label} className="flex items-center gap-0.5 sm:gap-2 md:gap-4">
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded sm:rounded-lg px-1 py-0.5 sm:px-2 sm:py-1.5 md:px-4 md:py-3 min-w-[32px] sm:min-w-[44px] md:min-w-[60px]">
              <span className="font-playfair text-sm sm:text-lg md:text-2xl font-bold text-white">
                {String(item.value).padStart(2, '0')}
              </span>
            </div>
            <span className="font-inter text-[6px] sm:text-[9px] md:text-xs text-white/70 uppercase tracking-wide mt-0.5 block">
              {item.label}
            </span>
          </div>
          {index < 3 && <span className="text-white/40 text-xs sm:text-base md:text-2xl font-light">:</span>}
        </div>
      ))}
    </div>
  );
};

const Hero = () => {
  const [showQuote, setShowQuote] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-advance slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsTransitioning(false);
      }, 500);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    if (index === currentSlide) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 500);
  };

  const nextSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      setIsTransitioning(false);
    }, 500);
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setIsTransitioning(false);
    }, 500);
  };

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center">
      {/* Background Slideshow */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          } ${isTransitioning && index === currentSlide ? 'scale-105' : 'scale-100'}`}
          style={{ 
            backgroundImage: `url(${slide.image})`,
            transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
            transition: 'opacity 1s ease-in-out, transform 8s ease-out'
          }}
        />
      ))}
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />
      
      {/* Subtle animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-60" />

      {/* Slideshow Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-8 top-1/4 md:top-1/2 -translate-y-1/2 z-20 w-7 h-7 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hidden sm:flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-3.5 h-3.5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-8 top-1/4 md:top-1/2 -translate-y-1/2 z-20 w-7 h-7 md:w-12 md:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hidden sm:flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-3.5 h-3.5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-3 md:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 md:gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'w-6 md:w-8 bg-primary' 
                : 'w-1.5 md:w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-3 sm:px-4 lg:px-8 pt-16 pb-12 md:py-32 lg:py-40">
        <div className="max-w-4xl">
          <p 
            className="font-inter text-[8px] sm:text-sm md:text-base text-white/80 uppercase tracking-[0.1em] sm:tracking-[0.2em] mb-0.5 sm:mb-4 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '100ms'
            }}
          >
            Reconnecting Africa with Its Global Diaspora
          </p>

          {/* Headline */}
          <h1 
            className="font-playfair text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.05] mb-1.5 sm:mb-6 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '200ms'
            }}
          >
            All Roads Lead<br />
            <span className="text-primary">To Ghana</span>
          </h1>

          {/* Subheadline */}
          <p 
            className="font-inter text-[11px] sm:text-base lg:text-xl text-white/80 max-w-2xl mb-2 sm:mb-8 leading-tight transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '300ms'
            }}
          >
            Through culture, education, and economic empowerment, we bridge communities 
            and create lasting connections between Africa and its global diaspora.
          </p>

          {/* Countdown Section */}
          <div 
            className="mb-2 sm:mb-6 md:mb-10 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '400ms'
            }}
          >
            <p className="font-inter text-[8px] sm:text-xs md:text-sm text-primary font-medium mb-0.5 sm:mb-2 md:mb-3 uppercase tracking-wide">
              Akwamu Rising 2026: Academic Tour
            </p>
            <CountdownTimer />
            <p className="font-inter text-[7px] sm:text-[10px] md:text-xs text-white/60 mt-0.5 sm:mt-1.5 md:mt-2">
              Johns Hopkins University &amp; Hampton University
            </p>
          </div>

          {/* CTAs */}
          <div 
            className="flex flex-row gap-2 sm:gap-4 mb-3 sm:mb-8 md:mb-12 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '500ms'
            }}
          >
            <Button 
              variant="gold" 
              size="default" 
              className="text-[11px] sm:text-base px-2.5 sm:px-6 py-1 sm:py-3 h-auto shadow-lg hover:shadow-xl transition-shadow duration-300"
              asChild
            >
              <Link to="/what-we-do/events" className="flex items-center gap-1">
                View Events
                <ArrowRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="default" 
              className="text-[11px] sm:text-base px-2.5 sm:px-6 py-1 sm:py-3 h-auto border-white text-white bg-white/10 hover:bg-white/20 hover:border-white"
              asChild
            >
              <Link to="/get-involved">Join the Journey</Link>
            </Button>
            <Button 
              variant="gold" 
              size="default" 
              className="text-[11px] sm:text-base px-2.5 sm:px-6 py-1 sm:py-3 h-auto shadow-lg hover:shadow-xl transition-shadow duration-300"
              asChild
            >
              <Link to="/donate" className="flex items-center gap-1.5">
                <Heart className="w-2.5 h-2.5 sm:w-4 sm:h-4 fill-current" />
                Donate
              </Link>
            </Button>
          </div>

          {/* Founder Quote Card */}
          <div 
            className="flex items-center gap-2 sm:gap-4 cursor-pointer group transition-all duration-700 max-w-xs sm:max-w-sm"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '600ms'
            }}
            onClick={() => setShowQuote(true)}
          >
            <img
              src={founderImage}
              alt="Prince Anthony Bart-Appiah, Founder of TheBridgeZone Global"
              className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full object-cover border-2 border-primary shadow-lg transition-transform duration-300 group-hover:scale-110 flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="font-playfair text-[11px] sm:text-base md:text-lg text-white italic group-hover:text-primary/90 transition-colors duration-300 line-clamp-2">
                "History changes when brave people build bridges where the world built borders."
              </p>
              <p className="font-inter text-[9px] sm:text-sm md:text-base text-white/70 mt-0.5">
                Prince Anthony Bart-Appiah, Founder
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ghana Colors Bar at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 flex">
        <div className="flex-1 bg-ghana-red" />
        <div className="flex-1 bg-ghana-gold" />
        <div className="flex-1 bg-ghana-green" />
      </div>

      {/* Quote Modal */}
      {showQuote && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-fade-in"
          onClick={() => setShowQuote(false)}
        >
          <div 
            className="relative max-w-lg w-full bg-secondary rounded-lg p-8 shadow-2xl animate-scale-in"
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
              <p className="font-inter text-sm text-secondary-foreground font-semibold">
                Prince Anthony Bart-Appiah
              </p>
              <p className="font-inter text-xs text-secondary-foreground/70">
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
