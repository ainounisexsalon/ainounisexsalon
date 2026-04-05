import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Award, Briefcase, BookOpen, CheckCircle, Star, ChevronDown, ChevronUp, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import academyImg from "@/assets/academy.jpg";

const WHATSAPP_NUMBERS: Record<string, string> = {
  Basti: "918318083496",
  Gorakhpur: "918173874417",
};

interface Course {
  name: string;
  emoji: string;
  originalFees: string;
  discountedFees: string;
  duration: string;
  modules: { title?: string; items: string[] }[];
  suitableFor: string[];
  whatYouGet?: string[];
  outcome: string[];
}

const courses: Course[] = [
  {
    name: "Basic Makeup Course",
    emoji: "💄",
    originalFees: "₹18,750 – ₹31,250",
    discountedFees: "₹15,000 – ₹25,000",
    duration: "3 Months",
    modules: [
      {
        items: [
          "Skin Types & Product Knowledge",
          "Foundation & Base Application",
          "Daily Makeup / Self Makeup",
          "Basic Eye Makeup",
          "Simple Party Look",
        ],
      },
    ],
    suitableFor: ["Beginners", "Self Makeup Learners"],
    whatYouGet: [
      "Certificate Provided",
      "Hands-on Practice on Models",
      "Live Bridal Training Exposure",
      "Internship Opportunity",
      "Portfolio Guidance",
    ],
    outcome: [
      "Strong foundation in makeup",
      "Confidence for personal & small client work",
      "Entry-level beauty skills",
    ],
  },
  {
    name: "Professional Makeup Artist Course",
    emoji: "💼",
    originalFees: "₹50,000 – ₹87,500",
    discountedFees: "₹40,000 – ₹70,000",
    duration: "3–4 Months",
    modules: [
      {
        title: "Makeup Mastery",
        items: [
          "Bridal Makeup (HD & Advanced)",
          "Engagement & Party Makeup",
          "Eye Makeup (Cut Crease, Smokey, Glitter)",
          "Face Shapes & Corrections",
          "Contouring & Highlighting",
        ],
      },
      {
        title: "Client & Business Skills",
        items: [
          "Client Handling & Consultation",
          "Hygiene & Professional Setup",
          "Freelancing Basics",
        ],
      },
      {
        title: "Advanced Learning",
        items: [
          "Hair Styling Basics (Bridal Hair, Curls, Buns)",
          "Introduction to Chemical Treatments",
          "Product Selection Strategy",
        ],
      },
    ],
    suitableFor: ["Career Start Karne Wale", "Freelancing Beginners", "Salon Job Aspirants"],
    whatYouGet: [
      "Certification",
      "Live Bridal Projects",
      "Real Client Exposure",
      "Portfolio Development",
      "Internship + Placement Guidance",
    ],
    outcome: [
      "Freelancing Ready",
      "Bridal Makeup Specialist Track",
      "Strong Industry Entry",
    ],
  },
  {
    name: "Professional Hair Stylist Course",
    emoji: "💇‍♀️",
    originalFees: "₹31,250 – ₹56,250",
    discountedFees: "₹25,000 – ₹45,000",
    duration: "2–3 Months",
    modules: [
      {
        items: [
          "Advanced Hair Cutting",
          "Hair Coloring (Global, Highlights)",
          "Styling (Blow Dry, Curls, Bridal Hair)",
          "Hair Spa & Scalp Treatment",
          "Client Handling",
        ],
      },
    ],
    suitableFor: ["Salon Job Seekers", "Hair Styling Beginners"],
    outcome: ["Salon-ready hair stylist", "Strong practical skills"],
  },
  {
    name: "Advanced Hair Diploma",
    emoji: "💎",
    originalFees: "₹62,500 – ₹1,00,000",
    discountedFees: "₹50,000 – ₹80,000",
    duration: "3–4 Months",
    modules: [
      {
        items: [
          "Keratin / Smoothening / Rebonding",
          "Balayage & Advanced Coloring",
          "Hair Botox & Nanoplastia",
          "Advanced Cuts & Styling",
          "Salon Management Basics",
        ],
      },
    ],
    suitableFor: ["Advanced Learners", "Salon Owners / Professionals"],
    outcome: ["High-income skill set", "Premium salon services expertise"],
  },
];

interface ComboCourse {
  name: string;
  tag: string;
  tagColor: string;
  includes: string[];
  originalFees: string;
  discountedFees: string;
  bestFor: string[];
}

const comboCourses: ComboCourse[] = [
  {
    name: "Basic Beauty Starter Package",
    tag: "Combo 1",
    tagColor: "bg-green-500/20 text-green-400",
    includes: ["Basic Makeup Course", "Basic Hair Styling"],
    originalFees: "₹37,500 – ₹56,250",
    discountedFees: "₹30,000 – ₹45,000",
    bestFor: ["Beginners entering beauty industry"],
  },
  {
    name: "Advanced Professional Package",
    tag: "Combo 2",
    tagColor: "bg-red-500/20 text-red-400",
    includes: ["Professional Makeup Artist Course", "Advanced Hair Diploma", "Chemical Treatments Training"],
    originalFees: "₹1,00,000 – ₹1,50,000",
    discountedFees: "₹80,000 – ₹1,20,000",
    bestFor: ["Full Career Transformation", "Freelancers & Salon Owners"],
  },
];

const whyChooseUs = [
  "100% Practical Training (Model Practice)",
  "Live Bridal Exposure",
  "Industry-Level Products Training",
  "Portfolio + Instagram Branding Support",
  "Internship + Career Guidance",
];

