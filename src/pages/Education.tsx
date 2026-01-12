import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { GraduationCap, BookOpen, Award, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import gallery6 from '@/assets/gallery-6.png';

const educationPrograms = [
  {
    title: 'Creative Arts Training',
    description: 'Supporting creative education through workshops in film, music, and visual arts.',
    features: ['Professional mentorship', 'Industry connections', 'Portfolio development'],
  },
  {
    title: 'Youth Development',
    description: 'Building tomorrow\'s leaders through skills training and personal development.',
    features: ['Leadership workshops', 'Career guidance', 'Networking opportunities'],
  },
  {
    title: 'Scholarship Programs',
    description: 'Providing educational opportunities for deserving students across Ghana.',
    features: ['Tuition support', 'Learning materials', 'Academic mentorship'],
  },
  {
    title: 'Cultural Education',
    description: 'Preserving heritage through education about African history and traditions.',
    features: ['History workshops', 'Traditional arts', 'Language classes'],
  },
];

const Education = () => {
  return (
    <Layout>
      <PageHeader
        title="Education"
        subtitle="Empowering youth through creative education and skills development."
      />

      {/* Overview */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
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
                to reach their full potential.
              </p>
              <p className="font-montserrat text-muted-foreground leading-relaxed mb-6">
                Our education initiatives focus on creative arts, leadership development, 
                and cultural preservation – equipping youth with the skills and knowledge 
                they need to succeed in a globalized world while staying connected to 
                their heritage.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm font-montserrat">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">500+ Students</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-montserrat">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">20+ Scholarships</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-highlight/20 to-primary/10 rounded-3xl blur-2xl" />
              <img
                src={gallery6}
                alt="Education program"
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Education Programs
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Comprehensive programs designed to nurture talent and build skills.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {educationPrograms.map((program, index) => (
              <div
                key={program.title}
                className="bg-card border border-border rounded-2xl p-8 hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
                <div className="w-12 h-12 bg-highlight/10 rounded-xl flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">
                  {program.title}
                </h3>
                <p className="font-montserrat text-muted-foreground mb-4">
                  {program.description}
                </p>
                <ul className="space-y-2">
                  {program.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 font-montserrat text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 text-highlight" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-playfair text-3xl font-bold text-foreground mb-4">
              Support Education Initiatives
            </h2>
            <p className="font-montserrat text-muted-foreground mb-8">
              Your contribution can help transform lives through education.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/donate">Donate Now</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/contact">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Education;
