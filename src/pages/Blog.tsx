import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, ChevronRight, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "best-bridal-makeup-basti",
    title: "Best Bridal Makeup in Basti – Why AINÓ is the Top Choice",
    excerpt: "Planning your wedding? Discover why brides in Basti trust AINÓ Salon for HD Airbrush bridal makeup, premium packages, and a flawless wedding day look.",
    date: "2026-03-15",
    readTime: "5 min",
    category: "Bridal",
  },
  {
    slug: "top-salon-gorakhpur",
    title: "Top 5 Reasons AINÓ is Gorakhpur's Best Salon",
    excerpt: "From premium hair styling to luxury facials, here's why AINÓ on Medical College Road is the most trusted salon in Gorakhpur with a 4.7-star rating.",
    date: "2026-03-10",
    readTime: "4 min",
    category: "Salon",
  },
  {
    slug: "pre-bridal-skincare-tips",
    title: "Pre-Bridal Skincare Tips – Get Glowing Skin Before Your Wedding",
    excerpt: "Your complete pre-bridal skincare guide. Learn about facials, detan, clean-ups and the perfect timeline to get bridal-ready skin.",
    date: "2026-03-05",
    readTime: "6 min",
    category: "Skincare",
  },
  {
    slug: "makeup-artist-career-guide",
    title: "How to Become a Makeup Artist – Complete Career Guide 2026",
    excerpt: "Want to start a career in beauty? Learn about courses, fees, placement, earning potential and how AINÓ Academy can launch your journey.",
    date: "2026-02-28",
    readTime: "7 min",
    category: "Career",
  },
  {
    slug: "hair-smoothening-vs-keratin",
    title: "Hair Smoothening vs Keratin – Which is Better for You?",
    excerpt: "Confused between smoothening and keratin? We break down the differences, costs, duration, and which treatment suits your hair type best.",
    date: "2026-02-20",
    readTime: "5 min",
    category: "Hair Care",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const Blog = () => (
  <>
    <SEOHead
      title="Beauty Blog | Tips, Trends & Guides | AINÓ Salon"
      description="Read expert beauty tips, bridal guides, hair care advice and career insights from AINÓ Salon & Academy. Your go-to beauty resource in Basti & Gorakhpur."
      canonical="/blog"
      keywords="beauty blog, bridal tips basti, hair care gorakhpur, makeup tips, salon blog"
    />

    <main className="pt-24 pb-16">
      <section className="container mx-auto px-4">
        <SectionHeading
          title="Beauty Blog"
          subtitle="Expert tips, trends & guides from AINÓ"
        />

        <div className="max-w-3xl mx-auto mt-12 space-y-6">
          {BLOG_POSTS.map((post, i) => (
            <motion.article key={post.slug} {...fadeUp}>
              <Link
                to={`/blog/${post.slug}`}
                className="block glass-card gold-border border rounded-2xl p-6 hover:border-primary/40 transition-colors group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground mb-3">{post.excerpt}</p>
                <span className="text-sm text-primary font-medium flex items-center gap-1">
                  Read more <ChevronRight size={14} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  </>
);

export default Blog;
