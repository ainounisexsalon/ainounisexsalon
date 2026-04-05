import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import instagramBastiImg from "@/assets/instagram-basti.png";
import SectionHeading from "@/components/SectionHeading";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import galleryMakeup from "@/assets/gallery-makeup.jpg";
import galleryInterior from "@/assets/gallery-interior.jpg";
import serviceGroom from "@/assets/service-groom.jpg";
import heroBanner from "@/assets/hero-banner.jpg";
import academy from "@/assets/academy.jpg";
import galleryCustomer1 from "@/assets/gallery-customer1.jpg";
import galleryCustomer2 from "@/assets/gallery-customer2.jpg";
import galleryCustomer3 from "@/assets/gallery-customer3.jpg";
import galleryCustomer4 from "@/assets/gallery-customer4.jpg";
import galleryCustomer5 from "@/assets/gallery-customer5.jpg";
import gallerySalonExterior from "@/assets/gallery-salon-exterior.jpg";
import gallerySalonWash from "@/assets/gallery-salon-wash.jpg";
import gallerySalonChairs from "@/assets/gallery-salon-chairs.jpg";
import gallerySkincare1 from "@/assets/gallery-skincare1.jpg";
import gallerySkincare2 from "@/assets/gallery-skincare2.jpg";
import galleryCustomer6 from "@/assets/gallery-customer6.jpg";
import galleryBridal1 from "@/assets/gallery-bridal1.jpg";
import galleryBridal2 from "@/assets/gallery-bridal2.jpg";
import galleryBridal3 from "@/assets/gallery-bridal3.jpg";
import galleryBridal4 from "@/assets/gallery-bridal4.jpg";
import galleryBridal5 from "@/assets/gallery-bridal5.jpg";
import galleryBridal6 from "@/assets/gallery-bridal6.jpg";
import galleryBridal7 from "@/assets/gallery-bridal7.jpg";
import galleryBridal8 from "@/assets/gallery-bridal8.jpg";
import galleryBridal9 from "@/assets/gallery-bridal9.jpg";
import galleryBaSkincare from "@/assets/gallery-ba-skincare.jpg";
import galleryBaHair from "@/assets/gallery-ba-hair.jpg";
import galleryBaMakeup1 from "@/assets/gallery-ba-makeup1.jpg";
import galleryBaMakeup2 from "@/assets/gallery-ba-makeup2.jpg";
import galleryHair1 from "@/assets/gallery-hair1.jpg";
import galleryHair2 from "@/assets/gallery-hair2.jpg";
import galleryCustomer7 from "@/assets/gallery-customer7.jpg";
import galleryCustomer8 from "@/assets/gallery-customer8.jpg";
import galleryHair3 from "@/assets/gallery-hair3.jpg";
import { X, Instagram } from "lucide-react";

const categories = ["All", "Customer", "Bridal", "Hair", "Makeup", "Skin Care", "Before After", "Salon"];

const images = [
  { src: galleryCustomer1, category: "Customer", alt: "Party Makeup Look" },
  { src: galleryCustomer2, category: "Customer", alt: "Haldi Ceremony Look" },
  { src: galleryCustomer3, category: "Bridal", alt: "Bridal Makeup" },
  { src: galleryCustomer4, category: "Hair", alt: "Updo Hairstyle with Pearls" },
  { src: galleryCustomer5, category: "Customer", alt: "Evening Gown Styling" },
  { src: gallerySalonExterior, category: "Salon", alt: "AINÓ Salon Exterior" },
  { src: gallerySalonWash, category: "Salon", alt: "Wash Station" },
  { src: gallerySalonChairs, category: "Salon", alt: "Styling Stations" },
  { src: serviceBridal, category: "Bridal", alt: "Bridal Makeup" },
  { src: serviceHair, category: "Hair", alt: "Hair Styling" },
  { src: galleryMakeup, category: "Makeup", alt: "Professional Makeup" },
  { src: galleryInterior, category: "Salon", alt: "Salon Interior" },
  { src: serviceGroom, category: "Hair", alt: "Groom Styling" },
  { src: heroBanner, category: "Makeup", alt: "Glamour Makeup" },
  { src: academy, category: "Salon", alt: "Academy" },
  { src: gallerySkincare1, category: "Skin Care", alt: "Facial Treatment" },
  { src: gallerySkincare2, category: "Skin Care", alt: "Derma Treatment" },
  { src: galleryCustomer6, category: "Customer", alt: "Party Look Styling" },
  { src: galleryBridal1, category: "Bridal", alt: "Traditional Bridal Look" },
  { src: galleryBridal2, category: "Bridal", alt: "Bridal with Green Jewellery" },
  { src: galleryBridal3, category: "Bridal", alt: "Ice Blue Bridal Gown" },
  { src: galleryBridal4, category: "Bridal", alt: "Red Bridal with Bouquet" },
  { src: galleryBridal5, category: "Bridal", alt: "Maroon Bridal Duo Look" },
  { src: galleryBridal6, category: "Bridal", alt: "Elegant Bridal Portrait" },
  { src: galleryBridal7, category: "Bridal", alt: "Red Bridal with Gold Jewellery" },
  { src: galleryBridal8, category: "Bridal", alt: "Classic Red Bridal Look" },
  { src: galleryBridal9, category: "Bridal", alt: "Golden Bridal Styling" },
  { src: galleryBaSkincare, category: "Before After", alt: "Skin Care Before & After" },
  { src: galleryBaHair, category: "Before After", alt: "Hair Treatment Before & After" },
  { src: galleryBaMakeup1, category: "Before After", alt: "Makeup Transformation" },
  { src: galleryBaMakeup2, category: "Before After", alt: "Party Makeover Before & After" },
  { src: galleryHair1, category: "Hair", alt: "Layered Hair Styling" },
  { src: galleryHair2, category: "Hair", alt: "Bouncy Blow Dry" },
  { src: galleryCustomer7, category: "Customer", alt: "Golden Gown Party Look" },
  { src: galleryCustomer8, category: "Customer", alt: "Floral Lehenga Look" },
  { src: galleryHair3, category: "Hair", alt: "Hair Color & Cut" },
];

