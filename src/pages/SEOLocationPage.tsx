import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Phone, Star, CheckCircle, ChevronRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

const SEO_PAGES: Record<string, {
  title: string;
  description: string;
  h1: string;
  location: string;
  phone: string;
  address: string;
  rating: string;
  whatsapp: string;
  content: string[];
  services: string[];
  keywords: string;
}> = {
  "bridal-makeup-basti": {
    title: "Best Bridal Makeup in Basti | AINÓ Salon & Academy",
    description: "Looking for the best bridal makeup in Basti? AINÓ Salon offers HD Airbrush bridal packages from ₹8,500. Premium makeup artists, draping & hairstyling included.",
    h1: "Best Bridal Makeup in Basti",
    location: "Basti",
    phone: "+91 83180 83496",
    address: "Mauja Pikaura, Shiv Gulam, H no – 89, opposite CANARA BANK, Malviya Nagar, Basti, UP 272001",
    rating: "4.6",
    whatsapp: "918318083496",
    content: [
      "AINÓ is the most trusted salon in Basti for bridal makeup. With certified makeup artists and premium international products, we ensure every bride looks her absolute best on her special day.",
      "Our bridal packages range from ₹8,500 to ₹41,000, covering Classic Crème, Liquid Lustre, Airbrush, HD Airbrush, Premium and Designer bridal looks. Every package includes professional makeup, hairstyling and saree draping.",
      "We specialize in HD Airbrush makeup that lasts 12+ hours, giving you a flawless camera-ready finish. Our experienced bridal experts understand different skin types and customize every look for perfection.",
      "AINÓ has served hundreds of happy brides in Basti and surrounding areas including Faizabad, Ambedkar Nagar, and Sant Kabir Nagar. Our 4.6-star Google rating speaks for the trust our clients place in us.",
    ],
    services: ["Classic Bridal Makeup", "HD Airbrush Bridal", "Premium Bridal Package", "Pre-Bridal Packages", "Engagement Makeup", "Groom Styling", "Party Makeup"],
    keywords: "bridal makeup basti, best makeup artist basti, wedding makeup basti, HD bridal makeup basti, bridal package basti",
  },
  "bridal-makeup-gorakhpur": {
    title: "Best Bridal Makeup in Gorakhpur | AINÓ Salon & Academy",
    description: "Top bridal makeup artist in Gorakhpur. AINÓ offers HD Airbrush bridal packages from ₹8,500. Makeup + Hair + Draping included. Book now!",
    h1: "Best Bridal Makeup in Gorakhpur",
    location: "Gorakhpur",
    phone: "+91 81738 74417",
    address: "Ground Floor, 59 A, Medical College Road, Basharatpur, Gorakhpur, UP 273006",
    rating: "4.7",
    whatsapp: "918173874417",
    content: [
      "AINÓ is Gorakhpur's premium destination for bridal makeup. Located on Medical College Road, our salon is equipped with the latest beauty technology and staffed by certified makeup artists.",
      "From Classic Crème to Designer bridal packages (₹8,500 – ₹41,000), we offer every bride a personalized experience. Our packages include professional makeup, hair styling, and saree draping.",
      "Our HD Airbrush technique ensures your makeup stays flawless for 12+ hours — perfect for long wedding ceremonies and photo sessions. We use only premium, skin-safe products.",
      "With a 4.7-star Google rating and hundreds of happy brides, AINÓ Gorakhpur is the go-to salon for weddings across eastern UP including Deoria, Azamgarh, Mau, and Ballia.",
    ],
    services: ["Classic Bridal Makeup", "HD Airbrush Bridal", "Premium Bridal Package", "Pre-Bridal Packages", "Engagement Makeup", "Groom Styling", "Party Makeup"],
    keywords: "bridal makeup gorakhpur, best makeup artist gorakhpur, wedding makeup gorakhpur, HD bridal makeup gorakhpur",
  },
  "best-salon-basti": {
    title: "Best Salon in Basti | AINÓ Unisex Salon & Academy",
    description: "AINÓ is the best rated unisex salon in Basti offering hair styling, skin treatments, bridal makeup & professional beauty courses. 4.6⭐ Google rated.",
    h1: "Best Salon in Basti",
    location: "Basti",
    phone: "+91 83180 83496",
    address: "Mauja Pikaura, Shiv Gulam, H no – 89, opposite CANARA BANK, Malviya Nagar, Basti, UP 272001",
    rating: "4.6",
    whatsapp: "918318083496",
    content: [
      "AINÓ Unisex Salon & Academy is the highest-rated salon in Basti with a 4.6-star Google rating. We offer a complete range of premium beauty services for men and women.",
      "From haircuts starting at ₹300 to luxury bridal packages up to ₹41,000, we serve every beauty need. Our services include hair styling, coloring, smoothening, facials, clean-ups, waxing, threading, manicure, pedicure, and more.",
      "What makes AINÓ the best salon in Basti? Certified professionals, premium international products, hygienic environment, and affordable luxury pricing that rivals metro city salons.",
      "We also run a professional beauty academy offering makeup and hair courses with certification, placement support, and internship opportunities. Start your beauty career with AINÓ!",
    ],
    services: ["Hair Cut & Styling", "Hair Coloring & Highlights", "Facials & Skin Treatments", "Bridal Makeup", "Waxing & Threading", "Manicure & Pedicure", "Beauty Courses"],
    keywords: "best salon basti, top salon basti, unisex salon basti, hair salon basti, beauty parlour basti",
  },
  "best-salon-gorakhpur": {
    title: "Best Salon in Gorakhpur | AINÓ Unisex Salon & Academy",
    description: "AINÓ is the top-rated unisex salon in Gorakhpur. Premium hair, skin, makeup services & beauty courses. 4.7⭐ Google rated. Visit us on Medical College Road!",
    h1: "Best Salon in Gorakhpur",
    location: "Gorakhpur",
    phone: "+91 81738 74417",
    address: "Ground Floor, 59 A, Medical College Road, Basharatpur, Gorakhpur, UP 273006",
    rating: "4.7",
    whatsapp: "918173874417",
    content: [
      "AINÓ Unisex Salon & Academy on Medical College Road is Gorakhpur's most trusted premium salon with a 4.7-star Google rating.",
      "We offer comprehensive beauty services: hair cuts, styling, coloring, smoothening, keratin, facials, clean-ups, detan, waxing, threading, manicure, pedicure, nail art, and luxury bridal packages.",
      "AINÓ Gorakhpur brings metro-level salon experience to your city. Certified stylists, premium products, and a luxurious ambiance make every visit special.",
      "Looking to build a career in beauty? Our academy offers professional makeup and hair courses (₹15K–₹1.2L) with certification, internship, and placement support.",
    ],
    services: ["Hair Cut & Styling", "Keratin & Smoothening", "Facials & Skin Care", "Bridal & Party Makeup", "Waxing & Threading", "Nail Art & Extensions", "Beauty Courses"],
    keywords: "best salon gorakhpur, top salon gorakhpur, unisex salon gorakhpur, hair salon gorakhpur, beauty parlour gorakhpur",
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const SEOLocationPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const page = slug ? SEO_PAGES[slug] : null;

  if (!page) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Page not found</p>
      </div>
    );
  }

  const waLink = `https://wa.me/${page.whatsapp}?text=${encodeURIComponent(`Hello AINÓ Salon (${page.location})! I'd like to book an appointment. Thank you!`)}`;

  return (
    <>
      <SEOHead
        title={page.title}
        description={page.description}
        canonical={`/${slug}`}
        keywords={page.keywords}
      />

      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-4 mb-16">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              {page.h1}
            </h1>
            <div className="flex items-center justify-center gap-4 mb-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star size={16} className="text-primary fill-primary" />
                {page.rating} Google Rating
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={16} className="text-primary" />
                {page.location}
              </span>
            </div>
            <p className="text-lg text-muted-foreground mb-8">{page.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-gradient-gold text-background font-semibold hover:opacity-90 transition-opacity"
              >
                Book Now via WhatsApp
                <ChevronRight size={18} />
              </a>
              <a
                href={`tel:${page.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full border border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </motion.div>
        </section>

        {/* Content */}
        <section className="container mx-auto px-4 mb-16">
          <div className="max-w-3xl mx-auto space-y-6">
            {page.content.map((para, i) => (
              <motion.p key={i} {...fadeUp} className="text-muted-foreground leading-relaxed">
                {para}
              </motion.p>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="container mx-auto px-4 mb-16">
          <SectionHeading title="Our Services" subtitle={`Premium beauty services at AINÓ ${page.location}`} />
          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
            {page.services.map((service, i) => (
              <motion.div key={i} {...fadeUp} className="flex items-center gap-3 p-3 rounded-xl glass-card">
                <CheckCircle size={18} className="text-primary shrink-0" />
                <span className="text-sm text-foreground">{service}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Location */}
        <section className="container mx-auto px-4 mb-16">
          <motion.div {...fadeUp} className="max-w-xl mx-auto glass-card gold-border border rounded-2xl p-8 text-center">
            <h2 className="text-xl font-display font-bold text-foreground mb-4">
              Visit AINÓ {page.location}
            </h2>
            <div className="flex items-start gap-2 justify-center mb-3 text-sm text-muted-foreground">
              <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
              <span>{page.address}</span>
            </div>
            <a href={`tel:${page.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 justify-center text-primary font-medium mb-6">
              <Phone size={16} />
              {page.phone}
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-background font-semibold"
            >
              Book Appointment
              <ChevronRight size={18} />
            </a>
          </motion.div>
        </section>

        {/* Internal Links */}
        <section className="container mx-auto px-4">
          <div className="max-w-xl mx-auto text-center space-y-3">
            <p className="text-sm text-muted-foreground">Explore more:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/services" className="text-sm text-primary hover:underline">All Services</Link>
              <Link to="/courses" className="text-sm text-primary hover:underline">Beauty Courses</Link>
              <Link to="/gallery" className="text-sm text-primary hover:underline">Gallery</Link>
              <Link to="/contact" className="text-sm text-primary hover:underline">Contact Us</Link>
              <Link to="/franchise" className="text-sm text-primary hover:underline">Franchise</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default SEOLocationPage;
