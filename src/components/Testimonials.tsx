import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import eventTraditionalDance from '@/assets/event-traditional-dance.jpg';
import eventKenteCouple from '@/assets/event-kente-couple.jpg';
import eventAirportWelcome from '@/assets/event-airport-welcome.jpg';
import eventGroupNetworking from '@/assets/event-group-networking.jpg';

const testimonials = [
  {
    quote: "The Homecoming Tour was a transformative experience. Reconnecting with my roots in Ghana gave me a new sense of purpose and identity. Bridge Zone truly builds bridges.",
    author: "Amara Johnson",
    role: "Diaspora Member, USA",
    image: eventTraditionalDance,
  },
  {
    quote: "Through the scholarship program, I was able to complete my education and now give back to my community. This organization changed the trajectory of my life.",
    author: "Kwame Asante",
    role: "Scholar & Educator, Ghana",
    image: eventKenteCouple,
  },
  {
    quote: "As a partner organization, we've seen firsthand the impact of their community programs. Their commitment to sustainable development is unmatched.",
    author: "Dr. Fatima Diallo",
    role: "NGO Director, Senegal",
    image: eventAirportWelcome,
  },
  {
    quote: "The cultural preservation work being done is vital for future generations. My children now understand and appreciate their heritage like never before.",
    author: "Marcus Thompson",
    role: "Community Leader, UK",
    image: eventGroupNetworking,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  const prev = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-24 bg-muted relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl hidden sm:block" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl hidden sm:block" />
      
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        {/* Section Header */}
        <div 
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-16 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="font-inter text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-2 sm:mb-3">Testimonials</p>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4">
            Voices From Our Community
          </h2>
          <p className="font-inter text-muted-foreground text-sm sm:text-lg">
            Hear from the people whose lives have been touched by our mission.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div 
          className="max-w-4xl mx-auto relative transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transitionDelay: '200ms'
          }}
        >
          {/* Quote Icon */}
          <div className="absolute -top-4 sm:-top-6 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-primary flex items-center justify-center z-10 shadow-lg">
            <Quote className="w-4 h-4 sm:w-6 sm:h-6 text-primary-foreground" />
          </div>

          {/* Testimonial Card */}
          <div className="bg-card rounded-xl p-5 sm:p-8 md:p-12 shadow-sm border border-border">
            <div 
              className="pt-2 sm:pt-4 transition-all duration-300"
              style={{
                opacity: isAnimating ? 0 : 1,
                transform: isAnimating ? 'translateY(10px)' : 'translateY(0)',
              }}
            >
              <p className="font-playfair text-base sm:text-xl md:text-2xl text-foreground leading-relaxed text-center mb-4 sm:mb-8 italic">
                "{testimonials[currentIndex].quote}"
              </p>
              
              <div className="flex flex-col items-center">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].author}
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover mb-2 sm:mb-4 border-2 border-primary shadow-md"
                />
                <p className="font-playfair text-base sm:text-lg font-bold text-foreground">
                  {testimonials[currentIndex].author}
                </p>
                <p className="font-inter text-xs sm:text-sm text-muted-foreground">
                  {testimonials[currentIndex].role}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <button
              onClick={prev}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded border border-border bg-background hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors duration-200 flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                    index === currentIndex 
                      ? 'bg-primary' 
                      : 'bg-border hover:bg-primary/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={next}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded border border-border bg-background hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors duration-200 flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
