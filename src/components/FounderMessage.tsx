import { useState } from 'react';
import { Quote, X } from 'lucide-react';
import founderImage from '@/assets/founder.png';

const FounderMessage = () => {
  const [showQuote, setShowQuote] = useState(false);

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Founder Image with Click Quote */}
            <div className="relative group">
              <div 
                className="relative overflow-hidden rounded-xl cursor-pointer"
                onClick={() => setShowQuote(true)}
              >
                <img
                  src={founderImage}
                  alt="Prince Anthony Bart-Appiah - Founder"
                  className="relative rounded-xl shadow-xl w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Click hint overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center rounded-xl">
                  <span className="text-white/0 group-hover:text-white/90 text-sm font-montserrat transition-all duration-300 bg-black/50 px-3 py-1 rounded-full">
                    Click for quote
                  </span>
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

      {/* Quote Modal */}
      {showQuote && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setShowQuote(false)}
        >
          <div 
            className="relative max-w-lg w-full bg-secondary rounded-2xl p-8 shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowQuote(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-secondary-foreground/20 transition-colors"
            >
              <X className="w-4 h-4 text-secondary-foreground" />
            </button>
            
            <Quote className="w-10 h-10 text-primary mx-auto mb-6 rotate-180" />
            
            <p className="font-playfair text-xl md:text-2xl text-secondary-foreground italic leading-relaxed text-center mb-6">
              "History doesn't change by noise. It changes when brave people build bridges where the world built borders."
            </p>
            
            <div className="w-16 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-4" />
            
            <div className="text-center">
              <p className="font-montserrat text-sm text-secondary-foreground font-semibold">
                Prince Anthony Bart-Appiah
              </p>
              <p className="font-montserrat text-xs text-secondary-foreground/70">
                Founder, TheBridgeZone Global
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FounderMessage;
