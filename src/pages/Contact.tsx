import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Instagram, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const branches = [
  {
    city: "Basti",
    address: "Mauja Pikaura, Shiv Gulam, H no – 89, opposite CANARA BANK, Malviya Nagar, Pikura Mohalla, Basti, Uttar Pradesh 272001",
    phone: "+91 83180 83496",
    whatsapp: "918318083496",
    instagram: "https://www.instagram.com/ainounisexsalon",
    instaHandle: "@ainounisexsalon",
    stars: "4.5",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.0!2d82.76!3d26.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBasti%2C+Uttar+Pradesh!5e0!3m2!1sen!2sin!4v1",
  },
  {
    city: "Gorakhpur",
    address: "Ground Floor, Kharaiya Pokhara, 59 A, Medical College Road, Basharatpur East, B Colony Shahpur, Gorakhpur, Uttar Pradesh 273006",
    phone: "+91 81738 74417",
    whatsapp: "918173874417",
    instagram: "https://www.instagram.com/ainosalon06",
    instaHandle: "@ainosalon06",
    stars: "4.7",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3548.0!2d83.37!3d26.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sGorakhpur%2C+Uttar+Pradesh!5e0!3m2!1sen!2sin!4v1",
  },
];

const Contact = () => {
  const [selectedLocation, setSelectedLocation] = useState<"basti" | "gorakhpur" | null>(null);
  const [action, setAction] = useState<"appointment" | "query" | null>(null);

  const handleBooking = () => {
    if (!selectedLocation) return;
    const phone = selectedLocation === "basti" ? "918318083496" : "918173874417";
    const message =
      action === "appointment"
        ? "Hello AINO Salon, I want to book an appointment."
        : "Hello AINO Salon, I have a query.";
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Contact Us" subtitle="Visit our salons or book an appointment instantly" />

          {/* Branches */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {branches.map((branch) => (
              <motion.div
                key={branch.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl overflow-hidden gold-border"
              >
                <div className="aspect-video bg-muted">
                  <iframe
                    src={branch.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`AINÓ ${branch.city}`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-primary mb-4">
                    AINÓ — {branch.city}
                  </h3>
                  <div className="space-y-3 text-sm text-muted-foreground">
                    <div className="flex gap-2">
                      <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                      {branch.address}
                    </div>
                    <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="flex gap-2 items-center hover:text-primary transition-colors">
                      <Phone size={16} className="text-primary" />
                      {branch.phone}
                    </a>
                    <a href={branch.instagram} target="_blank" rel="noopener noreferrer" className="flex gap-2 items-center hover:text-primary transition-colors">
                      <Instagram size={16} className="text-primary" />
                      {branch.instaHandle}
                    </a>
                  </div>
                  <a
                    href={`https://wa.me/${branch.whatsapp}?text=${encodeURIComponent("Hello AINO Salon, I want to book an appointment.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full py-3 bg-gradient-gold text-primary-foreground font-semibold rounded-full text-center block hover:opacity-90 transition-opacity"
                  >
                    Book via WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Booking System */}
          <div className="max-w-lg mx-auto">
            <SectionHeading title="Quick Booking" subtitle="Book an appointment or make a query in seconds" />
            <div className="glass-card rounded-2xl p-8 gold-border gold-glow">
              {/* Step 1 */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">Step 1: Select Location</p>
                <div className="grid grid-cols-2 gap-3">
                  {(["basti", "gorakhpur"] as const).map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { setSelectedLocation(loc); setAction(null); }}
                      className={`py-3 rounded-xl text-sm font-medium transition-all ${
                        selectedLocation === loc
                          ? "bg-gradient-gold text-primary-foreground"
                          : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      📍 {loc.charAt(0).toUpperCase() + loc.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              {selectedLocation && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
                  <p className="text-sm font-semibold text-foreground mb-3">Step 2: Choose Action</p>
                  <div className="grid grid-cols-2 gap-3">
                    {(["appointment", "query"] as const).map((a) => (
                      <button
                        key={a}
                        onClick={() => setAction(a)}
                        className={`py-3 rounded-xl text-sm font-medium transition-all ${
                          action === a
                            ? "bg-gradient-gold text-primary-foreground"
                            : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
                        }`}
                      >
                        {a === "appointment" ? "📅 Book Appointment" : "❓ Make a Query"}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Submit */}
              {selectedLocation && action && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <button
                    onClick={handleBooking}
                    className="w-full py-3.5 bg-[#25D366] text-[#fff] font-semibold rounded-full flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle size={18} />
                    Continue on WhatsApp
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
