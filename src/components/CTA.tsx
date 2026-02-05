import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Users, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const cardData = [
    {
      icon: Heart,
      iconBg: 'bg-primary/10',
      iconColor: 'text-primary',
      title: 'Make a Donation',
      description: 'Your contribution directly funds programs that reunite families and empower communities.',
      link: '/donate',
      linkText: 'Donate',
    },
    {
      icon: Users,
      iconBg: 'bg-accent/10',
      iconColor: 'text-accent',
      title: 'Volunteer With Us',
      description: 'Share your skills and time to help coordinate events, mentor youth, or support programs.',
      link: '/get-involved',
      linkText: 'Join Us',
    },
    {
      icon: Mail,
      iconBg: 'bg-highlight/10',
      iconColor: 'text-highlight',
      title: 'Stay Connected',
      description: 'Subscribe to our newsletter for updates on events, stories, and opportunities to engage.',
      link: '/contact',
      linkText: 'Subscribe',
    },
  ];

  return (
    <section ref={sectionRef} id="involved" className="py-12 sm:py-24 bg-background relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 hidden sm:block" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-highlight/3 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 hidden sm:block" />
      
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        {/* Main CTA */}
        <div 
          className="max-w-4xl mx-auto text-center mb-10 sm:mb-20 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)'
          }}
        >
          <p className="font-inter text-xs sm:text-sm uppercase tracking-[0.2em] text-primary mb-2 sm:mb-3">Get Involved</p>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-6">
            Be Part of the Movement
          </h2>
          <p className="font-inter text-sm sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-10 leading-relaxed">
            Whether you donate, volunteer, or simply spread the word, every action 
            helps us build stronger bridges across continents.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="gold" 
              size="lg" 
              className="min-w-[160px] sm:min-w-[200px] shadow-lg hover:shadow-xl transition-shadow duration-300"
              asChild
            >
              <Link to="/donate" className="flex items-center gap-2">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                Donate Now
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="min-w-[160px] sm:min-w-[200px] hover:border-primary/50 transition-colors duration-300"
              asChild
            >
              <Link to="/get-involved" className="flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                Become a Volunteer
              </Link>
            </Button>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {cardData.map((card, index) => (
            <div 
              key={card.title}
              className="group p-5 sm:p-8 rounded-xl bg-card border border-border text-center transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                transition: 'opacity 500ms ease-out, transform 500ms ease-out',
                transitionDelay: `${index * 150 + 300}ms`,
              }}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg ${card.iconBg} flex items-center justify-center mx-auto mb-4 sm:mb-6 transition-transform duration-300 group-hover:scale-110`}>
                <card.icon className={`w-6 h-6 sm:w-7 sm:h-7 ${card.iconColor}`} />
              </div>
              <h3 className="font-playfair text-lg sm:text-xl font-bold text-foreground mb-2 sm:mb-3">{card.title}</h3>
              <p className="font-inter text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                {card.description}
              </p>
              <Button variant="outline" size="sm" className="w-full group-hover:border-primary/50 transition-colors" asChild>
                <Link to={card.link}>{card.linkText} <ArrowRight className="w-4 h-4 ml-2" /></Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Ghana Flag Accent */}
        <div 
          className="flex justify-center gap-1 mt-10 sm:mt-16 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transitionDelay: '800ms'
          }}
        >
          <div className="w-12 h-1 bg-accent rounded-l-full" />
          <div className="w-12 h-1 bg-ghana-gold" />
          <div className="w-12 h-1 bg-highlight rounded-r-full" />
        </div>
      </div>
    </section>
  );
};

export default CTA;
