import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import ParallaxSection from '@/components/ParallaxSection';
import FloatingElements from '@/components/FloatingElements';
import { GraduationCap, BookOpen, Award, Users, CheckCircle, Globe, UserCheck, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import mentorshipSession from '@/assets/mentorship-session.png';
import eventUbuntuClass from '@/assets/event-ubuntu-class.jpg';
import diasporaAlliance from '@/assets/diaspora-alliance.png';
import africaConnections from '@/assets/africa-connections.png';

const educationPrograms = [
  {
    icon: BookOpen,
    title: 'Cultural Literacy',
    description: 'Discover the richness of Africa\'s history, traditions, and its contributions to global civilization.',
    features: [
      'African history workshops',
      'Traditional arts and crafts',
      'Language preservation programs',
      'Heritage documentation projects'
    ],
    color: 'from-highlight to-highlight/60',
  },
  {
    icon: UserCheck,
    title: 'Youth Mentorship',
    description: 'Our mentorship programs focus on guiding young people, both within Africa and in the diaspora, to embrace leadership, self-confidence, and pride in their heritage.',
    features: [
      'One-on-one mentorship matching',
      'Leadership development workshops',
      'Career guidance and counseling',
      'Personal branding and confidence building'
    ],
    color: 'from-primary to-primary/60',
  },
  {
    icon: Handshake,
    title: 'Cross-Cultural Exchange',
    description: 'We work closely with educational institutions to foster international collaborations that connect students, professionals, and communities from both Africa and the diaspora.',
    features: [
      'Student exchange programs',
      'Academic partnerships',
      'Professional networking',
      'Research collaborations'
    ],
    color: 'from-accent to-accent/60',
  },
  {
    icon: Award,
    title: 'Scholarship Programs',
    description: 'Providing educational opportunities for deserving students across Ghana and the diaspora, breaking barriers to quality education.',
    features: [
      'Full tuition scholarships',
      'Learning materials support',
      'Academic mentorship',
      'Career placement assistance'
    ],
    color: 'from-ghana-gold to-primary',
  },
];

const impactStats = [
  { number: '500+', label: 'Students Empowered' },
  { number: '20+', label: 'Scholarships Awarded' },
  { number: '15', label: 'Partner Institutions' },
  { number: '8', label: 'Countries Reached' },
];

const Education = () => {
  return (
    <Layout>
      <PageHeader
        title="Education"
        subtitle="Empowering youth through creative education, cultural literacy, and cross-continental exchange."
      />

      {/* Mission Statement */}
      <section className="py-20 relative overflow-hidden">
        <FloatingElements density="low" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto text-center">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Our Educational Mission
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                Reconnecting Through Knowledge
              </h2>
              <p className="font-montserrat text-lg text-muted-foreground leading-relaxed">
                Our educational initiatives are at the core of our mission to reconnect Africans and their diaspora, 
                while preserving African heritage and empowering future generations. We offer a variety of programs, 
                workshops, and partnerships aimed at promoting learning, awareness, and growth.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview with Image */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="fade-right">
              <div>
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  Education Programs
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Investing in Tomorrow's Leaders
                </h2>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-4">
                  Education is the foundation of sustainable development. At Bridge Zone Global, 
                  we believe in nurturing talent and providing opportunities for young people 
                  to reach their full potential while staying connected to their roots.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  Our education initiatives focus on cultural literacy, leadership development, 
                  and cross-cultural exchange – equipping youth with the skills and knowledge 
                  they need to succeed in a globalized world while honoring their heritage.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {impactStats.map((stat, index) => (
                    <ScrollReveal key={stat.label} animation="zoom-in" delay={index * 100}>
                      <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
                        <p className="font-playfair text-2xl font-bold text-primary">{stat.number}</p>
                        <p className="font-montserrat text-xs text-muted-foreground">{stat.label}</p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-highlight/20 to-primary/10 rounded-3xl blur-2xl" />
                <img
                  src={mentorshipSession}
                  alt="Mentorship session with African heritage"
                  className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -left-6 bg-background p-4 rounded-xl shadow-lg border border-border animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-highlight/20 rounded-full flex items-center justify-center">
                      <Globe className="w-6 h-6 text-highlight" />
                    </div>
                    <div>
                      <p className="font-montserrat text-xs text-muted-foreground">Global Reach</p>
                      <p className="font-playfair font-bold text-foreground">8 Countries</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Education Programs
              </h2>
              <p className="font-montserrat text-muted-foreground">
                Comprehensive programs designed to nurture talent, build skills, and preserve heritage.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {educationPrograms.map((program, index) => (
              <ScrollReveal key={program.title} animation="fade-up" delay={index * 100}>
                <div className="group relative bg-card border border-border rounded-2xl p-8 hover-lift h-full overflow-hidden">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${program.color} opacity-10 rounded-full blur-3xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-150`} />
                  
                  <div className="relative z-10">
                    <div className={`w-14 h-14 bg-gradient-to-br ${program.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <program.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-3">
                      {program.title}
                    </h3>
                    <p className="font-montserrat text-muted-foreground mb-6">
                      {program.description}
                    </p>
                    <ul className="space-y-2">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 font-montserrat text-sm text-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Feature Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="fade-right">
              <div className="relative">
                <img
                  src={eventUbuntuClass}
                  alt="Educational classroom session"
                  className="rounded-2xl shadow-xl w-full object-cover object-top aspect-[4/3]"
                />
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Learning Through Experience
                </h3>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  Our educational approach combines classroom learning with immersive cultural experiences. 
                  Students don't just learn about African history and traditions – they live them through 
                  village visits, elder storytelling sessions, and hands-on participation in traditional practices.
                </p>
                <div className="space-y-4">
                  {['Experiential learning journeys', 'Elder wisdom sessions', 'Traditional skills workshops', 'Community immersion programs'].map((item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-montserrat text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Connecting Cultures Visual */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="zoom-in">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={africaConnections}
                alt="Connecting cultures, building futures"
                className="w-full object-cover aspect-[16/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent flex items-end">
                <div className="p-8 md:p-12">
                  <h3 className="font-playfair text-2xl md:text-4xl font-bold text-white mb-4">
                    Connecting Cultures. Building Futures.
                  </h3>
                  <p className="font-montserrat text-white/90 max-w-2xl">
                    Through education, we bridge continents and generations, creating pathways for 
                    cultural exchange and mutual understanding between Africa and its global diaspora.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Parallax CTA */}
      <ParallaxSection
        backgroundImage={diasporaAlliance}
        speed={0.3}
        className="py-32"
        overlayOpacity={0.7}
      >
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <ScrollReveal animation="zoom-in">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-6">
              Support Education Initiatives
            </h2>
            <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Your contribution can help transform lives through education. 
              Join us in empowering the next generation of leaders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild className="hover-scale">
                <Link to="/donate">Donate Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                <Link to="/contact">Learn More</Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </ParallaxSection>
    </Layout>
  );
};

export default Education;
