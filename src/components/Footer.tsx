import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';
import logo from '@/assets/logo.png';

const footerLinks = {
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'What We Do', href: '#programs' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Get Involved', href: '#involved' },
  ],
  resources: [
    { label: 'Our Story', href: '#' },
    { label: 'Impact Report', href: '#' },
    { label: 'Media Kit', href: '#' },
    { label: 'FAQs', href: '#' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/thebridgezone', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img
                src={logo}
                alt="The BridgeZone Foundation"
                className="h-14 w-14 object-contain"
              />
              <div>
                <span className="font-playfair font-bold text-xl block">
                  The BridgeZone
                </span>
                <span className="text-xs font-montserrat tracking-widest uppercase text-secondary-foreground/70">
                  Foundation
                </span>
              </div>
            </a>
            <p className="font-montserrat text-sm text-secondary-foreground/70 leading-relaxed mb-6">
              Reconnecting Africa with its global diaspora through culture, 
              education, and community empowerment.
            </p>
            <div className="flex gap-4">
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

          {/* Navigation Links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-montserrat text-sm text-secondary-foreground/70">
                  Los Angeles, California<br />
                  Accra, Ghana
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@thebridgezone.org"
                  className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
                >
                  info@thebridgezone.org
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="font-montserrat text-sm text-secondary-foreground/70 hover:text-primary transition-colors duration-300"
                >
                  +1 (323) 555-0100
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-foreground/10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-montserrat text-xs text-secondary-foreground/60 text-center md:text-left">
              © {new Date().getFullYear()} The BridgeZone Foundation. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-montserrat text-xs text-secondary-foreground/60 hover:text-primary transition-colors duration-300"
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
