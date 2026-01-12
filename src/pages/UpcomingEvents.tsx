import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import Events from '@/components/Events';
import ScrollReveal from '@/components/ScrollReveal';
import ParallaxSection from '@/components/ParallaxSection';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Target, Users, Globe, Award } from 'lucide-react';
import heroCommunity from '@/assets/hero-community.png';

const goals = [
  {
    icon: Globe,
    title: 'National Visibility',
    description: 'Targeting 50 million+ media impressions across print, digital, and broadcast by December 2026.',
  },
  {
    icon: Users,
    title: 'Academic & Youth Leadership',
    description: 'Establish formal guest-speaker partnerships with at least five major HBCUs.',
  },
  {
    icon: Target,
    title: 'Community Impact',
    description: 'Measure "Brand Lift" via qualitative surveys within the African American demographic.',
  },
  {
    icon: Award,
    title: 'Akwamu Legacy Scholarship',
    description: 'Launch a scholarship for diaspora students to visit Ghana by Summer 2026.',
  },
];

const UpcomingEvents = () => (
  <Layout>
    <PageHeader 
      title="2026 Events Calendar" 
      subtitle="Akwamu Rising: A year-long strategic campaign to establish Prince Anthony Bart-Appiah as a household name representing the sovereign legacy of the African continent." 
    />
    
    {/* Mission Statement */}
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground mb-6">
              The Warrior-Royal Brand
            </h2>
            <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
              By leveraging the unique Akwamu narrative—centered on the martial brilliance of the 1733 St. John's insurrection 
              and the Queenmother Nana Afrakoma II's lineage—we will transform the diaspora's self-image from one of struggle 
              to one of royal heritage.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 bg-primary/10 rounded-full">
                <span className="font-montserrat text-sm text-primary font-medium">The Bridge to Sovereignty</span>
              </div>
              <div className="px-4 py-2 bg-accent/10 rounded-full">
                <span className="font-montserrat text-sm text-accent font-medium">The Intellectual Monarch</span>
              </div>
              <div className="px-4 py-2 bg-highlight/10 rounded-full">
                <span className="font-montserrat text-sm text-highlight font-medium">The Diaspora Advocate</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Events Component */}
    <Events />

    {/* 2026 Goals */}
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Performance Benchmarks
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              2026 Goals
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {goals.map((goal, index) => (
            <ScrollReveal key={goal.title} animation="fade-up" delay={index * 100}>
              <div className="bg-card border border-border rounded-xl p-6 text-center hover-lift h-full">
                <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <goal.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground mb-2">
                  {goal.title}
                </h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  {goal.description}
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
            Be Part of the Journey
          </h2>
          <p className="font-montserrat text-white/90 text-lg max-w-2xl mx-auto mb-8">
            Join us as we build bridges between Africa and its global diaspora. Every event is an opportunity to reconnect with your heritage.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="gold" size="lg" asChild>
              <Link to="/get-involved">Get Involved</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white/10">
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </ParallaxSection>
  </Layout>
);

export default UpcomingEvents;
