import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, X, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import founderImage from '@/assets/founder-hero.png';
import heroBg from '@/assets/event-akwaaba-large.jpg';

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
    <div className="flex items-center gap-3 md:gap-4">
      {[
        { value: timeLeft.days, label: 'Days' },
        { value: timeLeft.hours, label: 'Hours' },
        { value: timeLeft.minutes, label: 'Min' },
        { value: timeLeft.seconds, label: 'Sec' },
      ].map((item, index) => (
        <div key={item.label} className="flex items-center gap-3 md:gap-4">
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 md:px-4 md:py-3 min-w-[50px] md:min-w-[60px]">
              <span className="font-playfair text-xl md:text-2xl font-bold text-white">
                {String(item.value).padStart(2, '0')}
              </span>
            </div>
            <span className="font-inter text-[10px] md:text-xs text-white/70 uppercase tracking-wider mt-1 block">
              {item.label}
            </span>
          </div>
          {index < 3 && <span className="text-white/40 text-xl md:text-2xl font-light">:</span>}
        </div>
      ))}
    </div>
  );
};

const Hero = () => {
  const [showQuote, setShowQuote] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] ease-out"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      
      {/* Subtle animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-60" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-32 lg:py-40">
        <div className="max-w-4xl">
          {/* Tagline */}
          <p 
            className="font-inter text-sm md:text-base text-white/80 uppercase tracking-[0.2em] mb-4 transition-all duration-700"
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
            className="font-playfair text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 transition-all duration-700"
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
            className="font-inter text-lg lg:text-xl text-white/80 max-w-2xl mb-8 leading-relaxed transition-all duration-700"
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
            className="mb-10 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '400ms'
            }}
          >
            <p className="font-inter text-sm text-primary font-medium mb-3 uppercase tracking-wider">
              Akwamu Rising 2026: Academic Tour
            </p>
            <CountdownTimer />
            <p className="font-inter text-xs text-white/60 mt-2">
              Johns Hopkins University &amp; Hampton University
            </p>
          </div>

          {/* CTAs */}
          <div 
            className="flex flex-col sm:flex-row flex-wrap gap-4 mb-12 transition-all duration-700"
            style={{ 
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transitionDelay: '500ms'
            }}
          >
            <Button 
              variant="gold" 
              size="xl" 
              className="min-w-[180px] shadow-lg hover:shadow-xl transition-shadow duration-300"
              asChild
            >
              <Link to="/what-we-do/events" className="flex items-center gap-2">
                View Events
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="min-w-[180px] border-white text-white bg-white/10 hover:bg-white/20 hover:border-white"
              asChild
            >
              <Link to="/get-involved">Join the Journey</Link>
            </Button>
          </div>

          {/* Founder Quote Card */}
          <div 
            className="flex items-center gap-4 cursor-pointer group transition-all duration-700"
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
              className="w-14 h-14 rounded-full object-cover border-2 border-primary shadow-lg transition-transform duration-300 group-hover:scale-110"
            />
            <div>
              <p className="font-playfair text-sm text-white italic group-hover:text-primary/90 transition-colors duration-300">
                "History changes when brave people build bridges where the world built borders."
              </p>
              <p className="font-inter text-xs text-white/60 mt-1">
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
