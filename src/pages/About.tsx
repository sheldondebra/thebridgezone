import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { Heart, Globe, Users, Target, Lightbulb, Award } from 'lucide-react';
import founderImage from '@/assets/founder.png';
import communityMeeting from '@/assets/community-meeting.png';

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

const About = () => {
  return (
    <Layout>
      <PageHeader
        title="About Us"
        subtitle="Reconnecting Africa with its global diaspora through culture, education, and community empowerment."
      />

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Our Purpose
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                Mission & Vision
              </h2>
              
              <div className="space-y-8">
                <div className="p-6 bg-card border border-border rounded-xl hover-lift">
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full" />
                    Our Mission
                  </h3>
                  <p className="font-montserrat text-muted-foreground leading-relaxed">
                    To bridge the gap between Africa and its global diaspora by creating meaningful 
                    connections through heritage tourism, cultural exchange, education, and economic 
                    empowerment programs. We believe that "All Roads Lead To Ghana" – a philosophy 
                    that guides our work in reconnecting communities with their ancestral roots.
                  </p>
                </div>
                
                <div className="p-6 bg-card border border-border rounded-xl hover-lift">
                  <h3 className="font-playfair text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-accent rounded-full" />
                    Our Vision
                  </h3>
                  <p className="font-montserrat text-muted-foreground leading-relaxed">
                    A world where every member of the African diaspora has the opportunity to 
                    reconnect with their heritage, where cultural bridges foster economic 
                    development, and where communities across continents work together to 
                    create a prosperous and united future.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/10 rounded-3xl blur-2xl" />
              <img
                src={communityMeeting}
                alt="Bridge Zone community gathering"
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-primary/10 rounded-3xl blur-2xl" />
              <img
                src={founderImage}
                alt="Prince Anthony Bart-Appiah, Founder"
                className="relative rounded-2xl shadow-xl w-full object-cover aspect-[3/4] max-w-md mx-auto"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-background shadow-lg px-6 py-3 rounded-full border border-border">
                <p className="font-montserrat text-xs uppercase tracking-widest text-primary font-medium text-center">Founder</p>
                <p className="font-playfair text-sm text-foreground font-medium">Prince Anthony Bart-Appiah</p>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
                Our Journey
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                How It Started
              </h2>
              
              <div className="space-y-4 font-montserrat text-muted-foreground leading-relaxed">
                <p>
                  The BridgeZone Global was founded in 2017 by <strong className="text-foreground">Prince Anthony 
                  Bart-Appiah</strong>, a Ghanaian royal and cultural diplomat from the Akwamu Traditional 
                  Family of Ghana. Born into royalty and educated in the United Kingdom at the University 
                  of Greenwich and the London Academy of Diplomacy, Prince Anthony brings a unique 
                  perspective to diaspora engagement.
                </p>
                <p>
                  After serving in the British Army and working in the National Health Service, 
                  Prince Anthony transitioned to the creative industries, where he recognized the 
                  profound need for authentic connections between Africa and its global diaspora.
                </p>
                <p>
                  What began as a vision to bridge cultural gaps has grown into a comprehensive 
                  organization offering tourism, investment facilitation, education, and cultural 
                  exchange programs. Through partnerships with the Ghana Tourism Authority and 
                  involvement in Ghana's historic "Year of Return" and "Beyond the Return" initiatives, 
                  we continue to expand our impact.
                </p>
                <p>
                  Today, Prince Anthony also serves as president of <strong className="text-foreground">AfroPanama 
                  International</strong>, strengthening ties between West Africa and Afro-descendant 
                  communities in Latin America, including the historic Ghana-Panama Parliamentary 
                  Friendship Agreement established in 2023.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-montserrat text-xs font-semibold text-primary uppercase tracking-widest">
              What Guides Us
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Our Core Values
            </h2>
            <p className="font-montserrat text-muted-foreground">
              These principles guide everything we do at Bridge Zone Global.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group p-6 bg-card border border-border rounded-xl hover-lift opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
              >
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
            ))}
          </div>
        </div>
      </section>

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
