import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import ImpactStats from '@/components/ImpactStats';
import Services from '@/components/Services';
import PartnersSection from '@/components/PartnersSection';
import FeaturedPosts from '@/components/FeaturedPosts';
import LeadershipMoment from '@/components/LeadershipMoment';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <ImpactStats />
      <Services />
      <PartnersSection />
      <FeaturedPosts />
      <LeadershipMoment />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
