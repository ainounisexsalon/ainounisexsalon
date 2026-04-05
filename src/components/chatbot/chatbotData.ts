import { serviceCategories } from "@/data/services";

export const WHATSAPP_NUMBERS: Record<string, string> = {
  Basti: "918318083496",
  Gorakhpur: "918173874417",
};

export const BRANCH_INFO = {
  Basti: {
    address: "Mauja Pikaura, opposite CANARA BANK, Malviya Nagar, Basti, UP 272001",
    phone: "+91 83180 83496",
    rating: "4.6",
  },
  Gorakhpur: {
    address: "Ground Floor, 59 A, Medical College Road, Gorakhpur, UP 273006",
    phone: "+91 81738 74417",
    rating: "4.7",
  },
};

export type MenuOption = {
  emoji: string;
  label: string;
  id: string;
};

// ─── MAIN CATEGORY MENU ───
export const CATEGORY_MENU: MenuOption[] = [
  { emoji: "💇‍♀️", label: "Hair", id: "cat_hair" },
  { emoji: "✨", label: "Skin", id: "cat_skin" },
  { emoji: "💄", label: "Makeup", id: "cat_makeup" },
  { emoji: "🎓", label: "Courses", id: "cat_courses" },
  { emoji: "❓", label: "Other", id: "cat_other" },
];

export const LOCATION_OPTIONS: MenuOption[] = [
  { emoji: "📍", label: "Basti", id: "loc_basti" },
  { emoji: "📍", label: "Gorakhpur", id: "loc_gorakhpur" },
];

export const TIME_SLOTS: MenuOption[] = [
  { emoji: "🕙", label: "10:00 AM", id: "time_10" },
  { emoji: "🕛", label: "12:00 PM", id: "time_12" },
  { emoji: "🕑", label: "2:00 PM", id: "time_14" },
  { emoji: "🕓", label: "4:00 PM", id: "time_16" },
  { emoji: "🕕", label: "6:00 PM", id: "time_18" },
];

// ─── SERVICE SUB-MENUS ───
export const SERVICE_MENUS: Record<string, { text: string; options: MenuOption[] }> = {
  cat_hair: {
    text: "Hair services me kya chahiye?",
    options: [
      { emoji: "✂️", label: "Hair Cut", id: "svc_haircut" },
      { emoji: "💁‍♀️", label: "Hair Styling", id: "svc_hairstyling" },
      { emoji: "🎨", label: "Hair Coloring", id: "svc_haircoloring" },
      { emoji: "💆‍♀️", label: "Hair Spa", id: "svc_hairspa" },
      { emoji: "✨", label: "Smoothening / Keratin", id: "svc_smoothening" },
    ],
  },
  cat_skin: {
    text: "Skin services me kya chahiye?",
    options: [
      { emoji: "💆‍♀️", label: "Facial", id: "svc_facial" },
      { emoji: "🧹", label: "Clean-Up", id: "svc_cleanup" },
      { emoji: "☀️", label: "Detan", id: "svc_detan" },
      { emoji: "🪒", label: "Waxing", id: "svc_waxing" },
      { emoji: "🧵", label: "Threading", id: "svc_threading" },
      { emoji: "💅", label: "Bleach", id: "svc_bleach" },
    ],
  },
  cat_makeup: {
    text: "Makeup services me kya chahiye?",
    options: [
      { emoji: "👰", label: "Bridal Makeup", id: "svc_bridal" },
      { emoji: "🎉", label: "Party / Engagement", id: "svc_party" },
      { emoji: "💼", label: "Daily / Corporate", id: "svc_daily" },
      { emoji: "🤵", label: "Groom Makeup", id: "svc_groom" },
    ],
  },
  cat_courses: {
    text: "Kaunsa course interest hai?",
    options: [
      { emoji: "💄", label: "Basic Makeup Course", id: "svc_basic_course" },
      { emoji: "💼", label: "Professional Course", id: "svc_pro_course" },
      { emoji: "💇‍♀️", label: "Hair Course", id: "svc_hair_course" },
      { emoji: "🔥", label: "Combo Course", id: "svc_combo_course" },
    ],
  },
};

