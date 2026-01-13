import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { GraduationCap, BookOpen, Award, Users, ArrowLeft } from 'lucide-react';

import mentorshipSession from '@/assets/mentorship-session.png';
import eventTeamMeeting from '@/assets/event-team-meeting.jpg';
import eventOfficeMeeting from '@/assets/event-office-meeting.jpg';

const EducationalPrograms = () => {
  return (
    <Layout>
      <PageHeader 
        title="Educational Programs" 
        subtitle="Investing in the next generation of African leaders"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-montserrat text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <ScrollReveal animation="fade-up">
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-accent" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  A Core Pillar of Our Mission
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  Education is a core pillar of The Bridge Zone Global's mission. Through scholarships, mentorship programs, and skill-building initiatives, the organization supports young people with the tools they need to lead with confidence and integrity.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  These programs focus on practical learning, leadership development, and long-term impact. By investing in education, The Bridge Zone Global helps cultivate a generation equipped to create change within their communities and across the continent.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={mentorshipSession} 
                  alt="Mentorship session" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">50+</p>
                  <p className="font-montserrat text-sm">Scholarships Awarded</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-3 gap-8 mb-20">
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Scholarships</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Financial support for deserving students pursuing higher education and professional development.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-highlight/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Mentorship</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Connecting young leaders with experienced professionals for guidance and career development.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-ghana-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-ghana-gold" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Skill Building</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Practical workshops and training programs that prepare youth for real-world challenges.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <img 
                src={eventTeamMeeting} 
                alt="Educational workshop" 
                className="rounded-xl w-full object-cover object-top aspect-video"
              />
              <img 
                src={eventOfficeMeeting} 
                alt="Mentorship meeting" 
                className="rounded-xl w-full object-cover object-[center_25%] aspect-video"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/donate">Support Our Educational Mission</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EducationalPrograms;
