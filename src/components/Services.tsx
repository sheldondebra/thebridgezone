import { useState, useEffect, useRef } from 'react';
import { MapPin, Plane, GraduationCap, Handshake, Users, Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Plane,
    title: 'Homecoming Tours',
    description: 'Immersive cultural journeys that reconnect the diaspora with their ancestral roots through curated experiences in Ghana.',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    link: '/programs/homecoming-tours',
  },
  {
    icon: GraduationCap,
    title: 'Educational Programs',
    description: 'Scholarships, mentorship, and skill-building initiatives that empower the next generation of African leaders.',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    link: '/programs/educational-programs',
  },
  {
    icon: Handshake,
    title: 'Economic Partnerships',
    description: 'Connecting diaspora entrepreneurs with investment opportunities and business networks across the continent.',
    iconBg: 'bg-highlight/10',
    iconColor: 'text-highlight',
    link: '/programs/economic-partnerships',
  },
  {
    icon: Users,
    title: 'Community Building',
    description: 'Creating spaces for meaningful connections, cultural exchange, and collaborative community development.',
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    link: '/programs/community-building',
  },
  {
    icon: MapPin,
    title: 'Heritage Preservation',
    description: 'Documenting, protecting, and celebrating African cultural traditions, languages, and historical narratives.',
    iconBg: 'bg-highlight/10',
    iconColor: 'text-highlight',
    link: '/programs/heritage-preservation',
  },
  {
    icon: Heart,
    title: 'Humanitarian Outreach',
    description: 'Direct support for underserved communities through healthcare access, infrastructure, and essential services.',
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    link: '/programs/humanitarian-outreach',
  },
];

const ServiceCard = ({ service, index, isVisible }: { service: typeof services[0]; index: number; isVisible: boolean }) => {
  return (
    <Link
      to={service.link}
      className="group p-4 sm:p-6 lg:p-8 rounded-lg bg-card border border-border hover:border-primary/40 transition-all duration-300"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
        transitionDelay: `${index * 100}ms`,
        transitionProperty: 'opacity, transform, border-color, box-shadow',
        transitionDuration: '500ms, 500ms, 300ms, 300ms',
      }}
    >
      <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-lg ${service.iconBg} flex items-center justify-center mb-3 sm:mb-5 transition-transform duration-300 group-hover:scale-110`}>
        <service.icon className={`w-5 h-5 sm:w-7 sm:h-7 ${service.iconColor}`} />
      </div>
      <h3 className="font-playfair text-base sm:text-xl font-bold text-foreground mb-2 sm:mb-3 group-hover:text-primary transition-colors duration-300">
        {service.title}
      </h3>
      <p className="font-inter text-xs sm:text-sm text-muted-foreground leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-none">
        {service.description}
      </p>
      <span className="inline-flex items-center gap-1.5 font-inter text-xs sm:text-sm font-medium text-primary opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-0 group-hover:translate-x-1">
        Learn more <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
      </span>
    </Link>
  );
};

const Services = () => {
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

  return (
    <section ref={sectionRef} id="programs" className="py-12 sm:py-24 bg-background relative">
      <div className="container mx-auto px-3 sm:px-4 lg:px-8">
        {/* Section Header */}
        <div 
          className="max-w-3xl mx-auto text-center mb-8 sm:mb-16 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="font-inter text-xs sm:text-sm uppercase tracking-[0.15em] sm:tracking-[0.2em] text-primary mb-1 sm:mb-3">What We Do</p>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-2 sm:mb-4">
            Building Bridges That Matter
          </h2>
          <p className="font-inter text-muted-foreground text-sm sm:text-lg leading-relaxed">
            Our programs are designed to create sustainable impact, fostering connections 
            that transcend borders and empower communities for generations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 mb-8 sm:mb-12">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} isVisible={isVisible} />
          ))}
        </div>

        {/* CTA */}
        <div 
          className="text-center transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transitionDelay: '600ms'
          }}
        >
          <Button variant="gold" size="default" className="text-sm sm:text-base" asChild>
            <Link to="/what-we-do" className="inline-flex items-center gap-1.5 sm:gap-2">
              Explore All Programs
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
