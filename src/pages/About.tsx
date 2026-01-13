import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import FloatingElements from '@/components/FloatingElements';
import ParallaxSection from '@/components/ParallaxSection';
import { Heart, Globe, Users, Target, Lightbulb, Award, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import founderImage from '@/assets/founder.png';
import communityMeetingEdited from '@/assets/community-meeting-edited.jpg';
import heroCommunity from '@/assets/hero-community.png';

const values = [
  {
    icon: Heart,
    title: 'Community First',
    description: 'Every initiative centers on uplifting communities and creating lasting positive change.',
  },
  {
    icon: Globe,
    title: 'Cultural Bridge',
    description: 'We connect the African diaspora with their heritage through meaningful experiences.',
  },
  {
    icon: Users,
    title: 'Unity in Diversity',
    description: 'Celebrating the rich tapestry of African cultures while building global connections.',
  },
  {
    icon: Target,
    title: 'Impact Driven',
    description: 'Measurable outcomes that transform lives and empower future generations.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Creative solutions to bridge gaps and create opportunities for development.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Commitment to the highest standards in all our programs and partnerships.',
  },
];

const milestones = [
  { year: '2017', title: 'Foundation', description: 'TheBridgeZone Global was founded by Prince Anthony Bart-Appiah' },
  { year: '2019', title: 'Year of Return', description: 'Participated in Ghana\'s historic diaspora engagement initiative' },
  { year: '2023', title: 'Panama Partnership', description: 'Ghana-Panama Parliamentary Friendship Agreement established' },
  { year: '2026', title: 'Akwamu Rising', description: 'Launching strategic campaign across the United States' },
];

const About = () => {
  return (
    <Layout>
      <PageHeader
        title="About Us"
        subtitle="Reconnecting Africa with its global diaspora through culture, education, and community empowerment."
      />

      {/* Mission & Vision */}
      <section className="py-20 relative overflow-hidden">
        <FloatingElements variant="circles" />
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <ScrollReveal animation="fade-right">
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  Our Purpose
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Mission & Vision
                </h2>
              </ScrollReveal>
              
              <div className="space-y-6">
                <ScrollReveal animation="fade-up" delay={100}>
                  <div className="p-6 bg-card border border-border rounded-xl hover-lift group">
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                      <span className="w-3 h-3 bg-primary rounded-full group-hover:scale-125 transition-transform" />
                      Our Mission
                    </h3>
                    <p className="font-montserrat text-muted-foreground leading-relaxed">
                      To bridge the gap between Africa and its global diaspora by creating meaningful 
                      connections through heritage tourism, cultural exchange, education, and economic 
                      empowerment programs. We believe that <strong className="text-primary">"All Roads Lead To Ghana"</strong> – 
                      a philosophy that guides our work in reconnecting communities with their ancestral roots.
                    </p>
                  </div>
                </ScrollReveal>
                
                <ScrollReveal animation="fade-up" delay={200}>
                  <div className="p-6 bg-card border border-border rounded-xl hover-lift group">
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                      <span className="w-3 h-3 bg-accent rounded-full group-hover:scale-125 transition-transform" />
                      Our Vision
                    </h3>
                    <p className="font-montserrat text-muted-foreground leading-relaxed">
                      A world where every member of the African diaspora has the opportunity to 
                      reconnect with their heritage, where cultural bridges foster economic 
                      development, and where communities across continents work together to 
                      create a prosperous and united future.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
            
            <ScrollReveal animation="fade-left" delay={300}>
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                <img
                  src={communityMeetingEdited}
                  alt="Bridge Zone community gathering"
                  className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02]"
                />
                {/* Floating stat */}
                <div className="absolute -bottom-6 -left-6 bg-card shadow-xl rounded-2xl p-4 border border-border animate-float">
                  <p className="font-playfair text-3xl font-bold text-primary">7+</p>
                  <p className="font-montserrat text-xs text-muted-foreground">Years of Impact</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Our Journey
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                Key Milestones
              </h2>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-highlight" />
              
              {milestones.map((milestone, index) => (
                <ScrollReveal 
                  key={milestone.year} 
                  animation={index % 2 === 0 ? 'fade-right' : 'fade-left'} 
                  delay={index * 150}
                >
                  <div className={`relative flex items-center gap-8 mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content */}
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'} pl-20 md:pl-0`}>
                      <div className="bg-card border border-border rounded-xl p-6 hover-lift inline-block">
                        <span className="font-playfair text-2xl font-bold text-primary">{milestone.year}</span>
                        <h3 className="font-playfair text-lg font-bold text-foreground mt-1">{milestone.title}</h3>
                        <p className="font-montserrat text-sm text-muted-foreground mt-2">{milestone.description}</p>
                      </div>
                    </div>
                    
                    {/* Dot */}
                    <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-5 h-5 bg-primary rounded-full border-4 border-background shadow-lg" />
                    
                    {/* Spacer for alternating layout */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="fade-right" className="order-2 lg:order-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl blur-2xl opacity-60" />
                <img
                  src={founderImage}
                  alt="Prince Anthony Bart-Appiah, Founder"
                  className="relative rounded-2xl shadow-xl w-full object-cover aspect-[3/4] max-w-md mx-auto transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background shadow-lg px-6 py-3 rounded-full border border-border">
                  <p className="font-montserrat text-xs uppercase tracking-widest text-primary font-medium text-center">Founder</p>
                  <p className="font-playfair text-sm text-foreground font-medium">Prince Anthony Bart-Appiah</p>
                </div>
              </div>
            </ScrollReveal>
            
            <div className="order-1 lg:order-2">
              <ScrollReveal animation="fade-left">
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  Our Story
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  How It Started
                </h2>
              </ScrollReveal>
              
              <div className="space-y-4 font-montserrat text-muted-foreground leading-relaxed">
                <ScrollReveal animation="fade-up" delay={100}>
                  <p>
                    TheBridgeZone Global was founded in 2017 by <strong className="text-foreground">Prince Anthony 
                    Bart-Appiah</strong>, a Ghanaian royal, entrepreneur, and cultural diplomat from the Akwamu 
                    Traditional Family of Ghana. He is a grandson of Nana Afrakoma II, Queenmother of the 
                    Akwamu Traditional Area, and a nephew of the reigning Omanhene (paramount chief) of Akwamu.
                  </p>
                </ScrollReveal>
                <ScrollReveal animation="fade-up" delay={200}>
                  <p>
                    Educated at the University of Greenwich and the London Academy of Diplomacy, Prince Anthony 
                    served in the British Army before transitioning to public service roles in the UK. He later 
                    worked in the National Health Service before entering the media and creative industries.
                  </p>
                </ScrollReveal>
                <ScrollReveal animation="fade-up" delay={300}>
                  <p>
                    Today, Prince Anthony also serves as president of <strong className="text-foreground">AfroPanama 
                    International</strong>, strengthening ties between West Africa and Afro-descendant 
                    communities in Latin America. His work led to the establishment of the Ghana-Panama 
                    Parliamentary Friendship Agreement in 2023.
                  </p>
                </ScrollReveal>
                <ScrollReveal animation="fade-up" delay={400}>
                  <Button variant="outline" asChild className="mt-4 hover-scale">
                    <Link to="/team" className="flex items-center gap-2">
                      Meet Our Team <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-muted/30 relative overflow-hidden">
        <FloatingElements variant="mixed" />
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                What Guides Us
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                Our Core Values
              </h2>
              <p className="font-montserrat text-muted-foreground">
                These principles guide everything we do at TheBridgeZone Global.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} animation="zoom-in" delay={index * 100}>
                <div className="group p-6 bg-card border border-border rounded-xl hover-lift h-full">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="font-montserrat text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Parallax CTA */}
      <ParallaxSection
        backgroundImage={heroCommunity}
        speed={0.3}
        className="py-32"
        overlayOpacity={0.75}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <ScrollReveal animation="zoom-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Mission
            </h2>
            <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Together, we can build bridges that reconnect communities and create lasting change across generations.
            </p>
            <Button variant="gold" size="lg" asChild className="hover-scale">
              <Link to="/get-involved">Get Involved</Link>
            </Button>
          </ScrollReveal>
        </div>
      </ParallaxSection>

      {/* Ghana Colors Divider */}
      <div className="flex justify-center py-8">
        <div className="flex gap-0">
          <div className="w-12 h-1 bg-ghana-red rounded-l-full" />
          <div className="w-12 h-1 bg-ghana-gold" />
          <div className="w-12 h-1 bg-ghana-green rounded-r-full" />
        </div>
      </div>
    </Layout>
  );
};

export default About;
