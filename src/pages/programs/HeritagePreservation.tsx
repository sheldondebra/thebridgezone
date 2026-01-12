import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { MapPin, BookOpen, Camera, History, ArrowLeft } from 'lucide-react';

import eventTraditionalDance from '@/assets/event-traditional-dance.jpg';
import eventKenteCouple from '@/assets/event-kente-couple.jpg';
import eventMusicaLaunch from '@/assets/event-musica-launch.jpg';

const HeritagePreservation = () => {
  return (
    <Layout>
      <PageHeader 
        title="Heritage Preservation" 
        subtitle="Protecting and celebrating African cultural traditions"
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
                <div className="w-16 h-16 rounded-2xl bg-ghana-green/10 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-ghana-green" />
                </div>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">
                  Honoring Identity and History
                </h2>
                <p className="font-montserrat text-muted-foreground text-lg leading-relaxed">
                  Preserving heritage is essential to honoring identity and history. The Bridge Zone Global is committed to documenting, protecting, and celebrating African cultural traditions, languages, and historical narratives.
                </p>
                <p className="font-montserrat text-muted-foreground leading-relaxed">
                  This work ensures that stories, practices, and knowledge are not lost but passed forward. Heritage preservation is treated not as nostalgia, but as a living foundation that informs present action and future growth.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fade-left" delay={200}>
              <div className="relative">
                <img 
                  src={eventTraditionalDance} 
                  alt="Traditional ceremony" 
                  className="rounded-2xl shadow-2xl w-full object-cover aspect-[4/3]"
                />
                <div className="absolute -bottom-6 -left-6 bg-ghana-green text-white p-6 rounded-xl shadow-lg">
                  <p className="font-playfair text-3xl font-bold">20+</p>
                  <p className="font-montserrat text-sm">Cultural Programs</p>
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
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Documentation</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Recording oral histories, traditional practices, and cultural knowledge for future generations.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Visual Archives</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Creating comprehensive photo and video archives of cultural events and traditions.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 text-center">
                <div className="w-14 h-14 rounded-xl bg-highlight/10 flex items-center justify-center mx-auto mb-4">
                  <History className="w-7 h-7 text-highlight" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-foreground mb-3">Living Traditions</h3>
                <p className="font-montserrat text-sm text-muted-foreground">
                  Keeping traditions alive through active practice and intergenerational teaching.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Gallery Section */}
          <ScrollReveal animation="fade-up">
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              <img 
                src={eventKenteCouple} 
                alt="Traditional attire" 
                className="rounded-xl w-full object-cover aspect-video"
              />
              <img 
                src={eventMusicaLaunch} 
                alt="Cultural celebration" 
                className="rounded-xl w-full object-cover aspect-video"
              />
            </div>
          </ScrollReveal>

          {/* CTA */}
          <div className="text-center">
            <Button variant="gold" size="lg" asChild>
              <Link to="/gallery">Explore Our Cultural Archive</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HeritagePreservation;
