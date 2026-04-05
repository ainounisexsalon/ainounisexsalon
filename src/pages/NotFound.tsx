import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { MapPin, Phone, Home, ChevronRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/30 pt-20 pb-16">
      <div className="text-center max-w-lg px-4">
        <h1 className="text-6xl font-display font-bold text-primary mb-4">404</h1>
        <p className="text-xl text-foreground font-display mb-2">
          Oops! Page not found 😔
        </p>
        <p className="text-muted-foreground mb-8">
          But don't worry — AINÓ is here to help you look your best 💄✨
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-background font-semibold text-sm"
          >
            <Home size={16} />
            Go Home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            View Services <ChevronRight size={14} />
          </Link>
        </div>

        <div className="glass-card gold-border border rounded-2xl p-6 text-left space-y-4">
          <p className="text-sm font-semibold text-foreground text-center">Contact Us Directly</p>
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Basti Branch</p>
              <a href="tel:+918318083496" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 mt-1">
                <Phone size={12} /> +91 83180 83496
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Gorakhpur Branch</p>
              <a href="tel:+918173874417" className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 mt-1">
                <Phone size={12} /> +91 81738 74417
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
