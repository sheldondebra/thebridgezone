import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { GraduationCap, Plane, Heart, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import diasporaAlliance from '@/assets/diaspora-alliance.png';
import africaConnections from '@/assets/africa-connections.png';

const programs = [
  {
    icon: GraduationCap,
    title: 'Education',
    description: 'Empowering youth through creative education, skills development, and scholarship programs.',
    link: '/what-we-do/education',
    color: 'from-highlight to-highlight/60',
  },
  {
    icon: Plane,
    title: 'Tourism',
    description: 'Heritage tours connecting the diaspora with their ancestral roots in Ghana.',
    link: '/what-we-do/tourism',
    color: 'from-primary to-primary/60',
  },
  {
    icon: Heart,
    title: 'Charity',
    description: 'Humanitarian initiatives supporting communities and creating lasting impact.',
    link: '/what-we-do/charity',
    color: 'from-accent to-accent/60',
  },
  {
    icon: Calendar,
    title: 'Events',
    description: 'Cultural celebrations and gatherings that unite communities across continents.',
    link: '/what-we-do/events',
    color: 'from-ghana-gold to-primary',
  },
];

const WhatWeDo = () => {
  return (
    <Layout>
      <PageHeader
        title="What We Do"
        subtitle="Creating impact through education, tourism, charity, and cultural events."
      />

      {/* Programs Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Link
                key={program.title}
                to={program.link}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border p-8 hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${program.color} opacity-10 rounded-full blur-3xl transition-all duration-500 group-hover:opacity-20 group-hover:scale-150`} />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <program.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="font-playfair text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {program.title}
                  </h3>
                  
                  <p className="font-montserrat text-muted-foreground mb-6">
                    {program.description}
                  </p>
                  
                  <span className="inline-flex items-center gap-2 font-montserrat text-sm font-semibold text-primary">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Our Impact
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Creating Lasting Change
              </h2>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                Since our founding in 2017, Bridge Zone Global has been at the forefront of 
                diaspora engagement initiatives. Through our partnership with the Ghana Tourism 
                Authority and participation in Ghana's historic "Year of Return" and "Beyond 
                the Return" programs, we've helped thousands reconnect with their heritage.
              </p>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-8">
                Our work extends beyond Ghana to Latin America through AfroPanama International, 
                strengthening ties with Afro-descendant communities in Panama and Colombia. 
                The Ghana-Panama Parliamentary Friendship Agreement of 2023 stands as a 
                testament to our diplomatic efforts.
              </p>
              <Button variant="gold" size="lg" asChild>
                <Link to="/get-involved">Join Our Mission</Link>
              </Button>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={africaConnections}
                  alt="Connecting cultures across Africa"
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover"
                />
                <img
                  src={diasporaAlliance}
                  alt="African diaspora alliance"
                  className="rounded-2xl shadow-lg w-full aspect-square object-cover mt-8"
                />
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhatWeDo;
