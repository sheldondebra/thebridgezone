import partnerGTA from '@/assets/partner-gta.png';
import partnerMorehouse from '@/assets/partner-morehouse.png';
import partnerBidec from '@/assets/partner-bidec.png';
import partnerAgazy from '@/assets/partner-agazy.png';
import { useState, useEffect, useRef } from 'react';

const partners = [
  {
    name: 'Ghana Tourism Authority',
    logo: partnerGTA,
  },
  {
    name: 'Morehouse College',
    logo: partnerMorehouse,
  },
  {
    name: 'BIDEC INC',
    logo: partnerBidec,
  },
  {
    name: 'Agazy Homes',
    logo: partnerAgazy,
  },
];

const PartnersSection = () => {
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
    <section ref={sectionRef} className="py-16 bg-background border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div 
          className="text-center mb-12 transition-all duration-700"
          style={{ 
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="font-inter text-xs font-semibold text-primary uppercase tracking-widest">
            Trusted Partners
          </p>
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mt-2">
            Organizations We Work With
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="group"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 500ms ease-out',
                transitionDelay: `${index * 100 + 200}ms`,
              }}
            >
              <div className="w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 flex items-center justify-center p-4 bg-card rounded-lg border border-border transition-all duration-300 group-hover:border-primary/30 group-hover:shadow-md">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <p className="font-inter text-xs text-muted-foreground text-center mt-3">
                {partner.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
