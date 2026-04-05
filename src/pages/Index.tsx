import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, MapPin, Phone, Award, Heart, Briefcase, Sparkles, GraduationCap, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import heroBanner from "@/assets/hero-banner.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceGroom from "@/assets/service-groom.jpg";
import galleryMakeup from "@/assets/gallery-makeup.jpg";
import academy from "@/assets/academy.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const services = [
  { name: "Hair Styling", image: serviceHair, desc: "Premium cuts, coloring & treatments" },
  { name: "Bridal Makeup", image: serviceBridal, desc: "Your dream bridal look, perfected" },
  { name: "Groom Styling", image: serviceGroom, desc: "Sharp, polished & wedding-ready" },
  { name: "Makeup Artistry", image: galleryMakeup, desc: "Party, editorial & glamour looks" },
  { name: "Beauty Courses", image: academy, desc: "Learn from certified professionals" },
];

const testimonials = [
  {
    name: "Anamika Singh",
    stars: 5,
    text: "The salon is truly exceptional, offering highly comfortable and professional services. The staff members are extremely polite and provide outstanding care. If you're looking for an excellent place for makeup, hair, or skincare services, Aino Salon is definitely worth a visit.",
  },
  {
    name: "Radha Kumari",
    stars: 5,
    text: "The salon ambience was clean and comfortable and the staff was polite and welcoming. I received so many compliments! Highly recommended for party, bridal and special occasion make-up. Will definitely visit again! 🥰",
  },
  {
    name: "Rahul",
    stars: 5,
    text: "Great experience with Aino! The overall service quality was excellent, and everything was well-managed and smooth. Special mention to the manager, Drishti ma'am, who is truly polite, very supportive, professional, and ensures customer need is fully met. Highly recommended!",
  },
  {
    name: "Yogita Singh",
    stars: 5,
    text: "Had an amazing experience at Aino salon! The makeup and hair turned out exactly how I wanted. The staff was friendly and very professional. Highly recommended! Thankyou Akansha ma'am.",
  },
];

const whyChoose = [
  { icon: Award, title: "Certified Professionals" },
  { icon: Heart, title: "Affordable Luxury" },
  { icon: GraduationCap, title: "Job-Oriented Courses" },
  { icon: Sparkles, title: "Bridal Specialists" },
  { icon: Briefcase, title: "Premium Infrastructure" },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBanner} alt="AINÓ Salon" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6">
              <span className="text-gradient-gold">Transform</span>
              <br />
              <span className="text-foreground">Your Beauty</span>
              <br />
              <span className="text-gradient-gold">with AINÓ</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg">
              Premium Salon & Professional Beauty Academy — where luxury meets expertise.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity"
              >
                Book Appointment
              </Link>
              <Link
                to="/courses"
                className="px-8 py-3.5 border border-primary/30 text-primary font-semibold rounded-full hover:bg-primary/10 transition-colors"
              >
                Explore Courses
              </Link>
              <Link
                to="/franchise"
                className="px-8 py-3.5 border border-border text-foreground/80 font-semibold rounded-full hover:border-primary/30 hover:text-primary transition-colors"
              >
                Join Franchise
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Branches */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <SectionHeading title="Our Locations" subtitle="Visit us at our premium salon branches" />
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                city: "Basti",
                stars: "4.6",
                address: "Mauja Pikaura, Shiv Gulam, H no – 89, opposite CANARA BANK, Malviya Nagar, Basti, UP 272001",
                phone: "+91 83180 83496",
                whatsapp: "918318083496",
                instagram: "https://www.instagram.com/ainounisexsalon",
              },
              {
                city: "Gorakhpur",
                stars: "4.7",
                address: "Ground Floor, Kharaiya Pokhara, 59 A, Medical College Road, Basharatpur East, Gorakhpur, UP 273006",
                phone: "+91 81738 74417",
                whatsapp: "918173874417",
                instagram: "https://www.instagram.com/ainosalon06",
              },
            ].map((branch) => (
              <motion.div
                key={branch.city}
                {...fadeUp}
                className="glass-card rounded-2xl p-8 gold-border gold-glow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-display font-bold text-primary">{branch.city}</h3>
                  <div className="flex items-center gap-1 text-primary">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm font-semibold">{branch.stars}</span>
                    <span className="text-xs text-muted-foreground">Google</span>
                  </div>
                </div>
                <div className="flex gap-2 mb-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                  <span>{branch.address}</span>
                </div>
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="flex gap-2 items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
                  <Phone size={16} className="text-primary" />
                  {branch.phone}
                </a>
                <div className="flex gap-3">
                  <a
                    href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent("Hello AINO Salon, I want to book an appointment.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 bg-gradient-gold text-primary-foreground text-sm font-semibold rounded-full text-center hover:opacity-90 transition-opacity"
                  >
                    Book Now
                  </a>
                  <a
                    href={branch.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 border border-border text-sm font-medium rounded-full hover:border-primary hover:text-primary transition-colors"
                  >
                    Instagram
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Our Services" subtitle="Experience luxury beauty services tailored for you" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5]"
              >
                <img src={service.image} alt={service.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-display font-bold text-primary mb-1">{service.name}</h3>
                  <p className="text-foreground/70 text-sm">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              View All Services <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <SectionHeading title="Why Choose AINÓ" subtitle="Setting the gold standard in beauty & grooming" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-primary/30 flex items-center justify-center gold-glow">
                  <item.icon size={24} className="text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Client Love" subtitle="Real experiences from our valued clients" />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 gold-border"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} size={14} className="text-primary" fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-sm font-semibold text-primary">— {t.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto text-center">
          <SectionHeading title="Follow Us on Instagram" subtitle="Stay updated with our latest transformations" />
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.instagram.com/ainounisexsalon"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity"
            >
              @ainounisexsalon
            </a>
            <a
              href="https://www.instagram.com/ainosalon06"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-primary/30 text-primary font-semibold rounded-full hover:bg-primary/10 transition-colors"
            >
              @ainosalon06
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
