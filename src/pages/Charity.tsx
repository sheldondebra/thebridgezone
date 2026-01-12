import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Heart, Home, Droplet, BookOpen, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import communityPortrait from '@/assets/community-portrait.png';
import gallery7 from '@/assets/gallery-7.png';

const charityInitiatives = [
  {
    icon: Heart,
    title: 'Healthcare Outreach',
    description: 'Medical missions and health education programs in underserved communities.',
    impact: '5,000+ patients served',
  },
  {
    icon: Home,
    title: 'Community Development',
    description: 'Infrastructure projects including schools, wells, and community centers.',
    impact: '15 projects completed',
  },
  {
    icon: Droplet,
    title: 'Clean Water Initiative',
    description: 'Providing access to clean, safe drinking water in rural areas.',
    impact: '10 wells constructed',
  },
  {
    icon: BookOpen,
    title: 'Educational Support',
    description: 'School supplies, uniforms, and learning materials for students in need.',
    impact: '1,000+ students supported',
  },
];

const Charity = () => {
  return (
    <Layout>
      <PageHeader
        title="Charity & Outreach"
        subtitle="Making a difference through humanitarian initiatives and community support."
      />

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Giving Back
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Creating Lasting Impact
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
                <div className="bg-accent/10 rounded-xl p-4 text-center">
                  <p className="font-playfair text-3xl font-bold text-accent">$250K+</p>
                  <p className="font-montserrat text-xs text-muted-foreground">Funds Raised</p>
                </div>
                <div className="bg-accent/10 rounded-xl p-4 text-center">
                  <p className="font-playfair text-3xl font-bold text-accent">20+</p>
                  <p className="font-montserrat text-xs text-muted-foreground">Communities</p>
                </div>
              </div>
              
              <Button variant="gold" size="lg" asChild>
                <Link to="/donate">Support Our Work</Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl blur-2xl" />
              <img
                src={communityPortrait}
                alt="Community outreach"
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Initiatives
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Focused programs creating measurable impact in communities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {charityInitiatives.map((initiative, index) => (
              <div
                key={initiative.title}
                className="group bg-card border border-border rounded-2xl p-8 hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                    <initiative.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-foreground mb-2">
                      {initiative.title}
                    </h3>
                    <p className="font-montserrat text-muted-foreground mb-3">
                      {initiative.description}
                    </p>
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-montserrat font-semibold rounded-full">
                      {initiative.impact}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Help */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="bg-gradient-to-br from-secondary via-secondary to-secondary/95 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-secondary-foreground mb-4">
              How You Can Help
            </h2>
            <p className="font-montserrat text-secondary-foreground/80 max-w-2xl mx-auto mb-8">
              Every contribution, big or small, makes a difference in someone's life. 
              Join us in creating positive change.
            </p>
            
            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover-lift">
                <p className="font-playfair text-2xl font-bold text-primary mb-2">$25</p>
                <p className="font-montserrat text-sm text-secondary-foreground/80">School supplies for 5 students</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover-lift">
                <p className="font-playfair text-2xl font-bold text-primary mb-2">$100</p>
                <p className="font-montserrat text-sm text-secondary-foreground/80">Clean water for a family</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover-lift">
                <p className="font-playfair text-2xl font-bold text-primary mb-2">$500</p>
                <p className="font-montserrat text-sm text-secondary-foreground/80">Fund a medical mission day</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/donate">Donate Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10" asChild>
                <Link to="/get-involved">Volunteer</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Charity;
