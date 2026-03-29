import { motion } from "framer-motion";
import { Clock, Award, Briefcase, BookOpen } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import academyImg from "@/assets/academy.jpg";

const courses = [
  {
    name: "Basic Makeup Course",
    duration: "1 Month",
    desc: "Learn foundation techniques, everyday makeup, and basic styling skills",
    features: ["Self-makeup mastery", "Basic product knowledge", "Color theory fundamentals"],
  },
  {
    name: "Advanced Makeup Course",
    duration: "3 Months",
    desc: "Master professional-level techniques for all occasions",
    features: ["HD & airbrush makeup", "Contouring & sculpting", "Special effects basics"],
  },
  {
    name: "Hair Styling Course",
    duration: "2 Months",
    desc: "Learn cutting, coloring, and advanced styling techniques",
    features: ["Precision cutting", "Color theory & application", "Bridal hair styling"],
  },
  {
    name: "Salon Management Course",
    duration: "1 Month",
    desc: "Business skills for running a successful salon",
    features: ["Client management", "Financial planning", "Team leadership"],
  },
  {
    name: "Bridal Specialist Course",
    duration: "3 Months",
    desc: "Become a certified bridal makeup and styling expert",
    features: ["Traditional & modern bridal", "Draping techniques", "Portfolio building"],
  },
];

const Courses = () => {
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
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Transform your passion into a profession with our certified beauty courses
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

      {/* Courses */}
      <section className="section-padding">
        <div className="container mx-auto">
          <SectionHeading title="Our Courses" subtitle="Industry-ready programs with certification & placement support" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, i) => (
              <motion.div
                key={course.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 gold-border hover:gold-glow transition-shadow group"
              >
                <div className="flex items-center gap-2 text-xs text-primary font-medium mb-3">
                  <Clock size={14} />
                  {course.duration}
                </div>
                <h3 className="text-lg font-display font-bold text-foreground mb-2">{course.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{course.desc}</p>
                <ul className="space-y-2 mb-6">
                  {course.features.map((f) => (
                    <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Award size={14} className="text-primary" />
                  Certification Included • Job Placement Support
                </div>
                <a
                  href="https://wa.me/918318083496?text=Hello%20AINO%20Academy%2C%20I%20am%20interested%20in%20enrolling%20in%20a%20course."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 bg-gradient-gold text-primary-foreground text-sm font-semibold rounded-full text-center hover:opacity-90 transition-opacity"
                >
                  Enroll Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Courses;