// ─── VARIANT MENUS (price options within a service) ───
export const VARIANT_MENUS: Record<string, { text: string; options: MenuOption[] }> = {
  svc_haircut: {
    text: "Kaunsa choose karna chahenge?",
    options: [
      { emoji: "👶", label: "Child – ₹300", id: "var_haircut_child" },
      { emoji: "✂️", label: "Fringe – ₹300", id: "var_haircut_fringe" },
      { emoji: "💇", label: "Stylist – ₹600", id: "var_haircut_stylist" },
      { emoji: "⭐", label: "Senior Stylist – ₹880", id: "var_haircut_senior" },
    ],
  },
  svc_hairstyling: {
    text: "Kaunsa styling chahiye?",
    options: [
      { emoji: "💨", label: "Blow-Dry – ₹300+", id: "var_style_blowdry" },
      { emoji: "🌊", label: "Crimping – ₹900+", id: "var_style_crimping" },
      { emoji: "👑", label: "Upstyle – ₹2,100+", id: "var_style_upstyle" },
      { emoji: "💃", label: "Tongs & Roller – ₹1,400+", id: "var_style_tongs" },
    ],
  },
  svc_haircoloring: {
    text: "Kaunsa color service chahiye?",
    options: [
      { emoji: "🎨", label: "Global Color – ₹600+", id: "var_color_global" },
      { emoji: "✨", label: "Highlights – ₹1,500+", id: "var_color_highlights" },
      { emoji: "🌈", label: "Balayage / Ombré", id: "var_color_balayage" },
      { emoji: "🔥", label: "Fashion Color", id: "var_color_fashion" },
    ],
  },
  svc_hairspa: {
    text: "Kaunsa treatment chahiye?",
    options: [
      { emoji: "💆", label: "Basic Spa – ₹1,200+", id: "var_spa_basic" },
      { emoji: "🧴", label: "Rejuvenating – ₹1,500+", id: "var_spa_rejuv" },
      { emoji: "💎", label: "Premium Spa – ₹2,500+", id: "var_spa_premium" },
      { emoji: "🌿", label: "Ayurveda Massage – ₹1,200", id: "var_spa_ayurveda" },
    ],
  },
  svc_smoothening: {
    text: "Kaunsa treatment prefer karenge?",
    options: [
      { emoji: "✨", label: "Keratin Treatment", id: "var_smooth_keratin" },
      { emoji: "💇", label: "Smoothening", id: "var_smooth_smooth" },
      { emoji: "📏", label: "Rebonding", id: "var_smooth_rebond" },
    ],
  },
  svc_facial: {
    text: "Kaunsa facial chahiye?",
    options: [
      { emoji: "🍫", label: "Chocolate Revival – ₹1,350", id: "var_facial_choco" },
      { emoji: "✨", label: "AINÓ Insta Glow – ₹3,200", id: "var_facial_glow" },
      { emoji: "🇰🇷", label: "Korean Facial – ₹4,500", id: "var_facial_korean" },
      { emoji: "👰", label: "O3 Bridal Glow – ₹4,600", id: "var_facial_o3" },
    ],
  },
  svc_cleanup: {
    text: "Kaunsa clean-up chahiye?",
    options: [
      { emoji: "🧹", label: "Regular – ₹800", id: "var_cleanup_regular" },
      { emoji: "🌿", label: "Biopower – ₹1,100", id: "var_cleanup_bio" },
      { emoji: "🍊", label: "Fruit – ₹1,300", id: "var_cleanup_fruit" },
    ],
  },
  svc_detan: {
    text: "Kaunsa detan service chahiye?",
    options: [
      { emoji: "💪", label: "Underarms – ₹350", id: "var_detan_arms" },
      { emoji: "😊", label: "Face & Neck – ₹790", id: "var_detan_face" },
      { emoji: "🧍", label: "Full Body – ₹3,900", id: "var_detan_full" },
    ],
  },
  svc_waxing: {
    text: "Kaunsa waxing chahiye?",
    options: [
      { emoji: "🪒", label: "Regular Waxing", id: "var_wax_regular" },
      { emoji: "🍓", label: "Flavoured Waxing", id: "var_wax_flavoured" },
      { emoji: "✨", label: "Peel Off Waxing", id: "var_wax_peeloff" },
    ],
  },
  svc_threading: {
    text: "Kaunsa threading chahiye?",
    options: [
      { emoji: "👁️", label: "Eyebrows – ₹65", id: "var_thread_eyebrow" },
      { emoji: "👄", label: "Upper Lip – ₹65", id: "var_thread_lip" },
      { emoji: "😊", label: "Full Face – ₹380", id: "var_thread_face" },
    ],
  },
  svc_bleach: {
    text: "Kaunsa bleach chahiye?",
    options: [
      { emoji: "👄", label: "Upper Lip – ₹175", id: "var_bleach_lip" },
      { emoji: "😊", label: "Face & Neck – ₹700", id: "var_bleach_face" },
      { emoji: "🧍", label: "Full Body – ₹3,900", id: "var_bleach_full" },
    ],
  },
  svc_bridal: {
    text: "Kaunsa bridal package chahiye?",
    options: [
      { emoji: "💐", label: "Classic Crème – ₹8,500", id: "var_bridal_classic" },
      { emoji: "✨", label: "Liquid Lustre – ₹12,000+", id: "var_bridal_lustre" },
      { emoji: "💎", label: "HD Airbrush – ₹24,000+", id: "var_bridal_hd" },
      { emoji: "👑", label: "Designer – ₹41,000", id: "var_bridal_designer" },
    ],
  },
  svc_party: {
    text: "Kaunsa party/engagement package chahiye?",
    options: [
      { emoji: "🎉", label: "Classic – ₹7,200", id: "var_party_classic" },
      { emoji: "✨", label: "Airbrush – ₹15,500+", id: "var_party_airbrush" },
      { emoji: "💎", label: "HD – ₹21,500", id: "var_party_hd" },
      { emoji: "👑", label: "Premium – ₹28,000", id: "var_party_premium" },
    ],
  },
  svc_daily: {
    text: "Daily/Corporate look ke liye:",
    options: [
      { emoji: "💼", label: "Corporate Grooming – ₹1,800", id: "var_daily_corp" },
    ],
  },
  svc_groom: {
    text: "Groom styling options:",
    options: [
      { emoji: "🤵", label: "Groom Package", id: "var_groom_pkg" },
      { emoji: "💇", label: "Groom + Bride Combo", id: "var_groom_combo" },
    ],
  },
  svc_basic_course: {
    text: "Basic Makeup Course details:",
    options: [
      { emoji: "📝", label: "Enroll – ₹15K–₹25K (25% OFF 🔥)", id: "var_course_basic" },
    ],
  },
  svc_pro_course: {
    text: "Professional Course details:",
    options: [
      { emoji: "📝", label: "Enroll – ₹40K–₹70K (25% OFF 🔥)", id: "var_course_pro" },
    ],
  },
  svc_hair_course: {
    text: "Hair Course options:",
    options: [
      { emoji: "💇", label: "Hair Stylist – ₹25K–₹45K", id: "var_course_hair" },
      { emoji: "💎", label: "Advanced Diploma – ₹50K–₹80K", id: "var_course_adv" },
    ],
  },
  svc_combo_course: {
    text: "Combo Course options:",
    options: [
      { emoji: "🟢", label: "Basic Starter – ₹30K–₹45K", id: "var_course_combo_basic" },
      { emoji: "🔴", label: "Advanced Pro – ₹80K–₹1.2L", id: "var_course_combo_adv" },
    ],
  },
};

