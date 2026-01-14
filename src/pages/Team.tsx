import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import FloatingElements from '@/components/FloatingElements';
import { Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import founderImage from '@/assets/founder.png';
import hopeSullivan from '@/assets/hope-sullivan.jpg';
import anneMathis from '@/assets/anne-mathis-new.jpg';
import asorKyei from '@/assets/asor-kyei.jpg';
import brightAdase from '@/assets/bright-adase.jpg';
import jazielMensah from '@/assets/jaziel-mensah.jpg';

const teamMembers = [
  {
    name: 'Prince Anthony Bart-Appiah',
    role: 'Founder',
    bio: 'A Ghanaian royal, entrepreneur, and cultural diplomat from the Akwamu Traditional Family in Ghana\'s Eastern Region. A grandson of Nana Afrakoma II, Queenmother of Akwamu, and nephew of the reigning Omanhene, Prince Anthony was educated in the United Kingdom at the University of Greenwich and the London Academy of Diplomacy, with additional training in media production and digital content. He served in the British Army and later held public service roles within the UK\'s National Health Service before transitioning into media and creative work as a talent manager and digital content editor.',
    extendedBio: 'In 2017, Prince Anthony founded The BridgeZone Global, an organization dedicated to connecting Africa with its global diaspora through heritage tourism, education, investment, and cultural exchange, working with institutions such as the Ghana Tourism Authority. He also serves as President of AfroPanama International, strengthening cultural and historical ties between West Africa and Afro-descendant communities in Latin America, and was instrumental in establishing a Ghana–Panama Parliamentary Friendship Agreement in 2023. In 2022, he married Kayra Harding in a ceremony blending Akwamu and Panamanian traditions. His work aligns closely with Ghana\'s Year of Return and Beyond the Return initiatives, focusing on heritage tourism and historical reinterpretation, earning him international recognition for his contributions to cultural diplomacy.',
    image: founderImage,
    featured: true,
  },
  {
    name: 'Mrs. Assor Kyei',
    role: 'Chief Executive Officer (CEO)',
    bio: 'Leading our strategic operations and organizational growth with extensive experience in nonprofit management and community development. Mrs. Kyei brings decades of expertise in organizational leadership, ensuring Bridge Zone Global delivers on its mission to connect the diaspora with their heritage.',
    image: asorKyei,
    featured: false,
  },
  {
    name: 'Hope Sullivan',
    role: 'Director of International Affairs & Head of Fundraising',
    bio: 'Spearheading our international partnerships and fundraising initiatives to expand our global reach and impact. Hope leads efforts to build sustainable funding streams and cultivate relationships with donors, foundations, and international partners.',
    image: hopeSullivan,
    imagePosition: 'object-[center_25%]',
    featured: false,
  },
  {
    name: 'Bright Adase',
    role: 'Director of Operations (Ghana)',
    bio: 'Managing our on-ground operations in Ghana, ensuring seamless program delivery and community engagement. Bright coordinates local partnerships, logistics, and ensures every visitor experiences the authentic warmth of Ghanaian hospitality.',
    image: brightAdase,
    featured: false,
  },
  {
    name: 'Anne Mathis',
    role: 'Director of Partnerships',
    bio: 'Building strategic alliances with organizations, governments, and communities to amplify our collective impact. Anne identifies collaboration opportunities and nurtures relationships that advance our shared vision of diaspora reconnection.',
    image: anneMathis,
    featured: false,
  },
  {
    name: 'Jaziel Mensah',
    role: 'PR / Social Media',
    bio: 'Crafting our brand narrative and managing digital presence to connect with audiences worldwide. Jaziel creates compelling content that tells the stories of diaspora homecoming and cultural connection.',
    image: jazielMensah,
    imagePosition: 'object-[center_20%]',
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
      <section className="py-20 relative overflow-hidden">
        <FloatingElements variant="circles" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <ScrollReveal animation="fade-right" duration={800}>
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={founder?.image || ''}
                      alt={founder?.name}
                      className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent" />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -right-4 top-8 bg-primary text-primary-foreground px-4 py-2 rounded-full font-montserrat text-xs font-semibold uppercase tracking-wider shadow-lg animate-bounce-subtle">
                    Akwamu Royal Family
                  </div>
                </div>
              </ScrollReveal>
              
              <ScrollReveal animation="fade-left" delay={200} duration={800}>
                <div>
                  <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-primary/20 to-accent/10 text-primary text-xs font-montserrat font-semibold uppercase tracking-wider rounded-full mb-4 animate-shimmer">
                    {founder?.role}
                  </span>
                  <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {founder?.name}
                  </h2>
                  <div className="w-20 h-1 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green mb-6 rounded-full" />
                  <p className="font-montserrat text-muted-foreground leading-relaxed mb-4">
                    {founder?.bio}
                  </p>
                  <p className="font-montserrat text-muted-foreground leading-relaxed">
                    {(founder as any)?.extendedBio}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        <FloatingElements variant="dots" />
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Leadership Team
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                Meet Our Leaders
              </h2>
              <p className="font-montserrat text-muted-foreground">
                A dedicated team of professionals committed to bridging continents and cultures.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <ScrollReveal
                key={member.name}
                animation="zoom-in"
                delay={index * 100}
              >
                <div className="group bg-card border border-border rounded-2xl overflow-hidden hover-lift">
                  {/* Image Section */}
                  <div className="aspect-[4/3] relative overflow-hidden">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${(member as any).imagePosition || 'object-center'}`}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/20 via-muted to-accent/10 flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-4 border-background shadow-lg group-hover:scale-110 transition-transform duration-500">
                          <span className="font-playfair text-3xl font-bold text-primary">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                    )}
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  <div className="p-6 text-center relative">
                    {/* Decorative line */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-ghana-red via-ghana-gold to-ghana-green" />
                    
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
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
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
                Want to Join Our Team?
              </h2>
              <p className="font-montserrat text-muted-foreground mb-8">
                We're always looking for passionate individuals who share our vision 
                of reconnecting communities and building cultural bridges.
              </p>
              <Button variant="gold" size="lg" asChild className="hover-scale">
                <a href="/contact">Get in Touch</a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Team;
