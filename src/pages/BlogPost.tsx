import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, ChevronRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import { BLOG_POSTS } from "./Blog";

const BLOG_CONTENT: Record<string, { sections: { heading: string; body: string }[]; faqs?: { q: string; a: string }[] }> = {
  "best-bridal-makeup-basti": {
    sections: [
      { heading: "Why Choose AINÓ for Bridal Makeup in Basti?", body: "AINÓ Salon is Basti's most trusted name for bridal makeup, with a 4.6-star Google rating and hundreds of happy brides. Our certified makeup artists use premium international products and specialize in HD Airbrush techniques that last 12+ hours — perfect for long wedding ceremonies and photo sessions.\n\nEvery bride deserves to look her absolute best, and at AINÓ, we customize every bridal look based on skin type, outfit color, and personal preferences." },
      { heading: "Our Bridal Packages", body: "We offer a range of bridal packages to suit every budget:\n\n• Classic Crème Bridal: ₹8,500\n• Liquid Lustre Bridal: ₹12,000+\n• Ultimate Airbrush: ₹18,000+\n• HD Airbrush: ₹24,000+\n• Premium Bridal: ₹31,000\n• Designer Bridal: ₹41,000\n\nEvery package includes professional makeup, hairstyling, and saree draping. Bridal trials are also available." },
      { heading: "What Makes HD Airbrush Makeup Special?", body: "HD Airbrush makeup is the gold standard for bridal looks. It uses a specialized airbrush tool to create an ultra-smooth, lightweight finish that photographs beautifully and lasts all day without touch-ups.\n\nUnlike traditional makeup, airbrush makeup doesn't clog pores and is perfect for all skin types, including sensitive and acne-prone skin." },
      { heading: "Pre-Bridal Packages", body: "Start your bridal journey early with our pre-bridal packages:\n\n• Express 1: ₹10,300 – Hair Cut, Spa, Waxing, Threading, Detan, Manicure & Pedicure\n• Express 2: ₹13,300 – Premium Spa, Brightening treatments, Signature rituals\n\nWe recommend starting pre-bridal treatments 2-3 months before your wedding for the best results." },
      { heading: "Book Your Bridal Consultation", body: "Ready to plan your wedding look? Contact AINÓ Basti for a free bridal consultation.\n\n📍 Mauja Pikaura, Malviya Nagar, Basti\n📞 +91 83180 83496\n\nBook via WhatsApp for fastest response!" },
    ],
    faqs: [
      { q: "How much does bridal makeup cost at AINÓ Basti?", a: "Bridal makeup packages range from ₹8,500 (Classic) to ₹41,000 (Designer). All packages include makeup, hair, and draping." },
      { q: "Is trial makeup available before the wedding?", a: "Yes! We offer bridal makeup trials so you can see your look before the big day." },
      { q: "How long does bridal makeup last?", a: "Our HD Airbrush bridal makeup lasts 12+ hours without touch-ups." },
      { q: "Do you provide groom makeup too?", a: "Yes, we offer professional groom styling and grooming services." },
    ],
  },
  "top-salon-gorakhpur": {
    sections: [
      { heading: "Premium Salon Experience on Medical College Road", body: "AINÓ on Medical College Road, Gorakhpur brings metro-level salon experience to eastern UP. With a 4.7-star Google rating, we're the city's most trusted destination for hair, skin, and beauty services.\n\nOur salon features a luxurious ambiance, certified professionals, and premium international products — all at affordable pricing." },
      { heading: "Complete Range of Services", body: "At AINÓ Gorakhpur, we offer:\n\n• Hair: Cuts, styling, coloring, highlights, smoothening, keratin, rebonding, spa\n• Skin: Facials (Korean, O3, Bridal Glow), clean-ups, detan, bleach\n• Body: Waxing, threading, manicure, pedicure, nail art\n• Makeup: Bridal, party, engagement, daily/corporate\n• Grooming: Complete men's grooming services" },
      { heading: "Why Clients Love AINÓ Gorakhpur", body: "1. Certified Professionals — Our stylists and artists are trained in latest techniques\n2. Premium Products — We use only top-quality, skin-safe products\n3. Affordable Luxury — Metro-level services at Gorakhpur-friendly prices\n4. Hygiene First — Sanitized tools, disposable supplies, clean environment\n5. Personalized Service — Every client gets customized attention" },
      { heading: "AINÓ Academy — Start Your Beauty Career", body: "We also run a professional beauty academy offering courses from ₹15,000 to ₹1,20,000. Get certified, build your portfolio, and start earning within 3-6 months with our placement support." },
      { heading: "Visit Us Today", body: "📍 Ground Floor, 59A, Medical College Road, Gorakhpur\n📞 +91 81738 74417\n\n⏰ Open daily: 10 AM – 8 PM" },
    ],
  },
  "pre-bridal-skincare-tips": {
    sections: [
      { heading: "Start Early – The Pre-Bridal Timeline", body: "The key to glowing bridal skin is starting early. Ideally, begin your pre-bridal skincare routine 3 months before the wedding. This gives your skin enough time to respond to treatments and glow naturally on your big day." },
      { heading: "Month 3: Foundation Phase", body: "• Start with a professional skin analysis at AINÓ\n• Begin monthly facials (Korean Facial or O3 Bridal Glow recommended)\n• Start a consistent home skincare routine\n• Address any specific concerns (acne, pigmentation, dark circles)" },
      { heading: "Month 2: Intensive Care", body: "• Continue monthly facials\n• Add detan treatments for even skin tone\n• Start body polishing for overall glow\n• Begin waxing schedule to allow skin to settle before the wedding" },
      { heading: "Week Before: Final Prep", body: "• Light facial or clean-up (5-7 days before)\n• Threading and grooming (3-4 days before)\n• Manicure and pedicure (2-3 days before)\n• Stay hydrated, sleep well, and relax!" },
      { heading: "Recommended AINÓ Pre-Bridal Packages", body: "• Express 1 (₹10,300): Complete basic prep\n• Express 2 (₹13,300): Premium spa + brightening treatments\n\nBook your pre-bridal consultation at AINÓ Basti (+91 83180 83496) or Gorakhpur (+91 81738 74417)." },
    ],
    faqs: [
      { q: "When should I start pre-bridal skincare?", a: "Ideally 3 months before your wedding for best results." },
      { q: "Which facial is best for bridal glow?", a: "Korean Facial (₹4,500) or O3 Bridal Glow (₹4,600) are our top recommendations." },
      { q: "Can I get a facial the day before my wedding?", a: "We recommend facials 5-7 days before to avoid any reactions. A light clean-up can be done 2-3 days before." },
    ],
  },
  "makeup-artist-career-guide": {
    sections: [
      { heading: "Beauty Industry – A Booming Career", body: "The Indian beauty industry is growing at 20%+ annually. With the rise of social media, weddings, and personal grooming culture, the demand for skilled makeup artists has never been higher.\n\nWhether you want to freelance, work in top salons, or start your own studio — a professional makeup course is your ticket." },
      { heading: "Courses at AINÓ Academy", body: "💄 Basic Makeup Course\n• Duration: 3 months | Fees: ₹15,000–₹25,000\n• Learn: Skin types, foundation, daily & party makeup\n• Best for: Beginners, self-makeup enthusiasts\n\n💼 Professional Makeup Artist Course\n• Duration: 3-4 months | Fees: ₹40,000–₹70,000\n• Learn: Bridal (HD/Airbrush), client handling, freelancing\n• Best for: Career-oriented students\n\n💇‍♀️ Hair Courses\n• Hair Stylist: ₹25,000–₹45,000\n• Advanced Hair Diploma: ₹50,000–₹80,000\n\n🔥 Combo Courses: ₹30,000–₹1,20,000 (Best value!)" },
      { heading: "Earning Potential", body: "• Freelance Makeup Artist: ₹15,000–₹50,000/month\n• Salon Hair Stylist: ₹12,000–₹35,000/month\n• Bridal Makeup Artist: ₹25,000–₹1,00,000+ per event\n• Top artists earn lakhs per month!\n\nWith AINÓ's placement support and portfolio development, many students start earning within 3-6 months." },
      { heading: "What You Get at AINÓ Academy", body: "✔ Industry-recognized certification\n✔ 100% practical training on live models\n✔ Real bridal project experience\n✔ Portfolio development\n✔ Internship opportunity\n✔ Placement support\n✔ Flexible batch timings\n\n🔥 25% OFF currently running on all courses!" },
      { heading: "Enroll Today", body: "Start your beauty career at AINÓ Academy!\n\n📍 Basti: +91 83180 83496\n📍 Gorakhpur: +91 81738 74417\n\nFree demo class and career counseling available!" },
    ],
    faqs: [
      { q: "Do I need prior experience to join?", a: "No! Our Basic course is designed for complete beginners." },
      { q: "Will I get a job after the course?", a: "Yes, we provide placement support, internship, and freelancing guidance." },
      { q: "Is EMI available for course fees?", a: "Flexible payment options can be discussed during counseling." },
    ],
  },
  "hair-smoothening-vs-keratin": {
    sections: [
      { heading: "Understanding the Difference", body: "Both hair smoothening and keratin treatment aim to reduce frizz and give you smoother, manageable hair. But they work differently and suit different hair types.\n\nChoosing the right one depends on your hair condition, desired result, and maintenance preferences." },
      { heading: "Hair Smoothening", body: "• What: Chemical treatment that permanently restructures hair bonds\n• Result: Poker-straight, sleek hair\n• Duration: 6-8 months\n• Best for: Very curly or wavy hair\n• Maintenance: Sulfate-free shampoo, no tying for 72 hours\n• Price: Varies by hair length (consult at AINÓ)" },
      { heading: "Keratin Treatment", body: "• What: Protein treatment that coats hair with keratin\n• Result: Soft, frizz-free, natural-looking hair (retains some wave)\n• Duration: 3-6 months\n• Best for: Frizzy, damaged, or dry hair\n• Maintenance: Sulfate-free products recommended\n• Price: Varies by hair length (consult at AINÓ)" },
      { heading: "Which Should You Choose?", body: "Choose Smoothening if:\n• You want completely straight hair\n• You have very curly/wavy hair\n• You're okay with more maintenance\n\nChoose Keratin if:\n• You want natural-looking frizz reduction\n• Your hair is damaged or dry\n• You want a gentler treatment\n\nNot sure? Visit AINÓ for a free hair consultation!" },
      { heading: "Book Your Hair Consultation", body: "Our hair experts at AINÓ will analyze your hair type and recommend the best treatment.\n\n📍 Basti: +91 83180 83496\n📍 Gorakhpur: +91 81738 74417\n\nWalk-in or WhatsApp to book!" },
    ],
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const content = slug ? BLOG_CONTENT[slug] : null;

  if (!post || !content) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Blog post not found</p>
          <Link to="/blog" className="text-primary hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  const faqSchema = content.faqs ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  } : null;

  return (
    <>
      <SEOHead
        title={`${post.title} | AINÓ Salon Blog`}
        description={post.excerpt}
        canonical={`/blog/${slug}`}
        keywords={`${post.category.toLowerCase()}, AINÓ salon, beauty tips, ${post.title.toLowerCase().split(" ").slice(0, 4).join(" ")}`}
      />

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="pt-24 pb-16">
        <article className="container mx-auto px-4 max-w-3xl">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-8">
            <ArrowLeft size={14} />
            Back to Blog
          </Link>

          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                {post.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar size={12} />
                {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock size={12} />
                {post.readTime} read
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground leading-tight">
              {post.title}
            </h1>
          </motion.header>

          <div className="space-y-10">
            {content.sections.map((section, i) => (
              <motion.section
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="text-xl font-display font-bold text-foreground mb-4">{section.heading}</h2>
                <div className="text-muted-foreground leading-relaxed whitespace-pre-line">{section.body}</div>
              </motion.section>
            ))}
          </div>

          {content.faqs && content.faqs.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 glass-card gold-border border rounded-2xl p-8"
            >
              <h2 className="text-xl font-display font-bold text-foreground mb-6">Frequently Asked Questions</h2>
              <div className="space-y-5">
                {content.faqs.map((faq, i) => (
                  <div key={i}>
                    <h3 className="text-sm font-semibold text-foreground mb-1">{faq.q}</h3>
                    <p className="text-sm text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">Ready to experience AINÓ?</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/918318083496"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-gold text-background font-semibold text-sm"
              >
                📍 Book in Basti <ChevronRight size={14} />
              </a>
              <a
                href="https://wa.me/918173874417"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                📍 Book in Gorakhpur <ChevronRight size={14} />
              </a>
            </div>
          </motion.div>
        </article>
      </main>
    </>
  );
};

export default BlogPost;
