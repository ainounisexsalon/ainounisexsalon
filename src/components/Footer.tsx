import { Link } from "react-router-dom";
import { Instagram, Phone, MapPin, Mail } from "lucide-react";
import logo from "@/assets/aino-logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <img src={logo} alt="AINÓ" className="h-16 w-auto mb-4" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium Unisex Salon & Professional Beauty Academy. Transform your beauty journey with AINÓ.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="https://www.instagram.com/ainounisexsalon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://www.instagram.com/ainosalon06" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Courses", path: "/courses" },
                { name: "Gallery", path: "/gallery" },
                { name: "Franchise", path: "/franchise" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Basti Branch */}
          <div>
            <h4 className="text-primary font-semibold mb-4 text-sm tracking-wider uppercase">Basti Branch</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex gap-2">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span>Mauja Pikaura, Shiv Gulam, H no – 89, opposite CANARA BANK, Malviya Nagar, Basti, UP 272001</span>
              </div>
              <a href="tel:+918318083496" className="flex gap-2 items-center hover:text-primary transition-colors">
                <Phone size={16} className="text-primary" />
                +91 83180 83496
              </a>
            </div>
          </div>

          {/* Gorakhpur Branch */}
          <div>
            <h4 className="text-primary font-semibold mb-4 text-sm tracking-wider uppercase">Gorakhpur Branch</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex gap-2">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span>Ground Floor, Kharaiya Pokhara, 59 A, Medical College Road, Gorakhpur, UP 273006</span>
              </div>
              <a href="tel:+918173874417" className="flex gap-2 items-center hover:text-primary transition-colors">
                <Phone size={16} className="text-primary" />
                +91 81738 74417
              </a>
            </div>
          </div>
        </div>

        {/* SEO Text */}
        <div className="border-t border-border mt-12 pt-8">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-3xl mx-auto text-center mb-6">
            AINÓ is one of the best salons in Basti and Gorakhpur, offering bridal makeup, hair styling, grooming, and beauty services. We are known for our HD bridal makeup, professional makeup artists, and affordable luxury services near you. Our academy provides certified beauty courses with placement support — start your career in makeup, hair styling, and beauty today.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mb-6">
            <Link to="/bridal-makeup-basti" className="text-xs text-muted-foreground hover:text-primary transition-colors">Bridal Makeup Basti</Link>
            <span className="text-muted-foreground/30">•</span>
            <Link to="/bridal-makeup-gorakhpur" className="text-xs text-muted-foreground hover:text-primary transition-colors">Bridal Makeup Gorakhpur</Link>
            <span className="text-muted-foreground/30">•</span>
            <Link to="/best-salon-basti" className="text-xs text-muted-foreground hover:text-primary transition-colors">Best Salon Basti</Link>
            <span className="text-muted-foreground/30">•</span>
            <Link to="/best-salon-gorakhpur" className="text-xs text-muted-foreground hover:text-primary transition-colors">Best Salon Gorakhpur</Link>
            <span className="text-muted-foreground/30">•</span>
            <Link to="/blog" className="text-xs text-muted-foreground hover:text-primary transition-colors">Blog</Link>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} AINÓ Unisex Salon & Academy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
