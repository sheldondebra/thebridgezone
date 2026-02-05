import { useState, useEffect, useRef } from 'react';
import afcftaMeeting from '@/assets/afcfta-meeting.jpg';

const LeadershipMoment = () => {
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
    <section ref={sectionRef} className="py-20 bg-secondary relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div 
              className="relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-40px)',
                transition: 'all 700ms ease-out',
              }}
            >
              <div className="overflow-hidden rounded-xl shadow-xl">
                <img
                  src={afcftaMeeting}
                  alt="TheBridgeZone Global meeting with the Secretary General of the African Continental Free Trade Area"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="absolute top-4 right-4 bg-white px-3 py-1.5 rounded-md border border-border shadow-md">
                <p className="font-inter text-[10px] uppercase tracking-wider text-primary font-semibold">AfCFTA</p>
              </div>
            </div>

            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(40px)',
                transition: 'all 700ms ease-out',
                transitionDelay: '200ms',
              }}
            >
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-inter font-semibold uppercase tracking-wider rounded-md mb-4">
                Leadership & Diplomacy
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-secondary-foreground mb-4">
                Building Continental Bridges
              </h2>
              <div className="flex gap-0 mb-6">
                <div className="w-8 h-0.5 bg-accent rounded-l-full" />
                <div className="w-8 h-0.5 bg-ghana-gold" />
                <div className="w-8 h-0.5 bg-highlight rounded-r-full" />
              </div>
              <p className="font-inter text-secondary-foreground/80 leading-relaxed mb-4">
                TheBridgeZone Global continues to forge strategic partnerships at the highest levels of 
                African leadership. This historic meeting with <strong className="text-secondary-foreground">H.E. Wamkele Mene</strong>, 
                Secretary General of the African Continental Free Trade Area (AfCFTA), represents our 
                commitment to positioning the diaspora as key stakeholders in Africa's economic transformation.
              </p>
              <p className="font-inter text-secondary-foreground/70 text-sm leading-relaxed">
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
