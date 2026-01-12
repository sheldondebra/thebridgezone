import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import communityMeetingEdited from '@/assets/community-meeting-edited.jpg';
import founderImage from '@/assets/founder.png';

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">About Us</p>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Story & Mission
          </h2>
          <p className="font-montserrat text-muted-foreground text-lg">
            Bridge Zone Global is a nonprofit organization dedicated to reconnecting 
            Africa with its global diaspora through culture, education, and community empowerment.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src={communityMeetingEdited}
                alt="Bridge Zone community gathering"
                className="w-full h-[400px] lg:h-[480px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -right-6 lg:-right-8 bg-card p-6 rounded-xl shadow-xl border border-border max-w-[200px]">
              <p className="font-playfair text-3xl font-bold text-primary mb-1">2015</p>
              <p className="font-montserrat text-sm text-muted-foreground">Year Founded</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground">
              Building Bridges Across Oceans
            </h3>
            <p className="font-montserrat text-muted-foreground leading-relaxed">
              For centuries, the African diaspora has been scattered across the globe, carrying 
              with them the rich heritage of their ancestral homeland. Bridge Zone Global 
              serves as a vital link, creating pathways for cultural exchange, economic 
              collaboration, and community building.
            </p>
            <p className="font-montserrat text-muted-foreground leading-relaxed">
              Through immersive experiences, educational programs, and grassroots initiatives, 
              we empower individuals to reconnect with their roots while contributing to the 
              development of African communities. Our vision is a world where every person of 
              African descent feels connected to their heritage.
            </p>
            
            {/* Quote */}
            <div className="border-l-4 border-primary pl-6 py-2">
              <p className="font-playfair italic text-lg text-foreground mb-2">
                "All Roads Lead To Ghana"
              </p>
              <p className="font-montserrat text-sm text-muted-foreground">— Our founding belief</p>
            </div>

            <Button variant="gold" size="lg" asChild>
              <a href="#programs" className="inline-flex items-center gap-2">
                Explore Our Programs
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </div>

        {/* Leadership Preview */}
        <div className="bg-card rounded-2xl p-8 lg:p-12 border border-border">
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <p className="font-montserrat text-sm uppercase tracking-[0.2em] text-primary mb-3">Leadership</p>
              <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">
                Meet Our Founder
              </h3>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                Prince Anthony Bart-Appiah founded Bridge Zone Global with a vision to create 
                meaningful connections between the African diaspora and their ancestral homeland. 
                His leadership has guided thousands on their journey of cultural rediscovery.
              </p>
              <Button variant="outline" size="sm" asChild>
                <a href="#" className="inline-flex items-center gap-2">
                  Read Full Bio
                  <ArrowRight className="w-4 h-4" />
                </a>
              </Button>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-48 h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-primary/20">
                  <img
                    src={founderImage}
                    alt="Prince Anthony Bart-Appiah, Founder"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-background px-4 py-1.5 rounded-full border border-border shadow-sm">
                  <p className="font-montserrat text-xs font-medium text-foreground whitespace-nowrap">
                    Founder & President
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

export default About;
