import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceGroom from "@/assets/service-groom.jpg";
import galleryMakeup from "@/assets/gallery-makeup.jpg";

const bridalPackages = [
  { name: "Royal Bridal Package", desc: "Complete bridal makeup, hair styling, draping & jewelry setting", price: "₹25,000+" },
  { name: "Engagement Glam", desc: "Stunning engagement look with HD makeup & styling", price: "₹10,000+" },
  { name: "Party Look", desc: "Glamorous party makeup & hair for any occasion", price: "₹5,000+" },
];

const groomPackages = [
  { name: "Groom Premium Package", desc: "Complete groom styling with makeup, hair & beard grooming", price: "₹8,000+" },
  { name: "Groom Essential", desc: "Clean, sharp look with basic makeup & styling", price: "₹4,000+" },
];

const Bridal = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Bridal Section */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Bridal Beauty" subtitle="Your dream bridal look, perfected by our expert artists" />
          <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                  <img src={serviceBridal} alt="Bridal Makeup" loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] mt-8">
                  <img src={galleryMakeup} alt="Makeup" loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold text-gradient-gold mb-6">Premium Bridal Packages</h3>
              <div className="space-y-4">
                {bridalPackages.map((pkg) => (
                  <div key={pkg.name} className="glass-card rounded-xl p-5 gold-border">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-foreground">{pkg.name}</h4>
                      <span className="text-primary font-semibold text-sm">{pkg.price}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{pkg.desc}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-block mt-6 px-8 py-3 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity"
              >
                Book Bridal Consultation
              </Link>
            </motion.div>
          </div>

          {/* Groom Section */}
          <div className="border-t border-border pt-16">
            <SectionHeading title="Groom Styling" subtitle="Look your absolute best on the biggest day of your life" />
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-display font-bold text-gradient-gold mb-6">Groom Packages</h3>
                <div className="space-y-4">
                  {groomPackages.map((pkg) => (
                    <div key={pkg.name} className="glass-card rounded-xl p-5 gold-border">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{pkg.name}</h4>
                        <span className="text-primary font-semibold text-sm">{pkg.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{pkg.desc}</p>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-block mt-6 px-8 py-3 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity"
                >
                  Book Groom Consultation
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img src={serviceGroom} alt="Groom Styling" loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Bridal;
