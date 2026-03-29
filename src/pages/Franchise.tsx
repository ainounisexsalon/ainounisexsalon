import { motion } from "framer-motion";
import { TrendingUp, Shield, Users, Headphones, BarChart3, Award, Building2, UserCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import franchiseHero from "@/assets/franchise-hero.jpg";

const benefits = [
  { icon: TrendingUp, title: "Growing Industry", desc: "India's beauty industry is booming with 20%+ annual growth" },
  { icon: Shield, title: "Proven Model", desc: "Battle-tested business model with demonstrated profitability" },
  { icon: Users, title: "Brand Support", desc: "Full marketing, branding, and operational support" },
  { icon: BarChart3, title: "High ROI", desc: "Flexible investment options with attractive returns" },
];

const support = [
  { icon: Award, title: "Training Support", desc: "Complete staff training and certification programs" },
  { icon: Building2, title: "Setup Assistance", desc: "End-to-end salon setup and interior design guidance" },
  { icon: Headphones, title: "Marketing Support", desc: "Digital marketing, social media, and local promotion" },
  { icon: UserCheck, title: "Hiring Assistance", desc: "Help with recruiting and training qualified staff" },
];

const Franchise = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-24">
        <div className="absolute inset-0">
          <img src={franchiseHero} alt="AINÓ Franchise" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-gold mb-4">
              Join AINÓ as a Franchise Partner
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Be part of India's fastest-growing salon & academy brand
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/918318083496?text=Hello%2C%20I%20am%20interested%20in%20the%20AINO%20franchise%20opportunity."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity"
              >
                Apply for Franchise
              </a>
              <a
                href="https://wa.me/918318083496?text=Hello%2C%20I%20want%20to%20talk%20to%20an%20expert%20about%20AINO%20franchise."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 border border-primary/30 text-primary font-semibold rounded-full hover:bg-primary/10 transition-colors"
              >
                Talk to Expert
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Why Invest in AINÓ" subtitle="A proven opportunity in a booming industry" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center gold-border hover:gold-glow transition-shadow"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-primary/30 flex items-center justify-center">
                  <item.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Support System */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <SectionHeading title="Our Support System" subtitle="We provide everything you need to succeed" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {support.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 gold-border"
              >
                <item.icon size={24} className="text-primary mb-4" />
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 gold-border gold-glow max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-display font-bold text-gradient-gold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-muted-foreground mb-8">
              Invest in a franchise that combines beauty, education, and proven profitability.
            </p>
            <a
              href="https://wa.me/918318083496?text=Hello%2C%20I%20am%20interested%20in%20the%20AINO%20franchise%20opportunity."
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity inline-block"
            >
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Franchise;
