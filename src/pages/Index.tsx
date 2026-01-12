import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import ImpactStats from '@/components/ImpactStats';
import Services from '@/components/Services';
import Events from '@/components/Events';
import Testimonials from '@/components/Testimonials';
import NewsInsights from '@/components/NewsInsights';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <ImpactStats />
        <Services />
        <Events />
        <Testimonials />
        <NewsInsights />
        <CTA />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Index;
