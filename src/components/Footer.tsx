import { Sun, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-16 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent rounded-lg shadow-glow">
                <Sun className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Susmitha Solar</h3>
                <p className="text-primary-foreground/80 text-sm">Clean Energy Solutions</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed">
              Leading provider of sustainable solar energy solutions, 
              transforming homes and businesses with cutting-edge technology.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2">
              {[
                'Residential Solar',
                'Commercial Solar',
                'Solar Maintenance',
                'Energy Storage',
                'Consultation'
              ].map((service) => (
                <li key={service}>
                  <a 
                    href="#" 
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-foreground/10 rounded-lg">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-primary-foreground/70">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-foreground/10 rounded-lg">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="text-primary-foreground/70">info@susmithasolar.com</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary-foreground/10 rounded-lg">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-primary-foreground/70">
                  123 Solar Street<br />
                  Green City, GC 12345
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Susmitha Solar Panel Installation. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-48 translate-x-48"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-32 -translate-x-32"></div>
    </footer>
  );
};

export default Footer;