const CourseCard = ({ course, index }: { course: Course; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="glass-card rounded-2xl gold-border hover:gold-glow transition-shadow flex flex-col"
    >
      {/* Header */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl">{course.emoji}</span>
          <div className="flex items-center gap-2 text-xs text-primary font-medium">
            <Clock size={14} />
            {course.duration}
          </div>
        </div>
        <h3 className="text-lg font-display font-bold text-foreground mb-3">{course.name}</h3>

        {/* Fees */}
        <div className="bg-primary/5 rounded-xl p-3 mb-4">
          <p className="text-xs text-muted-foreground mb-1">💰 Fees</p>
          <p className="text-sm text-muted-foreground line-through">{course.originalFees}</p>
          <p className="text-lg font-bold text-primary">{course.discountedFees}</p>
          <span className="inline-block mt-1 text-[10px] font-semibold bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
            25% OFF
          </span>
        </div>

        {/* Suitable For */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {course.suitableFor.map((s) => (
            <span key={s} className="text-[10px] bg-secondary text-muted-foreground px-2 py-1 rounded-full">
              ✔ {s}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable Details */}
      <div className="px-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 text-xs text-primary font-medium py-2 hover:underline"
        >
          {expanded ? "Show Less" : "View Full Details"}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="pb-4 space-y-4"
          >
            {/* Modules */}
            <div>
              <p className="text-xs font-semibold text-foreground mb-2">📚 Course Modules</p>
              {course.modules.map((mod, mi) => (
                <div key={mi} className="mb-2">
                  {mod.title && (
                    <p className="text-xs font-medium text-primary mb-1">{mod.title}</p>
                  )}
                  <ul className="space-y-1">
                    {mod.items.map((item) => (
                      <li key={item} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* What You Get */}
            {course.whatYouGet && (
              <div>
                <p className="text-xs font-semibold text-foreground mb-2">🎁 What You Get</p>
                <ul className="space-y-1">
                  {course.whatYouGet.map((item) => (
                    <li key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                      <CheckCircle size={12} className="text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Outcome */}
            <div>
              <p className="text-xs font-semibold text-foreground mb-2">💡 Outcome</p>
              <ul className="space-y-1">
                {course.outcome.map((item) => (
                  <li key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                    <Star size={12} className="text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-auto p-6 pt-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
          <Award size={14} className="text-primary" />
          Certification Included • Placement Support
        </div>
      </div>
    </motion.div>
  );
};

const Courses = () => {
  const [enrollLocation, setEnrollLocation] = useState<string | null>(null);

  const handleEnroll = (loc: string) => {
    const number = WHATSAPP_NUMBERS[loc];
    const message = encodeURIComponent(
      `Hello AINÓ Academy (${loc})!\n\nI'm interested in enrolling in a course. Please share more details.\n\nThank you!`
    );
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
    setEnrollLocation(null);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-20">
        <div className="absolute inset-0">
          <img src={academyImg} alt="AINÓ Academy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/85" />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient-gold mb-4">
              AINÓ Beauty Academy
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-4">
              Learn Professional Makeup with Hands-on Training & Real Client Experience
            </p>
            <p className="text-sm text-primary font-semibold mb-8">
              🔥 Limited Seats Available — Enroll Today!
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Award, label: "Certified Courses" },
                { icon: Briefcase, label: "Job Placement" },
                { icon: BookOpen, label: "Expert Training" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2 text-sm text-foreground">
                  <item.icon size={18} className="text-primary" />
                  {item.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Individual Courses */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Our Courses" subtitle="Industry-ready programs with certification & placement support" />
          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course, i) => (
              <CourseCard key={course.name} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Combo Courses */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto">
          <SectionHeading title="🔥 Combo Courses" subtitle="High value packages for maximum learning" />
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {comboCourses.map((combo, i) => (
              <motion.div
                key={combo.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card rounded-2xl p-6 gold-border hover:gold-glow transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${combo.tagColor}`}>
                    {combo.tag}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-foreground mb-4">{combo.name}</h3>

                <p className="text-xs font-semibold text-foreground mb-2">Includes:</p>
                <ul className="space-y-1.5 mb-4">
                  {combo.includes.map((item) => (
                    <li key={item} className="text-xs text-muted-foreground flex items-center gap-2">
                      <CheckCircle size={12} className="text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="bg-primary/5 rounded-xl p-3 mb-4">
                  <p className="text-xs text-muted-foreground mb-1">💰 Fees</p>
                  <p className="text-sm text-muted-foreground line-through">{combo.originalFees}</p>
                  <p className="text-lg font-bold text-primary">{combo.discountedFees}</p>
                  <span className="inline-block mt-1 text-[10px] font-semibold bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">
                    25% OFF
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {combo.bestFor.map((s) => (
                    <span key={s} className="text-[10px] bg-secondary text-muted-foreground px-2 py-1 rounded-full">
                      ✔ {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="🚀 Why Choose Us" subtitle="What makes AINÓ Academy different" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-xl p-4 gold-border flex items-center gap-3"
              >
                <CheckCircle size={18} className="text-primary shrink-0" />
                <span className="text-sm text-foreground">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-gold mb-4">
              Start Your Career in Beauty Industry
            </h2>
            <p className="text-muted-foreground mb-2">👉 Limited Seats Available</p>
            <p className="text-muted-foreground mb-8">👉 Enquire About Courses Today</p>

            {!enrollLocation ? (
              <div className="flex flex-col items-center gap-3">
                <p className="text-sm text-foreground font-medium mb-2">Choose your nearest branch:</p>
                <div className="flex gap-4">
                  {["Basti", "Gorakhpur"].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => handleEnroll(loc)}
                      className="px-8 py-3 bg-gradient-gold text-primary-foreground font-semibold rounded-full hover:opacity-90 transition-opacity flex items-center gap-2"
                    >
                      <Phone size={16} />
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
