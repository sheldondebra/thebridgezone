import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import ParallaxSection from '@/components/ParallaxSection';
import FloatingElements from '@/components/FloatingElements';
import { Heart, Home, Droplet, BookOpen, Users, Stethoscope, Wrench, GraduationCap, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import communityPortrait from '@/assets/community-portrait.png';
import mentorshipSession from '@/assets/mentorship-session.png';
import diasporaAlliance from '@/assets/diaspora-alliance.png';
import africaConnections from '@/assets/africa-connections.png';

const charityInitiatives = [
  {
    icon: GraduationCap,
    title: 'Educational Support',
    description: 'We provide scholarships, educational materials, and resources to disadvantaged students to help shape a better future through knowledge.',
    features: [
      'Full and partial scholarships',
      'School supplies and uniforms',
      'Learning materials and textbooks',
      'After-school tutoring programs'
    ],
    impact: '1,000+ students supported',
    color: 'from-highlight to-highlight/60',
  },
  {
    icon: Stethoscope,
    title: 'Health and Wellness Programs',
    description: 'We facilitate health programs such as medical camps, vaccination drives, and essential healthcare services to communities in need.',
    features: [
      'Mobile medical clinics',
      'Vaccination campaigns',
      'Maternal health services',
      'Health education workshops'
    ],
    impact: '5,000+ patients served',
    color: 'from-primary to-primary/60',
  },
  {
    icon: Wrench,
    title: 'Community Development',
    description: 'Our projects focus on enhancing local infrastructure, providing vocational training, and improving economic opportunities for marginalized populations.',
    features: [
      'Infrastructure improvements',
      'Vocational training centers',
      'Microfinance initiatives',
      'Agricultural support programs'
    ],
    impact: '15+ projects completed',
    color: 'from-accent to-accent/60',
  },
  {
    icon: Droplet,
    title: 'Clean Water Initiative',
    description: 'Providing access to clean, safe drinking water in rural areas through well construction and water purification systems.',
    features: [
      'Borehole construction',
      'Water purification systems',
      'Community water management',
      'Sanitation education'
    ],
    impact: '10 wells constructed',
    color: 'from-ghana-gold to-primary',
  },
];

const donationTiers = [
  { amount: '$25', description: 'School supplies for 5 students' },
  { amount: '$100', description: 'Clean water for a family for a year' },
  { amount: '$500', description: 'Fund a medical mission day' },
  { amount: '$1,000', description: 'Sponsor a student for a year' },
];

const Charity = () => {
  return (
    <Layout>
      <PageHeader
        title="Charity & Outreach"
        subtitle="Making a difference through humanitarian initiatives and sustainable community support."
      />

      {/* Mission Statement */}
      <section className="py-20 relative overflow-hidden">
        <FloatingElements density="low" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <ScrollReveal animation="fade-up">
            <div className="max-w-4xl mx-auto text-center">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Uplifting Communities
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mt-4 mb-6">
                Creating Lasting Impact
              </h2>
              <p className="font-montserrat text-lg text-muted-foreground leading-relaxed">
                Our charity initiatives are focused on uplifting underserved communities across Africa, 
                supporting their journey toward sustainable development and improved living conditions. 
                Through key projects and partnerships, we aim to create long-lasting positive impacts.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="fade-right">
              <div>
                <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                  Giving Back
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Compassion in Action
                </h2>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-4">
                  At Bridge Zone Global, charity is at the heart of our mission. We believe 
                  that true connection means giving back to the communities we serve. Our 
                  humanitarian initiatives address immediate needs while building sustainable 
                  solutions for the future.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  From healthcare outreach to clean water projects, every initiative is 
                  designed to create lasting positive change in the lives of those we serve.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-accent/10 rounded-xl p-4 text-center hover-lift">
                    <p className="font-playfair text-3xl font-bold text-accent">$250K+</p>
                    <p className="font-montserrat text-xs text-muted-foreground">Funds Raised</p>
                  </div>
                  <div className="bg-accent/10 rounded-xl p-4 text-center hover-lift">
                    <p className="font-playfair text-3xl font-bold text-accent">20+</p>
                    <p className="font-montserrat text-xs text-muted-foreground">Communities Served</p>
                  </div>
                </div>
                
                <Button variant="gold" size="lg" asChild>
                  <Link to="/donate">Support Our Work</Link>
                </Button>
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl blur-2xl" />
                <img
                  src={communityPortrait}
                  alt="Community outreach"
                  className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
                Our Initiatives
              </h2>
              <p className="font-montserrat text-muted-foreground">
                Focused programs creating measurable impact in communities across Africa.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {charityInitiatives.map((initiative, index) => (
              <ScrollReveal key={initiative.title} animation="fade-up" delay={index * 100}>
                <div className="group relative bg-card border border-border rounded-2xl p-8 hover-lift h-full overflow-hidden">
                  <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${initiative.color} opacity-10 rounded-full blur-3xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-150`} />
                  
                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${initiative.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <initiative.icon className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="font-playfair text-xl font-bold text-foreground mb-1">
                          {initiative.title}
                        </h3>
                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-montserrat font-semibold rounded-full">
                          {initiative.impact}
                        </span>
                      </div>
                    </div>
                    
                    <p className="font-montserrat text-muted-foreground mb-6">
                      {initiative.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {initiative.features.map((feature) => (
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

      {/* Visual Feature */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="fade-right">
              <div className="relative">
                <img
                  src={mentorshipSession}
                  alt="Community education program"
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                />
              </div>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-left" delay={150}>
              <div>
                <h3 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Empowering Through Education
                </h3>
                <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                  Education is the cornerstone of sustainable change. Our educational support programs 
                  reach hundreds of students each year, providing them with the tools and resources 
                  they need to build a brighter future for themselves and their communities.
                </p>
                <div className="space-y-4">
                  {['Scholarship programs for deserving students', 'School infrastructure improvements', 'Teacher training initiatives', 'Digital literacy programs'].map((item, index) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-accent" />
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

      {/* Connecting Visual */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="zoom-in">
            <div className="relative rounded-3xl overflow-hidden">
              <img
                src={africaConnections}
                alt="Connecting communities across Africa"
                className="w-full object-cover aspect-[16/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent flex items-end">
                <div className="p-8 md:p-12">
                  <h3 className="font-playfair text-2xl md:text-4xl font-bold text-white mb-4">
                    Together, We Build Stronger Communities
                  </h3>
                  <p className="font-montserrat text-white/90 max-w-2xl">
                    Every contribution, big or small, makes a difference. Join us in creating 
                    positive change and building sustainable futures for communities across Africa.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How to Help */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <ScrollReveal animation="fade-up">
            <div className="bg-gradient-to-br from-secondary via-secondary to-secondary/95 rounded-3xl p-8 md:p-12 text-center">
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
                How You Can Help
              </h2>
              <p className="font-montserrat text-secondary-foreground/80 max-w-2xl mx-auto mb-8">
                Every contribution, big or small, makes a difference in someone's life. 
                Join us in creating positive change.
              </p>
              
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-8">
                {donationTiers.map((tier, index) => (
                  <ScrollReveal key={tier.amount} animation="zoom-in" delay={index * 75}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover-lift">
                      <p className="font-playfair text-2xl font-bold text-primary mb-2">{tier.amount}</p>
                      <p className="font-montserrat text-sm text-secondary-foreground/80">{tier.description}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="lg" asChild className="hover-scale">
                  <Link to="/donate">Donate Now</Link>
                </Button>
                <Button variant="outline" size="lg" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10" asChild>
                  <Link to="/get-involved">Volunteer</Link>
                </Button>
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
              Be Part of the Change
            </h2>
            <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Your support helps us reach more communities and create lasting impact. 
              Together, we can make a difference.
            </p>
            <Button variant="gold" size="lg" asChild className="hover-scale">
              <Link to="/contact">Get Involved</Link>
            </Button>
          </ScrollReveal>
        </div>
      </ParallaxSection>
    </Layout>
  );
};

export default Charity;
