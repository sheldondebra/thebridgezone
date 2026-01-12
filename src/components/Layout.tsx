import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import { Toaster } from '@/components/ui/toaster';

// Context for banner visibility
export const BannerVisibilityContext = createContext<{ bannerHeight: number }>({ bannerHeight: 40 });
export const useBannerVisibility = () => useContext(BannerVisibilityContext);

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const [bannerHeight, setBannerHeight] = useState(40);

  useEffect(() => {
    const updateBannerHeight = () => {
      const banner = document.querySelector('[data-announcement-banner]');
      if (banner) {
        setBannerHeight(banner.clientHeight);
      } else {
        setBannerHeight(0);
      }
    };

    updateBannerHeight();
    
    // Create a mutation observer to watch for banner removal
    const observer = new MutationObserver(updateBannerHeight);
    observer.observe(document.body, { childList: true, subtree: true });
    
    window.addEventListener('resize', updateBannerHeight);
    
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateBannerHeight);
    };
  }, []);

  return (
    <BannerVisibilityContext.Provider value={{ bannerHeight }}>
      <div className="min-h-screen bg-background">
        <AnnouncementBanner />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
        <Toaster />
      </div>
    </BannerVisibilityContext.Provider>
  );
};

export default Layout;