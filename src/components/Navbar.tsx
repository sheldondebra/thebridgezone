import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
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
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[hsl(45,100%,96%)] shadow-md py-2' : 'bg-transparent py-4'}`}
      style={{ top: `${bannerHeight}px` }}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img src={logo} alt="TheBridgeZone Global" className="h-10 w-10 lg:h-11 lg:w-11 object-contain transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className={`font-playfair font-bold text-base lg:text-lg leading-tight transition-colors duration-300 ${isScrolled ? 'text-foreground' : 'text-secondary'}`}>TheBridgeZone</span>
            <span className={`text-[10px] font-montserrat tracking-[0.15em] uppercase transition-colors duration-300 ${isScrolled ? 'text-muted-foreground' : 'text-secondary/70'}`}>Global</span>
          </div>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label} className="relative group" onMouseEnter={() => link.dropdown && setOpenDropdown(link.label)} onMouseLeave={() => setOpenDropdown(null)}>
              <Link to={link.href} className={`font-montserrat text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-1 ${isScrolled ? 'text-foreground/80 hover:text-primary hover:bg-primary/5' : 'text-secondary hover:text-primary'}`}>
                {link.label}
                {link.dropdown && <ChevronDown className={`w-3 h-3 transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />}
              </Link>
              {link.dropdown && (
                <div className={`absolute top-full left-0 pt-2 z-[60] transition-all duration-200 ${openDropdown === link.label ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                  <div className="bg-[hsl(45,100%,96%)] border border-border rounded-xl shadow-lg py-2 min-w-[180px]">
                    {link.dropdown.map((item) => (
                      <Link key={item.label} to={item.href} className="block px-4 py-2 font-montserrat text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors">{item.label}</Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Button variant="gold" size="sm" className="shadow-sm hover:shadow-md transition-shadow" asChild>
            <Link to="/donate">Donate</Link>
          </Button>
        </div>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${isScrolled ? 'text-foreground hover:bg-muted' : 'text-secondary hover:bg-secondary/10'}`} aria-label="Toggle menu">
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`lg:hidden absolute top-full left-0 right-0 z-[60] bg-[hsl(45,100%,96%)] shadow-xl border-t border-border/50 transition-all duration-300 overflow-y-auto ${isMobileMenuOpen ? 'max-h-[calc(100vh-80px)]' : 'max-h-0'}`}>
        <div className="container mx-auto px-4 py-4">
          <ul className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.dropdown ? (
                  <div>
                    <button
                      onClick={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                      className="w-full flex items-center justify-between font-montserrat text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 px-4 py-3 rounded-lg transition-colors duration-200"
                    >
                      {link.label}
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`overflow-hidden transition-all duration-200 ${openDropdown === link.label ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                      <div className="pl-4 py-1 bg-muted/50 rounded-lg mx-4 mb-2">
                        {link.dropdown.map((item) => (
                          <Link 
                            key={item.label} 
                            to={item.href} 
                            className="block font-montserrat text-sm text-muted-foreground hover:text-primary px-4 py-2.5 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link to={link.href} className="block font-montserrat text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 px-4 py-3 rounded-lg transition-colors duration-200">{link.label}</Link>
                )}
              </li>
            ))}
          </ul>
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