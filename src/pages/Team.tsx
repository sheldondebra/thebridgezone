import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import founderImage from '@/assets/founder.png';

const teamMembers = [
  {
    name: 'Prince Anthony Bart-Appiah',
    role: 'Founder',
    bio: 'A Ghanaian royal from the Akwamu Traditional Family, entrepreneur, and cultural diplomat. Educated at the University of Greenwich and the London Academy of Diplomacy. Founder of The BridgeZone Global and President of AfroPanama International.',
    image: founderImage,
    featured: true,
  },
  {
    name: 'Mrs. Asor Kyei',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Leading our strategic operations and organizational growth with extensive experience in nonprofit management and community development.',
    image: null,
    featured: false,
  },
  {
    name: 'Hope Sullivan',
    role: 'Director of International Affairs & Head of Fundraising',
    bio: 'Spearheading our international partnerships and fundraising initiatives to expand our global reach and impact.',
    image: null,
    featured: false,
  },
  {
    name: 'Bright Adase',
    role: 'Director of Operations (Ghana)',
    bio: 'Managing our on-ground operations in Ghana, ensuring seamless program delivery and community engagement.',
    image: null,
    featured: false,
  },
  {
    name: 'Anne Mathis',
    role: 'Director of Partnerships',
    bio: 'Building strategic alliances with organizations, governments, and communities to amplify our collective impact.',
    image: null,
    featured: false,
  },
  {
    name: 'Jaziel Mensah',
    role: 'PR / Social Media',
    bio: 'Crafting our brand narrative and managing digital presence to connect with audiences worldwide.',
    image: null,
    featured: false,
  },
];

const Team = () => {
  const founder = teamMembers.find((m) => m.featured);
  const leadership = teamMembers.filter((m) => !m.featured);

  return (
    <Layout>
      <PageHeader
        title="Our Team"
        subtitle="Meet the dedicated individuals driving our mission forward."
      />

      {/* Founder Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={founder?.image || ''}
                    alt={founder?.name}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
                </div>
              </div>
              
              <div>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-montserrat font-semibold uppercase tracking-wider rounded-full mb-4 animate-float">
                  {founder?.role}
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {founder?.name}
                </h2>
                <div className="w-16 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mb-6" />
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  {founder?.bio}
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  In May 2022, Prince Anthony married Kayra Harding, who at the time served as 
                  Vice President of the National Assembly of Panama. The wedding incorporated 
                  elements of Akwamu royal tradition and Panamanian cultural practices, 
                  symbolizing the bridges he continues to build between cultures.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Leadership Team
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Meet Our Leaders
            </h2>
            <p className="font-montserrat text-muted-foreground">
              A dedicated team of professionals committed to our mission.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <div
                key={member.name}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                {/* Placeholder Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 via-muted to-accent/10 flex items-center justify-center relative overflow-hidden">
                  <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-4 border-background shadow-lg">
                    <span className="font-playfair text-3xl font-bold text-primary">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-primary/10 rounded-full blur-xl" />
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-accent/10 rounded-full blur-lg" />
                </div>
                
                <div className="p-6 text-center">
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="font-montserrat text-xs text-primary font-semibold uppercase tracking-wider mb-4">
                    {member.role}
                  </p>
                  <p className="font-montserrat text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Want to Join Our Team?
            </h2>
            <p className="font-montserrat text-muted-foreground mb-8">
              We're always looking for passionate individuals who share our vision 
              of reconnecting communities and building cultural bridges.
            </p>
            <Button variant="gold" size="lg" asChild>
              <a href="/contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