const instagramAccounts = [
  {
    handle: "@ainounisexsalon",
    url: "https://www.instagram.com/ainounisexsalon",
    branch: "Basti",
  },
  {
    handle: "@ainosalon06",
    url: "https://www.instagram.com/ainosalon06",
    branch: "Gorakhpur",
  },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

  // Load Instagram embed script and process embeds
  useEffect(() => {
    const processEmbeds = () => {
      if ((window as any).instgrm) {
        (window as any).instgrm.Embeds.process();
      }
    };

    // Remove any existing instagram embed script to force reload
    const existingScript = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
    if (existingScript) {
      existingScript.remove();
    }

    // Reset instgrm object so it re-processes
    if ((window as any).instgrm) {
      delete (window as any).instgrm;
    }

    const script = document.createElement("script");
    script.src = "https://www.instagram.com/embed.js";
    script.async = true;
    script.onload = () => {
      setTimeout(processEmbeds, 500);
    };
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Our Gallery" subtitle="Explore our finest work and transformations" />

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-sm rounded-full font-medium transition-all ${
                  active === cat
                    ? "bg-gradient-gold text-primary-foreground"
                    : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence>
              {filtered.map((img, i) => (
                <motion.div
                  key={`${img.alt}-${i}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative rounded-xl overflow-hidden cursor-pointer aspect-square"
                  onClick={() => setLightbox(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors flex flex-col items-center justify-center gap-1">
                    <span className="text-foreground font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      View
                    </span>
                    <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                      {img.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Instagram Feeds */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <SectionHeading
            title="Follow Us on Instagram"
            subtitle="See our latest transformations and updates from both branches"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {/* Basti - Static Image */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Instagram className="text-primary" size={20} />
                <a
                  href="https://www.instagram.com/ainounisexsalon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                >
                  @ainounisexsalon
                </a>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  Basti
                </span>
              </div>
              <a
                href="https://www.instagram.com/ainounisexsalon"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl overflow-hidden border border-border bg-card"
              >
                <img
                  src={instagramBastiImg}
                  alt="AINÓ Salon Basti Instagram Profile"
                  className="w-full max-w-[540px] mx-auto object-cover"
                  loading="lazy"
                />
              </a>
              <div className="text-center">
                <a
                  href="https://www.instagram.com/ainounisexsalon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-gold text-primary-foreground text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
                >
                  <Instagram size={16} />
                  Follow Basti Branch
                </a>
              </div>
            </div>

            {/* Gorakhpur - Embed */}
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Instagram className="text-primary" size={20} />
                <a
                  href="https://www.instagram.com/ainosalon06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                >
                  @ainosalon06
                </a>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                  Gorakhpur
                </span>
              </div>
              <div className="rounded-xl overflow-hidden border border-border bg-card">
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink="https://www.instagram.com/ainosalon06/"
                  data-instgrm-version="14"
                  style={{
                    background: "transparent",
                    border: 0,
                    margin: "0 auto",
                    maxWidth: "540px",
                    minWidth: "326px",
                    width: "100%",
                  }}
                />
              </div>
              <div className="text-center">
                <a
                  href="https://www.instagram.com/ainosalon06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-gold text-primary-foreground text-sm font-semibold rounded-full hover:opacity-90 transition-opacity"
                >
                  <Instagram size={16} />
                  Follow Gorakhpur Branch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt="Gallery"
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
