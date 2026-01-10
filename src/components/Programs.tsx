import { MapPin, Plane, GraduationCap, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import communityPortrait from '@/assets/community-portrait.png';

const programs = [
  {
    icon: Plane,
    title: 'Homecoming Tours',
    description: 'Immersive cultural experiences that bring the diaspora back to the motherland, fostering deep connections with local communities.',
  },
  {
    icon: GraduationCap,
    title: 'Educational Exchange',
    description: 'Scholarship programs and educational partnerships that bridge knowledge gaps and create opportunities for students.',
  },
  {
    icon: Handshake,
    title: 'Community Outreach',
    description: 'Grassroots initiatives that directly impact local communities through healthcare, infrastructure, and support services.',
  },
  {
    icon: MapPin,
    title: 'Cultural Preservation',
    description: 'Programs dedicated to documenting, preserving, and sharing the rich cultural heritage of African communities.',
  },
];

const Programs = () => {
  return (
    <section id="programs" className="py-24 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            What We Do
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mx-auto mb-6" />
          <p className="font-montserrat text-secondary-foreground/80 max-w-2xl mx-auto">
            Our programs are designed to create lasting impact, fostering connections 
            that transcend borders and generations.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="group flex gap-6 p-6 rounded-xl bg-secondary-foreground/5 border border-secondary-foreground/10 hover:bg-secondary-foreground/10 transition-all duration-300"
            >
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-300">
                  <program.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-playfair text-xl font-bold mb-2">
                  {program.title}
                </h3>
                <p className="font-montserrat text-sm text-secondary-foreground/70 leading-relaxed">
                  {program.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Image & CTA */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6">
            <h3 className="font-playfair text-2xl md:text-3xl font-bold">
              Making A Real Difference
            </h3>
            <p className="font-montserrat text-secondary-foreground/80 leading-relaxed">
              Every initiative we undertake is rooted in our commitment to creating 
              meaningful, sustainable change. From facilitating life-changing journeys 
              to the homeland to supporting educational opportunities for underserved 
              communities, our work touches lives across continents.
            </p>
            <p className="font-montserrat text-secondary-foreground/80 leading-relaxed">
              Join us in building bridges that will last for generations. Together, 
              we can write a new chapter in the story of the African diaspora.
            </p>
            <div className="pt-4">
              <Button variant="gold" size="lg" asChild>
                <a href="#involved">Join Our Mission</a>
              </Button>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative group">
            <div className="absolute -inset-4 bg-primary/10 rounded-2xl transform -rotate-3 transition-transform group-hover:-rotate-6" />
            <img
              src={communityPortrait}
              alt="Community leader smiling"
              className="relative rounded-xl shadow-xl w-full h-[400px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
