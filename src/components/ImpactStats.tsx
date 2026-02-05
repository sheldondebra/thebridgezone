import { useState, useEffect, useRef } from 'react';
import { Users, Globe, Heart, Award } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: 10000,
    suffix: '+',
    label: 'Lives Impacted',
    description: 'Across communities worldwide',
  },
  {
    icon: Globe,
    value: 15,
    suffix: '+',
    label: 'Countries Reached',
    description: 'Global diaspora network',
  },
  {
    icon: Heart,
    value: 50,
    suffix: '+',
    label: 'Programs Launched',
    description: 'Cultural & educational initiatives',
  },
  {
    icon: Award,
    value: 25,
    suffix: '+',
    label: 'Partnerships',
    description: 'Collaborative organizations',
  },
];

// Animated counter hook
const useCountUp = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (!start) return;
    
    let startTime: number;
    let animationFrame: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };
    
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);
  
  return count;
};

const StatCard = ({ stat, index, isVisible }: { stat: typeof stats[0]; index: number; isVisible: boolean }) => {
  const count = useCountUp(stat.value, 2000, isVisible);
  
  return (
    <div
      className="text-center p-4 sm:p-6 lg:p-8 rounded-lg bg-secondary-foreground/5 border border-secondary-foreground/10 backdrop-blur-sm transition-all duration-500"
      style={{ 
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${index * 150}ms`
      }}
    >
      <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg bg-primary/20 flex items-center justify-center mx-auto mb-2 sm:mb-4 transition-transform duration-300 hover:scale-110">
        <stat.icon className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
      </div>
      <p className="font-playfair text-2xl sm:text-4xl lg:text-5xl font-bold text-secondary-foreground mb-1 sm:mb-2">
        {isVisible ? count.toLocaleString() : '0'}{stat.suffix}
      </p>
      <p className="font-inter text-sm sm:text-base font-semibold text-secondary-foreground mb-0.5 sm:mb-1">
        {stat.label}
      </p>
      <p className="font-inter text-xs sm:text-sm text-secondary-foreground/60 hidden sm:block">
        {stat.description}
      </p>
    </div>
  );
};

const ImpactStats = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section ref={sectionRef} className="py-10 sm:py-20 bg-secondary relative overflow-hidden">
      {/* Subtle decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        <div 
          className="text-center mb-6 sm:mb-12 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="font-inter text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] text-primary mb-1 sm:mb-3">Our Impact</p>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-bold text-secondary-foreground">
            Making A Global Difference
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
