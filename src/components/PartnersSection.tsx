import { useEffect, useState, useRef } from 'react';
import partnerGTA from '@/assets/partner-gta.png';
import partnerMorehouse from '@/assets/partner-morehouse.png';
import partnerBidec from '@/assets/partner-bidec.png';
import partnerAgazy from '@/assets/partner-agazy.png';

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
    <section ref={sectionRef} className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <span 
            className={`font-montserrat text-xs font-semibold text-primary uppercase tracking-widest transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Trusted By
          </span>
          <h2 
            className={`font-playfair text-2xl md:text-3xl font-bold text-foreground mt-2 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Partners
          </h2>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={`group relative transition-all duration-700 ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${150 + index * 100}ms` }}
            >
              <div className="relative w-28 h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 flex items-center justify-center p-4 bg-background rounded-2xl border border-border shadow-sm group-hover:shadow-lg group-hover:border-primary/30 transition-all duration-300 group-hover:scale-105">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <p className="font-montserrat text-xs text-muted-foreground text-center mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
