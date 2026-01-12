import { useEffect, useState, useRef } from 'react';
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

const AnimatedCounter = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const ImpactStats = () => {
  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">Our Impact</p>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-secondary-foreground">
            Making A Global Difference
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="group text-center p-6 lg:p-8 rounded-2xl bg-secondary-foreground/5 hover:bg-secondary-foreground/10 border border-secondary-foreground/10 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="font-playfair text-4xl lg:text-5xl font-bold text-secondary-foreground mb-2">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-montserrat font-semibold text-secondary-foreground mb-1">
                {stat.label}
              </p>
              <p className="font-montserrat text-sm text-secondary-foreground/60">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