// ─── DATE OPTIONS (next 7 days) ───
export function getDateOptions(): MenuOption[] {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const options: MenuOption[] = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dayName = i === 0 ? "Today" : i === 1 ? "Tomorrow" : days[d.getDay()];
    const label = `${dayName}, ${d.getDate()} ${months[d.getMonth()]}`;
    options.push({ emoji: "📅", label, id: `date_${i}` });
  }
  return options;
}

// ─── STEP LABELS ───
export const STEP_LABELS: Record<string, string> = {
  awaiting_name: "Step 1/6",
  category_select: "Step 2/6",
  service_select: "Step 3/6",
  variant_select: "Step 3/6",
  date_select: "Step 4/6",
  time_select: "Step 5/6",
  location_select: "Step 6/6",
};

// Extract clean service name from variant label (remove price)
export function cleanLabel(label: string): string {
  return label.replace(/\s*[–-]\s*₹[\d,.KL+]+.*$/i, "").trim();
}

// ─── 500+ QUESTION INTENT SYSTEM (for "Other" / AI mode) ───

interface IntentMatch {
  response: string;
}

interface IntentPattern {
  keywords: string[];
  response: () => string;
}

const INTENT_PATTERNS: IntentPattern[] = [
  {
    keywords: ["bridal makeup", "dulhan", "shaadi makeup", "wedding makeup"],
    response: () => `Bridal makeup ₹8,500 se ₹41,000 tak 👰✨\n\nClassic Crème se Designer range available hai\nIncludes: Makeup + Hair + Draping`,
  },
  {
    keywords: ["hd makeup", "airbrush"],
    response: () => `HD Airbrush Makeup ₹24,000+ 💄\n\n✔ 12+ hours lasting\n✔ Flawless camera finish\n✔ Trial available`,
  },
  {
    keywords: ["party makeup", "engagement makeup", "sagan"],
    response: () => `Party/Engagement Makeup ₹7,200 – ₹28,000 🎉\n\nIncludes: Upstyle + Draping + Nail Enamel`,
  },
  {
    keywords: ["hair cut", "haircut", "cutting", "baal"],
    response: () => `Haircut ₹300 – ₹880 💇‍♀️\n\nChild: ₹300 | Stylist: ₹600 | Senior: ₹880`,
  },
  {
    keywords: ["smoothening", "keratin", "straightening"],
    response: () => `Smoothening/Keratin available 💇‍♀️\n\nPrice hair length pe depend karta hai\nFree consultation available!`,
  },
  {
    keywords: ["hair spa", "spa", "hair treatment"],
    response: () => `Hair Spa ₹1,200+ 💆‍♀️\n\nDandruff, hair fall, dryness sab ka solution`,
  },
  {
    keywords: ["hair color", "colour", "coloring"],
    response: () => `Hair Coloring ₹600 – ₹9,500 🎨\n\nAmmonia-free & plant-based options available`,
  },
  {
    keywords: ["facial", "facials"],
    response: () => `Facials ₹1,350 – ₹7,150 💆‍♀️\n\nKorean, O3, Chocolate & more available`,
  },
  {
    keywords: ["wax", "waxing"],
    response: () => `Waxing Regular, Flavoured & Peel Off available 🪒\n\nSafe, gentle & effective`,
  },
  {
    keywords: ["threading", "eyebrow"],
    response: () => `Threading: Eyebrows ₹65 | Full Face ₹380 🧵\n\nWalk-in bhi available!`,
  },
  {
    keywords: ["course", "sikhna", "career", "placement"],
    response: () => `Beauty Courses ₹15K – ₹1.2L 🎓\n\n25% OFF running!\n✔ Certificate + Placement + Internship`,
  },
  {
    keywords: ["address", "kaha hai", "location", "directions"],
    response: () => `📍 Basti: ${BRANCH_INFO.Basti.address}\n📍 Gorakhpur: ${BRANCH_INFO.Gorakhpur.address}`,
  },
  {
    keywords: ["timing", "time", "open", "close", "hours"],
    response: () => `🕐 10:00 AM – 8:00 PM (All days)`,
  },
  {
    keywords: ["phone", "call", "number", "contact"],
    response: () => `📞 Basti: +91 83180 83496\n📞 Gorakhpur: +91 81738 74417`,
  },
  {
    keywords: ["franchise", "business", "invest"],
    response: () => `🚀 AINÓ Franchise available!\n\n✔ Proven model + Full support\n✔ High ROI potential`,
  },
  {
    keywords: ["founder", "owner", "ishu"],
    response: () => `AINÓ ki founder Ishu Chaurasiya hain 😊\n\nVision: Youth ko beauty skills se empower karna`,
  },
  {
    keywords: ["price", "rate", "kitne", "kitna", "charge"],
    response: () => `Specific service bataye 😊\n\nExample: "Haircut price" / "Facial charges"`,
  },
  {
    keywords: ["thank", "thanks", "shukriya"],
    response: () => `Thank you! 😊🙏 AINÓ ko choose karne ke liye shukriya!`,
  },
  {
    keywords: ["hi", "hello", "hey", "namaste"],
    response: () => `Hello! 😊 Kaise help karu?`,
  },
  {
    keywords: ["bye", "ok", "theek"],
    response: () => `Thank you! 😊 Jab bhi zarurat ho — main yahan hoon 💄✨`,
  },
];

export function detectIntent(input: string): IntentMatch | null {
  const lower = input.toLowerCase().trim();
  for (const pattern of INTENT_PATTERNS) {
    if (pattern.keywords.some((k) => lower.includes(k))) {
      return { response: pattern.response() };
    }
  }
  return null;
}

export function getFallbackResponse(): string {
  return `Humse directly baat kare:\n\n📞 Basti: +91 83180 83496\n📞 Gorakhpur: +91 81738 74417\n\nYa WhatsApp pe help milegi! 💬`;
}
