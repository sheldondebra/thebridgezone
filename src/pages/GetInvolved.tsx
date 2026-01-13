import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import GeneralForm from '@/components/GeneralForm';
import ScrollReveal from '@/components/ScrollReveal';
import GlobalImpactGlobe from '@/components/GlobalImpactGlobe';
import { Heart, Users, Calendar, Share2, Globe, MapPin, Users as UsersIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import tbzStairs from '@/assets/tbz-stairs.jpg';
import tbzStadium from '@/assets/tbz-stadium.jpg';
import tbzBeach from '@/assets/tbz-beach.jpg';

const ways = [
  { icon: Heart, title: 'Donate', description: 'Support our programs financially.', link: '/donate', color: 'bg-accent' },
  { icon: Users, title: 'Volunteer', description: 'Give your time and skills.', link: '/contact', color: 'bg-highlight' },
  { icon: Calendar, title: 'Attend Events', description: 'Join our community gatherings.', link: '/news/events', color: 'bg-primary' },
  { icon: Share2, title: 'Spread the Word', description: 'Share our mission with others.', link: '/contact', color: 'bg-ghana-gold' },
];

const faqs = [
  {
    question: 'How can I volunteer with Bridge Zone Global?',
    answer: 'You can volunteer by filling out our contact form or reaching out directly via email. We have opportunities for event coordination, mentorship programs, community outreach, and administrative support. Both local and remote volunteer positions are available depending on your skills and availability.',
  },
  {
    question: 'Where do my donations go?',
    answer: 'Your donations directly support our programs including educational scholarships, heritage tours, community development projects in Ghana, and diaspora engagement initiatives. We maintain full transparency and can provide detailed breakdowns of how funds are allocated upon request.',
  },
  {
    question: 'Can I volunteer remotely from outside Ghana?',
    answer: 'Absolutely! Many of our volunteers contribute remotely from the USA, UK, Caribbean, and other locations. Remote opportunities include social media management, content creation, virtual mentoring, and helping coordinate our diaspora engagement programs.',
  },
  {
    question: 'What types of events does Bridge Zone organize?',
    answer: 'We organize heritage tours to Ghana, cultural celebrations, networking events, educational workshops, charity galas, and community outreach programs. Our events take place both in Ghana and across diaspora communities in North America, Europe, and the Caribbean.',
  },
  {
    question: 'How do I participate in a homecoming tour?',
    answer: 'Our homecoming tours are organized throughout the year, with our flagship event during the December holidays. Visit our Events page or contact us directly to learn about upcoming tour dates, itineraries, and registration details.',
  },
  {
    question: 'Is my donation tax-deductible?',
    answer: 'Bridge Zone Global operates as a registered non-profit organization. Donations may be tax-deductible depending on your country of residence. We provide receipts and documentation for all contributions. Please consult with your tax advisor for specific guidance.',
  },
  {
    question: 'Can organizations or businesses partner with Bridge Zone?',
    answer: 'Yes! We welcome corporate partnerships, sponsorships, and collaborations with organizations that share our mission. Partners can support specific programs, sponsor events, or engage in cause marketing initiatives. Contact us to discuss partnership opportunities.',
  },
];

const GetInvolved = () => (
  <Layout>
    <PageHeader title="Get Involved" subtitle="Join our mission to reconnect communities across continents." />
    
    {/* Hero Image Grid */}
    <section className="py-12 bg-muted/20">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group">
              <img 
                src={tbzStairs} 
                alt="Bridge Zone team members" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group md:mt-8">
              <img 
                src={tbzStadium} 
                alt="Bridge Zone community volunteers" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] group">
              <img 
                src={tbzBeach} 
                alt="Bridge Zone team at the coast" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Ways to Get Involved */}
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {ways.map((way, i) => (
            <ScrollReveal key={way.title} animation="zoom-in" delay={i * 100}>
              <Link to={way.link} className="group bg-card border border-border rounded-xl p-6 text-center hover-lift block h-full">
                <div className={`w-12 h-12 ${way.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <way.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair text-lg font-bold text-foreground mb-2">{way.title}</h3>
                <p className="font-montserrat text-sm text-muted-foreground">{way.description}</p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Global Impact Section */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Our Global Reach
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Bridging Communities Worldwide
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Explore the cities and countries where Bridge Zone Global has made an impact, 
              connecting diaspora communities with their heritage and each other.
            </p>
          </div>
        </ScrollReveal>

        {/* Stats Bar */}
        <ScrollReveal animation="fade-up">
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <Globe className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">7</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Countries</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <MapPin className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">15</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Cities</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 text-center hover-lift">
              <UsersIcon className="w-6 h-6 text-highlight mx-auto mb-2" />
              <p className="font-playfair text-2xl font-bold text-foreground">25K+</p>
              <p className="font-montserrat text-xs text-muted-foreground uppercase tracking-wider">Lives Touched</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Globe Visual */}
        <ScrollReveal animation="fade-up" delay={100}>
          <GlobalImpactGlobe />
        </ScrollReveal>
      </div>
    </section>

    {/* FAQ Section */}
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              Common Questions
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="font-montserrat text-muted-foreground">
              Find answers to common questions about volunteering, donations, and getting involved with Bridge Zone Global.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={100}>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem 
                  key={i} 
                  value={`faq-${i}`}
                  className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-md transition-shadow"
                >
                  <AccordionTrigger className="font-playfair text-left font-semibold text-foreground hover:text-primary py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="font-montserrat text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Contact Form */}
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal animation="fade-up">
            <div className="bg-card border border-border rounded-2xl p-8">
              <h2 className="font-playfair text-2xl font-bold text-foreground mb-2 text-center">Ready to Join?</h2>
              <p className="font-montserrat text-muted-foreground text-center mb-6">
                Tell us how you'd like to get involved and we'll be in touch.
              </p>
              <GeneralForm defaultType="volunteer" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  </Layout>
);

export default GetInvolved;
