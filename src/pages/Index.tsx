import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import FounderMessage from '@/components/FounderMessage';
import Programs from '@/components/Programs';
import GetInvolved from '@/components/GetInvolved';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <FounderMessage />
        <Programs />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
