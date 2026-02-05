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

const Services = () => {
  return (
    <section id="programs" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-inter text-sm uppercase tracking-[0.2em] text-primary mb-3">What We Do</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Building Bridges That Matter
          </h2>
          <p className="font-inter text-muted-foreground text-lg">
            Our programs are designed to create sustainable impact, fostering connections 
            that transcend borders and empower communities for generations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.link}
              className="group p-6 lg:p-8 rounded bg-card border border-border hover:border-primary/30 hover:shadow-sm transition-all duration-200"
            >
              <div className={`w-14 h-14 rounded ${service.iconBg} flex items-center justify-center mb-5`}>
                <service.icon className={`w-7 h-7 ${service.iconColor}`} />
              </div>
              <h3 className="font-playfair text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="font-inter text-sm text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              <span className="inline-flex items-center gap-2 font-inter text-sm font-medium text-primary">
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="gold" size="lg" asChild>
            <Link to="/what-we-do" className="inline-flex items-center gap-2">
              Explore All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
