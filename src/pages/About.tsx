import { motion } from "framer-motion";
import { Instagram, Award, Users, Heart, Sparkles } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import founderImg from "@/assets/founder.jpg";

const timeline = [
  { year: "Foundation", desc: "Started with a passion for beauty and empowering youth through skill development" },
  { year: "AINÓ Basti", desc: "Opened the first AINÓ Unisex Salon in Basti, Uttar Pradesh" },
  { year: "Academy", desc: "Launched AINÓ Beauty Academy offering certified professional courses" },
  { year: "AINÓ Gorakhpur", desc: "Expanded with a premium branch in Gorakhpur" },
  { year: "Franchise", desc: "Began franchise model to build India's trusted salon chain" },
];

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-6">
                Meet Our Founder
              </h1>
              <h2 className="text-2xl font-display text-foreground mb-2">Ishu Chaurasiya</h2>
              <p className="text-primary text-sm font-medium mb-6">
                पूर्व विधानसभा प्रत्याशी, फरेंदा (महाराजगंज) | Founder, AINÓ Salon & Academy
              </p>
              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <p>
                  Ishu Chaurasiya is a visionary entrepreneur and leader whose passion for beauty
                  and empowerment led to the creation of AINÓ Unisex Salon & Academy. With a mission
                  to empower India's youth through professional beauty skills, she has built a brand
                  that stands for excellence, luxury, and opportunity.
                </p>
                <p>
                  From humble beginnings to establishing multiple salon locations and a thriving academy,
                  Ishu's journey is a testament to dedication, hard work, and an unwavering belief in
                  skill-based employment as a path to empowerment.
                </p>
                <p>
                  Her leadership philosophy centers around nurturing talent, providing affordable luxury
                  to clients, and building India's most trusted salon and academy chain.
                </p>
              </div>
              <a
                href="https://www.instagram.com/ishusai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-primary hover:text-gold-light transition-colors font-medium"
              >
                <Instagram size={18} />
                @ishusai
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden gold-border border gold-glow">
                <img src={founderImg} alt="Ishu Chaurasiya - Founder of AINÓ" className="w-full aspect-square object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 glass-card rounded-xl p-4 gold-border border">
                <p className="text-primary font-display italic text-sm">
                  "Empowering youth through beauty skills is not just a business — it's a mission."
                </p>
                <p className="text-xs text-muted-foreground mt-2">— Ishu Chaurasiya</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-secondary">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Sparkles, title: "Vision", desc: "Empower India's youth through professional beauty education and employment" },
              { icon: Award, title: "Mission", desc: "Build India's most trusted salon & academy chain with affordable luxury" },
              { icon: Users, title: "Community", desc: "Creating a network of skilled beauty professionals across India" },
              { icon: Heart, title: "Values", desc: "Excellence, empowerment, integrity, and innovation in everything we do" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center gold-border"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full border border-primary/30 flex items-center justify-center">
                  <item.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Our Journey" subtitle="The AINÓ story — from passion to a growing brand" />
          <div className="max-w-2xl mx-auto space-y-8">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-gradient-gold shrink-0" />
                  {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-border" />}
                </div>
                <div className="pb-8">
                  <h4 className="text-primary font-semibold mb-1">{item.year}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
