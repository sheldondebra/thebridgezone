import { useEffect, useState, useRef } from 'react';
import afcftaMeeting from '@/assets/afcfta-meeting.jpg';

const LeadershipMoment = () => {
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
    <section ref={sectionRef} className="py-20 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Image */}
            <div 
              className={`relative group transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="absolute -inset-3 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={afcftaMeeting}
                  alt="TheBridgeZone Global meeting with the Secretary General of the African Continental Free Trade Area"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
              </div>
              {/* AfCFTA Badge */}
              <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full border border-border shadow-lg">
                <p className="font-montserrat text-[10px] uppercase tracking-wider text-primary font-semibold">AfCFTA</p>
              </div>
            </div>

            {/* Content */}
            <div 
              className={`transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-montserrat font-semibold uppercase tracking-wider rounded-full mb-4">
                Leadership & Diplomacy
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Building Continental Bridges
              </h2>
              <div className="w-16 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mb-6 rounded-full" />
              <p className="font-montserrat text-secondary-foreground/80 leading-relaxed mb-4">
                TheBridgeZone Global continues to forge strategic partnerships at the highest levels of 
                African leadership. This historic meeting with <strong className="text-secondary-foreground">H.E. Wamkele Mene</strong>, 
                Secretary General of the African Continental Free Trade Area (AfCFTA), represents our 
                commitment to positioning the diaspora as key stakeholders in Africa's economic transformation.
              </p>
              <p className="font-montserrat text-secondary-foreground/70 text-sm leading-relaxed">
                Through dialogues like these, we advocate for policies that facilitate diaspora investment, 
                trade participation, and cultural exchange across the continent.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipMoment;
