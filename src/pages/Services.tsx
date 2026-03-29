import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import serviceHair from "@/assets/service-hair.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceGroom from "@/assets/service-groom.jpg";
import galleryMakeup from "@/assets/gallery-makeup.jpg";

const categories = [
  {
    title: "Hair Services",
    image: serviceHair,
    services: [
      { name: "Haircut & Styling", desc: "Precision cuts tailored to your face shape", price: "₹300+" },
      { name: "Hair Spa", desc: "Deep conditioning and relaxation treatment", price: "₹500+" },
      { name: "Hair Coloring", desc: "Global, highlights, balayage & fashion colors", price: "₹1,500+" },
      { name: "Keratin Treatment", desc: "Smooth, frizz-free hair for weeks", price: "₹3,000+" },
    ],
  },
  {
    title: "Skin Services",
    image: galleryMakeup,
    services: [
      { name: "Facial", desc: "Customized facials for radiant, glowing skin", price: "₹500+" },
      { name: "Cleanup", desc: "Deep cleansing for fresh, clear skin", price: "₹300+" },
      { name: "Skin Polishing", desc: "Brighten and even out your skin tone", price: "₹800+" },
    ],
  },
  {
    title: "Bridal Services",
    image: serviceBridal,
    services: [
      { name: "Bridal Makeup", desc: "Your dream bridal look, perfected by experts", price: "₹15,000+" },
      { name: "Engagement Makeup", desc: "Stunning looks for your special day", price: "₹8,000+" },
      { name: "Party Makeup", desc: "Glamorous looks for every occasion", price: "₹3,000+" },
    ],
  },
  {
    title: "Groom Services",
    image: serviceGroom,
    services: [
      { name: "Groom Makeup", desc: "Look your best on your big day", price: "₹5,000+" },
      { name: "Styling", desc: "Complete grooming and styling package", price: "₹2,000+" },
      { name: "Beard Grooming", desc: "Sharp, well-defined beard shaping", price: "₹300+" },
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading
            title="Our Services"
            subtitle="Experience luxury beauty services tailored to perfection"
          />

          <div className="space-y-20">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className={`grid lg:grid-cols-2 gap-10 items-center ${ci % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={ci % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        loading="lazy"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className={ci % 2 === 1 ? "lg:order-1" : ""}>
                    <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient-gold mb-6">
                      {cat.title}
                    </h3>
                    <div className="space-y-4">
                      {cat.services.map((s) => (
                        <div
                          key={s.name}
                          className="glass-card rounded-xl p-4 gold-border flex items-center justify-between group hover:gold-glow transition-shadow"
                        >
                          <div>
                            <h4 className="font-semibold text-foreground text-sm">{s.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
                          </div>
                          <div className="text-right shrink-0 ml-4">
                            <p className="text-primary font-semibold text-sm">{s.price}</p>
                            <Link
                              to="/contact"
                              className="text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                              Book Now →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
