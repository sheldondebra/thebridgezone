import { useState } from 'react';
import { Quote } from 'lucide-react';
import founderImage from '@/assets/founder.png';

const FounderMessage = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Founder Image with Hover Quote */}
            <div 
              className="relative group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={founderImage}
                  alt="Prince Anthony Bart-Appiah - Founder"
                  className="relative rounded-xl shadow-xl w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover Quote Overlay */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/80 to-secondary/60 flex items-center justify-center p-6 transition-all duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div 
                    className={`text-center transition-all duration-500 delay-100 ${
                      isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    }`}
                  >
                    <Quote className="w-8 h-8 text-primary mx-auto mb-4 rotate-180" />
                    <p className="font-playfair text-lg md:text-xl text-secondary-foreground italic leading-relaxed mb-4">
                      "History doesn't change by noise. It changes when brave people build bridges where the world built borders."
                    </p>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-3" />
                    <p className="font-montserrat text-sm text-secondary-foreground font-semibold">
                      Prince Anthony Bart-Appiah
                    </p>
                    <p className="font-montserrat text-xs text-secondary-foreground/70">
                      Founder, TheBridgeZone Global
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Quote className="w-8 h-8 text-primary rotate-180" />
                <h3 className="font-playfair text-2xl font-bold text-foreground">
                  A Message from Our Founder
                </h3>
              </div>

              <blockquote className="relative">
                <p className="font-montserrat text-lg text-foreground/80 leading-relaxed italic">
                  "TheBridgeZone Global is not just about reconnecting Africa with its 
                  diaspora – it's about creating a global family where culture, opportunity, 
                  and empowerment know no borders."
                </p>
              </blockquote>

              <div className="flex items-center gap-4 pt-4">
                <div className="w-16 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green" />
                <div>
                  <p className="font-playfair font-bold text-foreground">
                    Prince Anthony Bart-Appiah
                  </p>
                  <p className="font-montserrat text-sm text-muted-foreground">
                    Founder, TheBridgeZone Global
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderMessage;
