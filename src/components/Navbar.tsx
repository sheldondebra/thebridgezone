import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link, useLocation } from 'react-router-dom';
import logo from '@/assets/logo.png';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Team', href: '/team' },
  { 
    label: 'What We Do', 
    href: '/what-we-do',
    dropdown: [
      { label: 'Education', href: '/what-we-do/education' },
      { label: 'Tourism', href: '/what-we-do/tourism' },
      { label: 'Charity', href: '/what-we-do/charity' },
      { label: 'Events', href: '/what-we-do/events' },
    ]
  },
  { label: 'Get Involved', href: '/get-involved' },
  { label: 'Gallery', href: '/gallery' },
  { 
    label: 'News', 
    href: '/news',
    dropdown: [
      { label: 'Upcoming Events', href: '/news/events' },
      { label: 'Blog Posts', href: '/news/blog' },
    ]
  },
  { label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/thebridgezone', label: 'Twitter' },
  { icon: Instagram, href: 'https://www.instagram.com/thebridgezone/', label: 'Instagram' },
  { icon: Facebook, href: 'https://www.facebook.com/thebridgezone/', label: 'Facebook' },
  { icon: Youtube, href: 'https://www.youtube.com/@thebridgezone', label: 'YouTube' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [bannerHeight, setBannerHeight] = useState(40);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <nav 
      className={`fixed left-0 right-0 z-50 transition-all duration-200 ${isScrolled ? 'bg-white shadow-sm py-2' : 'bg-black/20 py-4'}`}
      style={{ top: `${bannerHeight}px` }}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} alt="TheBridgeZone Global" className="h-10 w-10 lg:h-11 lg:w-11 object-contain" />
          <div className="flex flex-col">
            <span className={`font-playfair font-bold text-base lg:text-lg leading-tight transition-colors duration-200 ${isScrolled ? 'text-foreground' : 'text-white'}`}>TheBridgeZone</span>
            <span className={`text-[10px] font-inter tracking-[0.15em] uppercase transition-colors duration-200 ${isScrolled ? 'text-muted-foreground' : 'text-white/70'}`}>Foundation</span>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label} className="relative group" onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)} onMouseLeave={() => setOpenDropdown(null)}>
              <Link to={link.href} className={`font-inter text-sm font-medium px-3 py-2 rounded transition-colors duration-200 flex items-center gap-1 ${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-primary'}`}>
                {link.label}
                {link.dropdown && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === link.label ? 'rotate-180' : ''}`} />}
              </Link>
              {link.dropdown && (
                <div className={`absolute top-full left-0 pt-2 z-[60] transition-all duration-150 ${openDropdown === link.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'}`}>
                  <div className="bg-white border border-border rounded shadow-lg py-2 min-w-[180px]">
                    {link.dropdown.map((item) => (
                      <Link key={item.label} to={item.href} className="block px-4 py-2 font-inter text-sm text-foreground hover:text-primary hover:bg-muted transition-colors">{item.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          {/* Social Icons */}
          <div className="flex items-center gap-1 mr-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 rounded transition-colors duration-200 ${isScrolled ? 'text-muted-foreground hover:text-primary' : 'text-white/70 hover:text-white'}`}
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <Button variant="gold" size="sm" className="shadow-sm hover:shadow-md transition-shadow" asChild>
            <Link to="/donate">Donate</Link>
          </Button>
        </div>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`lg:hidden p-2 rounded transition-colors duration-200 ${isScrolled ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'}`} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-white z-[55]" 
          style={{ top: `${bannerHeight + 60}px` }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div className={`lg:hidden absolute top-full left-0 right-0 z-[60] bg-white shadow-lg border-t border-border transition-all duration-200 overflow-y-auto ${isMobileMenuOpen ? 'max-h-[calc(100vh-80px)]' : 'max-h-0 overflow-hidden'}`}>
        <div className="container mx-auto px-4 py-4">
          <ul className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.dropdown ? (
                  <div>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className="w-full flex items-center justify-between font-inter text-sm font-medium text-foreground hover:text-primary px-4 py-3 rounded transition-colors duration-200"
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-150 ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-150 ${openDropdown === link.label ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="pl-4 py-1 bg-muted rounded mx-4 mb-2">
                        {link.dropdown.map((item) => (
                          <Link 
                            key={item.label} 
                            to={item.href} 
                            className="block font-inter text-sm text-muted-foreground hover:text-primary px-4 py-2.5 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link to={link.href} className="block font-inter text-sm font-medium text-foreground hover:text-primary px-4 py-3 rounded transition-colors duration-200">{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
          
          {/* Mobile Social Icons */}
          <div className="flex items-center justify-center gap-4 py-4 border-t border-border">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          
          <div className="px-4 pt-2 border-t border-border">
            <Button variant="gold" size="default" className="w-full mt-4" asChild>
              <Link to="/donate">Donate</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;