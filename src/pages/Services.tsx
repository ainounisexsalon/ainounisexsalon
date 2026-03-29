import { useState, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, X, ChevronDown, ChevronUp, MapPin, MessageCircle, Star, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";
import {
  serviceCategories,
  tierLabels,
  tierColors,
  type ServiceItem,
  type ServiceTier,
} from "@/data/services";

const WHATSAPP_NUMBERS: Record<string, string> = {
  Basti: "918318083496",
  Gorakhpur: "918173874417",
};

interface CartItem {
  categoryTag: string;
  subCategory: string;
  service: ServiceItem;
  selectedVariant?: { label: string; price: number };
}

const Services = () => {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string>("All");
  const [activeTier, setActiveTier] = useState<ServiceTier | "all">("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [expandedSubs, setExpandedSubs] = useState<Record<string, boolean>>({});
  const topRef = useRef<HTMLDivElement>(null);

  const allTags = ["All", ...serviceCategories.map((c) => c.tag)];

  const filteredCategories = useMemo(() => {
    const q = search.toLowerCase().trim();
    return serviceCategories
      .filter((cat) => activeTag === "All" || cat.tag === activeTag)
      .map((cat) => ({
        ...cat,
        subCategories: cat.subCategories
          .map((sub) => ({
            ...sub,
            items: sub.items.filter((item) => {
              const matchSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                (item.description && item.description.toLowerCase().includes(q)) ||
                sub.title.toLowerCase().includes(q) ||
                cat.tag.toLowerCase().includes(q);
              const matchTier = activeTier === "all" || item.tier === activeTier;
              return matchSearch && matchTier;
            }),
          }))
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subCategories.length > 0);
  }, [search, activeTag, activeTier]);

  const toggleExpand = (key: string) => {
    setExpandedSubs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const addToCart = (
    categoryTag: string,
    subCategory: string,
    service: ServiceItem,
    selectedVariant?: { label: string; price: number }
  ) => {
    const exists = cart.find(
      (c) =>
        c.service.name === service.name &&
        c.selectedVariant?.label === selectedVariant?.label
    );
    if (!exists) {
      setCart((prev) => [...prev, { categoryTag, subCategory, service, selectedVariant }]);
    }
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const cartTotal = cart.reduce((sum, item) => {
    return sum + (item.selectedVariant?.price || item.service.price || 0);
  }, 0);

  const handleCheckout = (location: string) => {
    const number = WHATSAPP_NUMBERS[location];
    const lines = cart.map(
      (item, i) =>
        `${i + 1}. ${item.service.name}${item.selectedVariant ? ` (${item.selectedVariant.label})` : ""} — ₹${(item.selectedVariant?.price || item.service.price || 0).toLocaleString("en-IN")}`
    );
    const message = encodeURIComponent(
      `Hello AINÓ Salon (${location})!\n\nI'd like to book the following services:\n\n${lines.join("\n")}\n\nTotal: ₹${cartTotal.toLocaleString("en-IN")}\n\nPlease confirm availability. Thank you!`
    );
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
    setShowLocationModal(false);
  };

  return (
    <div className="min-h-screen pt-20" ref={topRef}>
      {/* Hero */}
      <section className="section-padding pb-0">
        <div className="container mx-auto">
          <SectionHeading
            title="Our Services & Pricing"
            subtitle="Browse our complete menu — select services and book via WhatsApp"
          />

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services... (e.g. facial, keratin, bridal)"
                className="w-full bg-secondary/50 border border-border rounded-full pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Category Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  activeTag === tag
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Tier Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {(["all", "essential", "curated", "luxury"] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setActiveTier(tier)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  activeTier === tier
                    ? "bg-foreground text-background border-foreground"
                    : "border-border/50 text-muted-foreground hover:border-primary/30"
                }`}
              >
                {tier === "all" ? "All Tiers" : tierLabels[tier]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-4xl">
          {filteredCategories.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No services found. Try a different search or filter.</p>
            </div>
          )}

          {filteredCategories.map((cat) => (
            <div key={cat.id} className="mb-12">
              <div className="flex items-center gap-3 mb-6">
                <Tag size={18} className="text-primary" />
                <h2 className="text-2xl font-display font-bold text-foreground">{cat.label}</h2>
                <span className="text-xs px-2 py-0.5 rounded-full border border-primary/30 text-primary font-medium">
                  {cat.tag}
                </span>
              </div>

              {cat.subCategories.map((sub) => {
                const key = `${cat.id}-${sub.title}`;
                const isExpanded = expandedSubs[key] !== false;

                return (
                  <div key={key} className="mb-6">
                    <button
                      onClick={() => toggleExpand(key)}
                      className="w-full flex items-center justify-between py-3 px-4 rounded-xl bg-secondary/40 hover:bg-secondary/60 transition-colors border border-border/50"
                    >
                      <div className="text-left">
                        <h3 className="text-primary font-display font-semibold text-lg">{sub.title}</h3>
                        {sub.description && (
                          <p className="text-xs text-muted-foreground mt-0.5">{sub.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground shrink-0">
                        <span className="text-xs">{sub.items.length} services</span>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2 mt-2">
                            {sub.items.map((item, idx) => (
                              <ServiceCard
                                key={`${item.name}-${idx}`}
                                item={item}
                                categoryTag={cat.tag}
                                subCategory={sub.title}
                                onAdd={addToCart}
                                isInCart={cart.some(
                                  (c) => c.service.name === item.name
                                )}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* Floating Cart Button */}
      {cart.length > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setShowCart(true)}
          className="fixed bottom-24 left-6 z-50 bg-gradient-gold text-background rounded-full px-5 py-3 flex items-center gap-2 shadow-xl hover:shadow-2xl transition-shadow font-semibold text-sm"
        >
          <ShoppingBag size={18} />
          {cart.length} service{cart.length > 1 ? "s" : ""} — ₹{cartTotal.toLocaleString("en-IN")}
        </motion.button>
      )}

      {/* Cart Drawer */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setShowCart(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md z-50 bg-background border-l border-border flex flex-col"
            >
              <div className="p-5 border-b border-border flex items-center justify-between">
                <h3 className="font-display font-bold text-lg text-foreground">Your Selection</h3>
                <button onClick={() => setShowCart(false)} className="text-muted-foreground hover:text-foreground">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {cart.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between p-3 rounded-xl bg-secondary/40 border border-border/50"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">{item.service.name}</p>
                      {item.selectedVariant && (
                        <p className="text-xs text-muted-foreground">{item.selectedVariant.label}</p>
                      )}
                      <span className="text-xs text-primary font-medium">{item.categoryTag}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-primary">
                        ₹{(item.selectedVariant?.price || item.service.price || 0).toLocaleString("en-IN")}
                      </span>
                      <button
                        onClick={() => removeFromCart(i)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 border-t border-border space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="text-xl font-display font-bold text-primary">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <Button
                  onClick={() => {
                    setShowCart(false);
                    setShowLocationModal(true);
                  }}
                  className="w-full bg-gradient-gold text-background rounded-full py-3 font-semibold text-sm hover:opacity-90"
                >
                  <MessageCircle size={16} className="mr-2" />
                  Book via WhatsApp
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Location Selection Modal */}
      <AnimatePresence>
        {showLocationModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => setShowLocationModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6"
            >
              <div className="bg-background rounded-2xl border border-border p-8 max-w-sm w-full shadow-2xl">
                <h3 className="font-display font-bold text-xl text-foreground mb-2 text-center">
                  Choose Location
                </h3>
                <p className="text-sm text-muted-foreground text-center mb-6">
                  Select your preferred AINÓ salon branch
                </p>
                <div className="space-y-3">
                  {["Basti", "Gorakhpur"].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => handleCheckout(loc)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-secondary/30 transition-all group"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <MapPin size={18} className="text-primary" />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">AINÓ {loc}</p>
                        <p className="text-xs text-muted-foreground">
                          {loc === "Basti" ? "Malviya Nagar, Basti" : "Medical College Road, Gorakhpur"}
                        </p>
                      </div>
                      <Star size={14} className="text-primary ml-auto" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─── Service Card Component ─── */
const ServiceCard = ({
  item,
  categoryTag,
  subCategory,
  onAdd,
  isInCart,
}: {
  item: ServiceItem;
  categoryTag: string;
  subCategory: string;
  onAdd: (tag: string, sub: string, item: ServiceItem, variant?: { label: string; price: number }) => void;
  isInCart: boolean;
}) => {
  const [selectedVariant, setSelectedVariant] = useState(
    item.variants ? item.variants[0] : undefined
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 rounded-xl bg-secondary/20 border border-border/30 hover:border-primary/20 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-sm text-foreground">{item.name}</h4>
            <span className={`text-[10px] font-bold uppercase tracking-wide ${tierColors[item.tier]}`}>
              {tierLabels[item.tier]}
            </span>
          </div>
          {item.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
          )}

          {/* Variants */}
          {item.variants && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.variants.map((v) => (
                <button
                  key={v.label}
                  onClick={() => setSelectedVariant(v)}
                  className={`text-[11px] px-2.5 py-1 rounded-full border transition-all ${
                    selectedVariant?.label === v.label
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border/50 text-muted-foreground hover:border-primary/30"
                  }`}
                >
                  {v.label} — ₹{v.price.toLocaleString("en-IN")}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="text-sm font-bold text-primary">
            ₹{(selectedVariant?.price || item.price || 0).toLocaleString("en-IN")}
          </span>
          <Button
            size="sm"
            onClick={() => onAdd(categoryTag, subCategory, item, selectedVariant)}
            disabled={isInCart}
            className={`rounded-full text-xs px-3 h-7 ${
              isInCart
                ? "bg-muted text-muted-foreground"
                : "bg-gradient-gold text-background hover:opacity-90"
            }`}
          >
            {isInCart ? "Added" : "+ Add"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
