import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import galleryMakeup from "@/assets/gallery-makeup.jpg";
import galleryInterior from "@/assets/gallery-interior.jpg";
import serviceGroom from "@/assets/service-groom.jpg";
import heroBanner from "@/assets/hero-banner.jpg";
import academy from "@/assets/academy.jpg";
import { X } from "lucide-react";

const categories = ["All", "Bridal", "Hair", "Makeup", "Salon Interior"];

const images = [
  { src: serviceBridal, category: "Bridal", alt: "Bridal Makeup" },
  { src: serviceHair, category: "Hair", alt: "Hair Styling" },
  { src: galleryMakeup, category: "Makeup", alt: "Professional Makeup" },
  { src: galleryInterior, category: "Salon Interior", alt: "Salon Interior" },
  { src: serviceGroom, category: "Hair", alt: "Groom Styling" },
  { src: heroBanner, category: "Makeup", alt: "Glamour Makeup" },
  { src: academy, category: "Salon Interior", alt: "Academy" },
  { src: serviceBridal, category: "Bridal", alt: "Bridal Look" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = active === "All" ? images : images.filter((img) => img.category === active);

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
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors flex items-center justify-center">
                    <span className="text-foreground font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      View
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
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
