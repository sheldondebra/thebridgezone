import { Heart, Users, Globe, BookOpen } from 'lucide-react';
import communityMeeting from '@/assets/community-meeting.png';

const pillars = [
  {
    icon: Heart,
    title: 'Heritage',
    description: 'Preserving and celebrating the rich cultural traditions of Africa.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Building bridges between African communities worldwide.',
  },
  {
    icon: Globe,
    title: 'Connection',
    description: 'Facilitating meaningful exchanges between diaspora and homeland.',
  },
  {
    icon: BookOpen,
    title: 'Education',
    description: 'Empowering through knowledge and skill development.',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-background kente-pattern">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            About The Foundation
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-6" />
          <p className="font-montserrat text-muted-foreground max-w-2xl mx-auto">
            The BridgeZone Foundation is a nonprofit organization dedicated to reconnecting 
            Africa with its global diaspora through culture, education, and community empowerment.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6" />
            <img
              src={communityMeeting}
              alt="BridgeZone community meeting"
              className="relative rounded-xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-secondary">
              Building Bridges Across Oceans
            </h3>
            <p className="font-montserrat text-muted-foreground leading-relaxed">
              For centuries, the African diaspora has been scattered across the globe, carrying 
              with them the rich heritage of their ancestral homeland. The BridgeZone Foundation 
              serves as a vital link, creating pathways for cultural exchange, economic 
              collaboration, and community building.
            </p>
            <p className="font-montserrat text-muted-foreground leading-relaxed">
              Through immersive experiences, educational programs, and grassroots initiatives, 
              we empower individuals to reconnect with their roots while contributing to the 
              development of African communities. Our vision is a world where every person of 
              African descent feels connected to their heritage.
            </p>
            <div className="pt-4">
              <span className="inline-block font-playfair italic text-lg text-primary">
                "All Roads Lead To Ghana"
              </span>
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="group bg-card p-6 rounded-xl shadow-sm hover-lift hover:shadow-lg transition-all duration-300 border border-border"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <pillar.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-playfair text-xl font-bold text-secondary mb-2">
                {pillar.title}
              </h4>
              <p className="font-montserrat text-sm text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
