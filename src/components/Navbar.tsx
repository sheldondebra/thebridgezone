import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'What We Do', href: '#programs' },
  { label: 'Events', href: '#events' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-md py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="Bridge Zone Global"
            className="h-10 w-10 lg:h-11 lg:w-11 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className={`font-playfair font-bold text-base lg:text-lg leading-tight transition-colors duration-300 ${
              isScrolled ? 'text-foreground' : 'text-secondary'
            }`}>
              Bridge Zone
            </span>
            <span className={`text-[10px] font-montserrat tracking-[0.15em] uppercase transition-colors duration-300 ${
              isScrolled ? 'text-muted-foreground' : 'text-secondary/70'
            }`}>
              Global
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`font-montserrat text-sm font-medium px-4 py-2 rounded-lg transition-all duration-200 relative group ${
                  isScrolled
                    ? 'text-foreground/80 hover:text-primary hover:bg-primary/5'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button 
            variant="gold" 
            size="sm" 
            className="shadow-sm hover:shadow-md transition-shadow"
            asChild
          >
            <a href="#involved">Get Involved</a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${
            isScrolled ? 'text-foreground hover:bg-muted' : 'text-secondary hover:bg-secondary/10'
          }`}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-lg shadow-lg border-t border-border transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[calc(100vh-80px)] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container mx-auto px-4 py-4">
          <ul className="space-y-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-montserrat text-sm font-medium text-foreground hover:text-primary hover:bg-primary/5 px-4 py-3 rounded-lg transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-4 pt-2 border-t border-border">
            <Button variant="gold" size="default" className="w-full mt-4" asChild>
              <a href="#involved" onClick={() => setIsMobileMenuOpen(false)}>Get Involved</a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
