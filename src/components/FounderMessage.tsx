import { Quote } from 'lucide-react';
import founderImage from '@/assets/founder.png';

const FounderMessage = () => {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Founder Image */}
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-br from-ghana-red via-ghana-gold to-ghana-green rounded-2xl opacity-20 blur-sm group-hover:opacity-30 transition-opacity duration-500" />
              <img
                src={founderImage}
                alt="Prince Anthony Bart-Appiah - Founder"
                className="relative rounded-xl shadow-xl w-full aspect-square object-cover"
              />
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
                  "The BridgeZone Foundation is not just about reconnecting Africa with its 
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
                    Founder, The BridgeZone Foundation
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
