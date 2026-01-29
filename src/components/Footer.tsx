import { useState } from 'react';
import { Instagram, Facebook, Mail, MapPin, Phone, ArrowRight, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import logo from '@/assets/logo.png';

const footerLinks = {
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'What We Do', href: '/what-we-do' },
    { label: 'Events', href: '/events' },
    { label: 'News', href: '/news' },
  ],
  resources: [
    { label: 'Our Story', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Team', href: '/team' },
    { label: 'FAQs', href: '/get-involved#faq' },
    { label: 'Get Involved', href: '/get-involved' },
  ],
  legal: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Donate', href: '/donate' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/share/17obDVkBkK/?mibextid=wwXIfr', label: 'Facebook' },
  { icon: Instagram, href: 'https://www.instagram.com/thebridgezone/?igsh=emN2NXBlNDN0c2Nm', label: 'Instagram' },
];

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSubscribing(true);
    setTimeout(() => {
      setIsSubscribing(false);
      setEmail('');
      toast({
        title: "Subscribed!",
        description: "You'll receive our latest updates in your inbox.",
      });
    }, 1000);
  };

  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-secondary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="font-playfair text-2xl font-bold mb-2">Stay in the Loop</h3>
              <p className="font-montserrat text-secondary-foreground/70">
                Get updates on events, stories, and opportunities to make an impact.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full max-w-md gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50 font-montserrat"
                required
              />
              <Button type="submit" variant="gold" disabled={isSubscribing}>
                {isSubscribing ? <Send className="w-4 h-4 animate-pulse" /> : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="TheBridgeZone Global"
                className="h-12 w-12 object-contain"
              />
              <div>
                <span className="font-playfair font-bold text-xl block">
                  TheBridgeZone
                </span>
                <span className="text-xs font-montserrat tracking-widest uppercase text-secondary-foreground/70">
                  Global
                </span>
              </div>
            </a>
            <p className="font-montserrat text-sm text-secondary-foreground/70 leading-relaxed mb-6 max-w-sm">
              Reconnecting Africa with its global diaspora through culture, 
              education, and community empowerment. Building bridges that last generations.
            </p>
            {/* Stay Connected Section */}
            <div className="mt-6">
              <h4 className="font-playfair font-bold text-lg mb-4">Stay Connected</h4>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-montserrat text-sm text-secondary-foreground/70">
                  Ampomah House 1220<br />
                  Olusegun Obasanjo Way<br />
                  Accra, Ghana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@bridgezoneglobal.org"
                  className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200"
                >
                  info@bridgezoneglobal.org
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="flex flex-col gap-2">
                  <div>
                    <span className="font-montserrat text-[10px] text-secondary-foreground/50 uppercase tracking-wider">US Numbers</span>
                    <a
                      href="tel:+14437690162"
                      className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200 block"
                    >
                      +1 443 769 0162
                    </a>
                    <a
                      href="tel:+12159808982"
                      className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200 block"
                    >
                      +1 215 980 8982
                    </a>
                  </div>
                  <div>
                    <span className="font-montserrat text-[10px] text-secondary-foreground/50 uppercase tracking-wider">Local Ghana</span>
                    <a
                      href="tel:+233550864556"
                      className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-200 block"
                    >
                      +233 55 086 4556
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-montserrat text-xs text-secondary-foreground/60 text-center md:text-left">
              © {new Date().getFullYear()} TheBridgeZone Global. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-montserrat text-xs text-secondary-foreground/60 hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          
          {/* Ghana Colors */}
          <div className="mt-6 flex justify-center gap-0">
            <div className="w-8 h-0.5 bg-ghana-red rounded-l-full" />
            <div className="w-8 h-0.5 bg-ghana-gold" />
            <div className="w-8 h-0.5 bg-ghana-green rounded-r-full" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
