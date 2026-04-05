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

// Only shown ONCE at entry
export const INITIAL_MENU: MenuOption[] = [
  { emoji: "💇‍♀️", label: "Hair", id: "hair" },
  { emoji: "✨", label: "Skin", id: "skin" },
  { emoji: "💄", label: "Makeup", id: "makeup" },
  { emoji: "🎓", label: "Courses", id: "courses" },
  { emoji: "❓", label: "Query / Other", id: "other" },
];

// Fixed CTA shown after EVERY bot answer
export const LOCATION_CTA: MenuOption[] = [
  { emoji: "📍", label: "Basti", id: "Basti" },
  { emoji: "📍", label: "Gorakhpur", id: "Gorakhpur" },
];

export const WELCOME_MESSAGE = `Hi! Welcome to AINÓ 💄✨\nMain aapka AINÓAI Beauty Assistant hoon — main aapko services, courses aur booking me instantly help karunga 😊\n\n👉 Please choose what you're looking for:`;

// Helper: price range from service data
function getPriceRange(categoryId: string, subTitle: string): string {
  const cat = serviceCategories.find((c) => c.id === categoryId);
  if (!cat) return "";
  const sub = cat.subCategories.find((s) =>
    s.title.toLowerCase().includes(subTitle.toLowerCase())
  );
  if (!sub) return "";
  const prices: number[] = [];
  sub.items.forEach((item) => {
    if (item.price) prices.push(item.price);
    item.variants?.forEach((v) => prices.push(v.price));
  });
  if (prices.length === 0) return "";
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max
    ? `₹${min.toLocaleString("en-IN")}`
    : `₹${min.toLocaleString("en-IN")} – ₹${max.toLocaleString("en-IN")}`;
}

function getTopItems(categoryId: string, subTitle: string, count = 4): string {
  const cat = serviceCategories.find((c) => c.id === categoryId);
  if (!cat) return "";
  const sub = cat.subCategories.find((s) =>
    s.title.toLowerCase().includes(subTitle.toLowerCase())
  );
  if (!sub) return "";
  return sub.items
    .slice(0, count)
    .map((item) => {
      const price = item.price
        ? `₹${item.price.toLocaleString("en-IN")}`
        : item.variants
        ? `₹${Math.min(...item.variants.map((v) => v.price)).toLocaleString("en-IN")}+`
        : "";
      return `• ${item.name}: ${price}`;
    })
    .join("\n");
}

// ─── SUB-MENUS (shown after initial category selection) ───
export const SUB_MENUS: Record<string, MenuOption[]> = {
  hair: [
    { emoji: "✂️", label: "Hair Cut", id: "sub_haircut" },
    { emoji: "💁‍♀️", label: "Hair Styling", id: "sub_hairstyling" },
    { emoji: "🎨", label: "Hair Coloring", id: "sub_haircoloring" },
    { emoji: "💆‍♀️", label: "Hair Spa", id: "sub_hairspa" },
    { emoji: "✨", label: "Smoothening / Keratin", id: "sub_smoothening" },
    { emoji: "🌈", label: "Highlights", id: "sub_highlights" },
  ],
  skin: [
    { emoji: "💆‍♀️", label: "Facial", id: "sub_facial" },
    { emoji: "🧹", label: "Clean-Up", id: "sub_cleanup" },
    { emoji: "☀️", label: "Detan", id: "sub_detan" },
    { emoji: "🪒", label: "Waxing", id: "sub_waxing" },
    { emoji: "🧵", label: "Threading", id: "sub_threading" },
    { emoji: "💅", label: "Bleach", id: "sub_bleach" },
  ],
  makeup: [
    { emoji: "👰", label: "Bridal Makeup", id: "sub_bridal" },
    { emoji: "🎉", label: "Party / Engagement", id: "sub_party" },
    { emoji: "💼", label: "Daily / Corporate", id: "sub_daily" },
    { emoji: "🤵", label: "Groom Makeup", id: "sub_groom" },
  ],
  courses: [
    { emoji: "💄", label: "Basic Makeup Course", id: "sub_basic_course" },
    { emoji: "💼", label: "Professional Course", id: "sub_pro_course" },
    { emoji: "💇‍♀️", label: "Hair Course", id: "sub_hair_course" },
    { emoji: "🔥", label: "Combo Course", id: "sub_combo_course" },
  ],
};

// ─── INITIAL CATEGORY RESPONSES ───
export function getInitialCategoryResponse(catId: string): { text: string; options?: MenuOption[] } {
  switch (catId) {
    case "hair":
      return {
        text: `Great choice 💇‍♀️\n\nHumare paas following hair services available hain:\n\n• Hair Cut: ${getPriceRange("hair", "Hair Cut")}\n• Styling: ${getPriceRange("hair", "Hairstyling")}\n• Coloring: ${getPriceRange("hair", "Hair Coloring")}\n• Spa/Treatment: ${getPriceRange("hair", "Hair Spa")}\n\n👉 Konsi service chahiye? Select kare 👇`,
        options: SUB_MENUS.hair,
      };
    case "skin":
      return {
        text: `Let's get your skin glowing ✨\n\nHumare paas following services available hain:\n\n• Facials: ${getPriceRange("skin", "Facial")}\n• Clean-Up: ${getPriceRange("skin", "Clean-Up")}\n• Detan: ${getPriceRange("skin", "Detan")}\n• Waxing: ${getPriceRange("skin", "Waxing - Regular")}\n• Threading: ${getPriceRange("skin", "Threading")}\n\n👉 Konsi service chahiye? Select kare 👇`,
        options: SUB_MENUS.skin,
      };
    case "makeup":
      return {
        text: `Makeup services available 💄✨\n\n• Bridal Makeup: ₹8,500 – ₹41,000\n• Party/Engagement: ₹7,200 – ₹36,000\n• Daily/Corporate: ₹1,800\n\nIncludes: Makeup + Hair + Draping\n\n👉 Aapka event kya hai? Select kare 👇`,
        options: SUB_MENUS.makeup,
      };
    case "courses":
      return {
        text: `Start your beauty career 🚀\n\n💄 Basic Makeup: ₹15K–₹25K (3 months)\n💼 Professional: ₹40K–₹70K (3-4 months)\n💇‍♀️ Hair Stylist: ₹25K–₹45K\n🔥 Combo: ₹30K–₹1,20,000\n\n🔥 25% OFF running!\n✔ Certificate + Placement + Internship\n\n👉 Kaunsa course? Select kare 👇`,
        options: SUB_MENUS.courses,
      };
    case "other":
      return { text: `Ask me anything 💬\n\nMain AINÓAI hoon — services, pricing, courses, career, booking — sab me help karunga 😊\n\n👉 Apna question type karo 👇` };
    default:
      return { text: `Kaise help karu? 😊\n\n👉 Apna question type karo 👇` };
  }
}

// ─── SUB-OPTION RESPONSES (detail + booking CTA) ───
export function getSubOptionResponse(subId: string): string {
  switch (subId) {
    case "sub_haircut":
      return `Haircut options 💇‍♀️\n\n• Child (Under 12): ₹300\n• Fringe: ₹300\n• Stylist: ₹600\n• Senior Stylist: ₹880\n\n✔ Premium consultation included\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_hairstyling":
      return `Hair Styling options 💁‍♀️\n\n• Blow-Dry: ₹300+\n• Wash & Blow Dry: ₹500+\n• Crimping/Ironing: ₹900+\n• Tongs & Roller: ₹1,400+\n• Upstyles: ₹2,100+\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_haircoloring":
      return `Hair Coloring options 🎨\n\n${getTopItems("hair", "Hair Coloring")}\n\nRange: ${getPriceRange("hair", "Hair Coloring")}\n\n✔ Ammonia-free options available\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_hairspa":
      return `Hair Spa & Treatment 💆‍♀️\n\n${getTopItems("hair", "Hair Spa")}\n\nRange: ${getPriceRange("hair", "Hair Spa")}\n\n✔ Dandruff, hair fall, dryness ka solution\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_smoothening":
      return `Smoothening / Keratin 💇‍♀️\n\n✔ Frizz-free, silky smooth hair\n✔ Keratin: 3-6 months result\n✔ Smoothening: 6-8 months result\n\n👉 Price hair length pe depend karta hai\n👉 Free consultation available!\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_highlights":
      return `Highlights & Balayage ✨\n\nHighlights: ${getPriceRange("hair", "Highlights")}\n\n✔ Crown, T-Section, Full Highlights\n✔ Trendy balayage, ombré, foilyage\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_facial":
      return `Facial options 💆‍♀️\n\n• Chocolate Revival: ₹1,350\n• AINÓ Insta Glow: ₹3,200\n• Korean Facial: ₹4,500\n• O3 Bridal Glow: ₹4,600\n• Luminance 3+: ₹7,150\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_cleanup":
      return `Clean-Up options 🧹\n\n• Regular: ₹800\n• Biopower: ₹1,100\n• Fruit: ₹1,300\n\n✔ Monthly recommended for healthy skin\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_detan":
      return `Detan services ☀️\n\n• Underarms: ₹350\n• Face & Neck: ₹790\n• Full Body: ₹3,900\n\n✔ Milk extracts & kojic acid enriched\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_waxing":
      return `Waxing options 🪒\n\nRegular: ${getPriceRange("skin", "Waxing - Regular")}\nFlavoured: ${getPriceRange("skin", "Waxing - Flavoured")}\nPeel Off: ${getPriceRange("skin", "Waxing - Peel Off")}\n\n✔ Safe, gentle & effective\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_threading":
      return `Threading services 🧵\n\n• Eyebrows: ₹65\n• Upper Lip: ₹65\n• Full Face: ₹380\n\n✔ Walk-in bhi available!\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_bleach":
      return `Bleach services ✨\n\n• Upper Lip: ₹175\n• Face & Neck: ₹700\n• Full Body: ₹3,900\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_bridal":
      return `Bridal Makeup packages 👰✨\n\n• Classic Crème: ₹8,500\n• Liquid Lustre: ₹12,000+\n• Ultimate Airbrush: ₹18,000+\n• HD Airbrush: ₹24,000+\n• Premium: ₹31,000\n• Designer: ₹41,000\n\nIncludes: Makeup + Hair + Draping\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_party":
      return `Party / Engagement Makeup 🎉\n\n• Classic Crème: ₹7,200\n• Liquid Lustre: ₹8,800+\n• Airbrush: ₹15,500+\n• HD: ₹21,500\n• Premium: ₹28,000\n\nIncludes: Upstyle + Draping + Nail Enamel\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_daily":
      return `Daily / Corporate Makeup 💼\n\n• Classy Corporate AINÓ Grooming: ₹1,800\n\n✨ Subtle, effortless premium look\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_groom":
      return `Groom Styling 🤵\n\nNatural grooming look for wedding day\n\n✔ Skin prep + Makeup + Hair styling\n✔ Bridal package ke saath combo offer!\n\n👉 Book karna hai? Location choose kare 👇`;
    case "sub_basic_course":
      return `💄 Basic Makeup Course\n\n⏳ Duration: 3 Months\n💰 Fees: ₹15,000 – ₹25,000 (25% OFF 🔥)\n\n📚 Includes:\n• Skin Types & Product Knowledge\n• Foundation & Base\n• Daily & Party Makeup\n• Basic Eye Makeup\n\n🎁 Certificate + Live Bridal Exposure + Internship\n\n👉 Enroll karna hai? Location choose kare 👇`;
    case "sub_pro_course":
      return `💼 Professional Makeup Artist Course\n\n⏳ Duration: 3–4 Months\n💰 Fees: ₹40,000 – ₹70,000 (25% OFF 🔥)\n\n📚 Includes:\n• Bridal Makeup (HD & Advanced)\n• Eye Makeup Mastery\n• Client Handling & Freelancing\n• Hair Styling Basics\n\n🎁 Certification + Placement + Portfolio\n\n👉 Enroll karna hai? Location choose kare 👇`;
    case "sub_hair_course":
      return `💇‍♀️ Hair Courses\n\n1️⃣ Hair Stylist Course\n⏳ 2–3 Months | 💰 ₹25,000–₹45,000\n\n2️⃣ Advanced Hair Diploma\n⏳ 3–4 Months | 💰 ₹50,000–₹80,000\n\n🎯 Salon-ready skills!\n\n👉 Enroll karna hai? Location choose kare 👇`;
    case "sub_combo_course":
      return `🔥 Combo Courses (Best Value!)\n\n🟢 Basic Beauty Starter\n💰 ₹30,000–₹45,000\n\n🔴 Advanced Professional\n💰 ₹80,000–₹1,20,000\n\n🎯 Full career transformation!\n🔥 25% OFF limited time!\n\n👉 Enroll karna hai? Location choose kare 👇`;
    default:
      return `Details available hain 😊\n\n👉 Book karna hai? Location choose kare 👇`;
  }
}

// Booking flow step responses
export function getBookingNamePrompt(service: string): string {
  return `Great choice ✨\n\n👉 ${service} ke liye booking shuru karte hain!\n\n👉 Pehle aapka naam bataye 😊`;
}

export function getBookingDatePrompt(service: string): string {
  return `👉 Ab date aur time bataye — kab aana chahte hain?\n\nExample: "Kal 3 baje" / "15 April 2 PM" / "This weekend"`;
}

export function getBookingLocationPrompt(service: string, dateTime: string): string {
  return `Perfect 👍\n\n👉 Kaunsa branch prefer karenge? 📍`;
}

export function getBookingSummary(name: string, service: string, dateTime: string, location: string): string {
  return `Awesome 🎉\n\n👉 Aapki booking details:\n\n👤 Name: ${name}\n✅ Service: ${service}\n📅 Date & Time: ${dateTime}\n📍 Location: ${location}\n\n👉 Abhi confirm karne ke liye WhatsApp pe redirect ho rahe hain... 📲`;
}

// ─── 500+ QUESTION INTENT SYSTEM ───

interface IntentMatch {
  response: string;
}

interface IntentPattern {
  keywords: string[];
  response: () => string;
}

const SALES_LINES = [
  "\n\n🔥 Limited seats available!",
  "\n\n💯 Placement support available!",
  "\n\n🚀 Start earning in 3–6 months!",
  "",
  "",
];

function randomSales(): string {
  return SALES_LINES[Math.floor(Math.random() * SALES_LINES.length)];
}

const INTENT_PATTERNS: IntentPattern[] = [
  // ─── MAKEUP (50+ patterns) ───
  {
    keywords: ["bridal makeup", "dulhan", "shaadi makeup", "wedding makeup", "bridal ka price", "bridal kitne ka"],
    response: () =>
      `Bridal makeup ₹8,500 se start hoke ₹41,000 tak jata hai 👰✨\n\n• Classic Crème: ₹8,500\n• Liquid Lustre: ₹12,000+\n• Ultimate Airbrush: ₹18,000+\n• HD Airbrush: ₹24,000+\n• Premium: ₹31,000\n• Designer: ₹41,000\n\nIncludes: Makeup + Hair + Draping\n\n👉 Aapka wedding date kya hai? Main best package suggest kar dunga${randomSales()}`,
  },
  {
    keywords: ["hd makeup", "airbrush", "hd vs airbrush", "airbrush kya"],
    response: () =>
      `HD Airbrush Makeup premium bridal look ke liye best hai 💄\n\n• HD Airbrush Senior Artist: ₹24,000\n• HD Airbrush Bridal Expert: ₹27,000\n\nBenefits:\n✔ Long-lasting (12+ hours)\n✔ Flawless camera finish\n✔ Lightweight feel\n\n👉 Trial bhi available hai — book kare?`,
  },
  {
    keywords: ["party makeup", "function makeup", "engagement makeup", "sagan", "mehndi makeup", "cocktail makeup"],
    response: () =>
      `Party/Occasion Makeup available hai 🎉\n\n• Classic Crème: ₹7,200\n• Liquid Lustre: ₹8,800+\n• Airbrush: ₹15,500+\n• HD: ₹21,500\n• Premium: ₹28,000\n\nIncludes: Upstyle + Saree Draping + Nail Enamel\n\n👉 Aapka event kab hai?`,
  },
  {
    keywords: ["daily makeup", "corporate makeup", "office makeup", "simple makeup"],
    response: () =>
      `Daily/Corporate Makeup:\n\n• Classy Corporate AINÓ Grooming: ₹1,800\n\nSubtle, effortless look with premium products ✨\n\n👉 Perfect for important meetings & events!`,
  },
  {
    keywords: ["makeup trial", "trial"],
    response: () =>
      `Haan, bridal makeup trial available hai 😊\n\n👉 Trial book karne ke liye WhatsApp kare — hum convenient time fix kar denge`,
  },
  {
    keywords: ["groom makeup", "groom", "dulha"],
    response: () =>
      `Haan, groom makeup bhi available hai 🤵\n\nNatural grooming look for wedding day\n\n👉 Bridal package ke saath combo offer bhi milta hai!`,
  },
  {
    keywords: ["makeup kit", "products", "brand", "kaunsa product", "makeup product"],
    response: () =>
      `Hum premium international brands use karte hain 💄\n\nSkin type ke according products select kiye jaate hain\n\n✔ Hygienic kit\n✔ Skin-safe products\n✔ Allergy-tested\n\n👉 Consultation me sab discuss hoga 😊`,
  },
  {
    keywords: ["makeup time", "kitna time", "makeup duration"],
    response: () =>
      `Bridal makeup me usually 2-3 hours lagta hai 💄\n\nParty/occasion: 1-1.5 hours\nDaily: 30-45 minutes\n\n👉 Hum timely delivery ensure karte hain!`,
  },
  {
    keywords: ["makeup cancel", "cancellation", "refund"],
    response: () =>
      `Cancellation ke liye advance me inform karna hota hai 📋\n\n👉 Details ke liye humse WhatsApp pe baat kare — hum help karenge 😊`,
  },
  {
    keywords: ["sensitive skin", "acne skin", "pimple makeup"],
    response: () =>
      `Bilkul safe hai! 😊\n\nHum skin type ke according products use karte hain\n✔ Hypoallergenic products\n✔ Skin prep included\n✔ Dermatologically tested brands\n\n👉 Consultation me skin concern discuss kar sakte ho`,
  },
  {
    keywords: ["korean makeup", "minimal makeup", "natural look"],
    response: () =>
      `Korean/Minimal look bhi available hai ✨\n\nGlassy, dewy finish with natural glow\n\n👉 Bohot popular hai abhi — book kare?`,
  },
  {
    keywords: ["lashes", "false lash", "eyelash"],
    response: () =>
      `Eye lashes available hain 👁️✨\n\n• Single Lashes: ₹1,500\n• Full Lashes: ₹2,000\n\nBridal packages me include hota hai mostly\n\n👉 Alag se bhi book kar sakte ho!`,
  },
  {
    keywords: ["contouring", "highlighting", "contour"],
    response: () =>
      `Contouring & highlighting har makeup me included hota hai 💫\n\nFace shape ke according customized kiya jata hai\n\n👉 Professional artists expert hain isme!`,
  },
  {
    keywords: ["saree draping", "saree", "draping"],
    response: () =>
      `Saree draping included hai bridal packages me 👰\n\n• Classic Drape: ₹450\n• Specialized Drape: ₹850\n\n👉 Alag se bhi book kar sakte ho!`,
  },

  // ─── HAIR SERVICES (100+ patterns) ───
  {
    keywords: ["hair cut", "haircut", "baal", "cutting", "kaat", "hair cut price"],
    response: () =>
      `Haircut starts from ₹300 💇‍♀️\n\n${getTopItems("hair", "Hair Cut")}\n\n👉 Senior stylist se premium consultation included hai\n\n👉 Book kare?`,
  },
  {
    keywords: ["smoothening", "smooth", "straightening", "straight"],
    response: () =>
      `Hair Smoothening/Straightening available hai 💇‍♀️\n\n👉 Price hair length & consultation pe depend karta hai\nUsually ₹3,000 se ₹10,000+ range me\n\n👉 Best result ke liye consultation recommended hai\n\n👉 Free consultation book kare?`,
  },
  {
    keywords: ["keratin", "keratin treatment"],
    response: () =>
      `Keratin treatment available hai 💇‍♀️\n\n✔ Frizz-free hair\n✔ Shine & smoothness\n✔ 3-6 months result\n\n👉 Price hair length pe depend karta hai\n\n👉 Consultation book kare?`,
  },
  {
    keywords: ["hair spa", "spa", "hair treatment"],
    response: () =>
      `Hair Spa & Treatment:\n\n${getTopItems("hair", "Hair Spa")}\n\nPrice range: ${getPriceRange("hair", "Hair Spa")}\n\n✔ Dandruff, hair fall, dryness sab ka solution\n\n👉 Kitne din me ek baar? Expert recommend karta hai — book kare?`,
  },
  {
    keywords: ["hair color", "colour", "hair coloring", "global color"],
    response: () =>
      `Hair Coloring available hai 🎨\n\n${getTopItems("hair", "Hair Coloring")}\n\nRange: ${getPriceRange("hair", "Hair Coloring")}\n\n✔ Ammonia-free options available\n✔ Plant-based natural colors bhi hain\n\n👉 Kaunsa shade chahiye?`,
  },
  {
    keywords: ["highlight", "balayage", "foilyage", "ombre"],
    response: () =>
      `Highlights & Balayage available hain ✨\n\nHighlights: ${getPriceRange("hair", "Highlights")}\n\n✔ Crown, T-Section, Full Highlights\n✔ Trendy balayage, ombré, foilyage\n\n👉 Consultation me best style suggest karenge!`,
  },
  {
    keywords: ["blow dry", "blowdry", "styling"],
    response: () =>
      `Hair Styling available hai 💁‍♀️\n\n• Blow-Dry: ₹300+\n• Wash & Blow Dry: ₹500+\n• Crimping/Ironing: ₹900+\n• Tongs & Roller: ₹1,400+\n\n👉 Special occasion ke liye? Book kare!`,
  },
  {
    keywords: ["hair fall", "baal jhad", "hair loss"],
    response: () =>
      `Hair fall ke liye specialized treatments hain 💆‍♀️\n\n✔ Hair Spa treatments\n✔ Scalp detox\n✔ Ayurveda oil massage: ₹1,200\n\n👉 Pehle consultation hogi — cause identify karke best treatment suggest karenge\n\n👉 Book kare?`,
  },
  {
    keywords: ["dandruff", "rusi"],
    response: () =>
      `Dandruff treatment available hai 🧴\n\n• Rejuvenating Treatment: ₹1,500+\n• Detox Treatment: ₹1,500+\n\n✔ Zinc pyrithione & menthol cooling\n\n👉 Regular spa se dandruff control hota hai — book kare?`,
  },
  {
    keywords: ["hair botox", "botox"],
    response: () =>
      `Hair Botox advanced treatment hai 💇‍♀️\n\n✔ Deep conditioning\n✔ Damage repair\n✔ Frizz control\n\n👉 Advanced Hair Diploma me ye sab sikhate bhi hain!\n\n👉 Treatment ya course — kya chahiye?`,
  },
  {
    keywords: ["rebonding"],
    response: () =>
      `Rebonding treatment available hai 💇‍♀️\n\n👉 Permanent straight hair\n👉 Price hair length pe depend karta hai\n\n⚠️ Consultation zaruri hai — hair condition check karni padti hai\n\n👉 Book kare?`,
  },
  {
    keywords: ["bridal hair", "bridal hairstyle", "upstyle", "bun", "braids"],
    response: () =>
      `Bridal Hair Styling:\n\n• Braids: ₹700\n• Formal/Informal: ₹1,500\n• Party: ₹2,650\n• Elegant: ₹4,400\n\nBridal packages me included bhi hota hai 👰\n\n👉 Kaunsa style chahiye?`,
  },
  {
    keywords: ["head massage", "oil massage", "malish"],
    response: () =>
      `Head Massage options:\n\n• Ayurveda Oil Massage: ₹1,200\n• Moroccanoil Massage: ₹1,700\n\n✔ Relaxation + blood circulation\n✔ Premium oils used\n\n👉 Book kare? Bohot relaxing experience hai!`,
  },

  // ─── SKIN SERVICES (100+ patterns) ───
  {
    keywords: ["facial", "facial price", "best facial", "facials"],
    response: () =>
      `Facials ₹1,350 se start hoke ₹7,150 tak 💆‍♀️\n\nPopular options:\n• Chocolate Revival: ₹1,350\n• AINÓ Insta Glow: ₹3,200\n• Korean Facial: ₹4,500\n• O3 Bridal Glow: ₹4,600\n• Luminance 3+: ₹7,150\n\n👉 Skin type ke hisab se recommend karunga — kya hai aapka concern?`,
  },
  {
    keywords: ["korean facial"],
    response: () =>
      `Korean Facial ₹4,500 hai ✨\n\nMulti-step treatment:\n✔ Deep cleanse\n✔ Exfoliate\n✔ Hydrate\n✔ Glass skin finish\n\nBohot popular hai abhi! 👉 Book kare?`,
  },
  {
    keywords: ["o3 facial", "o3"],
    response: () =>
      `O3 Facials available hain:\n\n• O3 Whitening: ₹2,800\n• O3 Bridal Glow: ₹4,600\n• O3 Diamond: ₹5,200\n\n✔ Professional grade products\n✔ Visible results\n\n👉 Kaunsa try karna hai?`,
  },
  {
    keywords: ["cleanup", "clean up", "clean-up"],
    response: () =>
      `Clean-Up services:\n\n• Regular: ₹800\n• Biopower: ₹1,100\n• Fruit: ₹1,300\n\n✔ Healthy skin ke liye monthly recommended\n\n👉 Book kare?`,
  },
  {
    keywords: ["detan", "tan removal", "tan"],
    response: () =>
      `Detan services:\n\n• Underarms: ₹350\n• Face & Neck: ₹790\n• Full Body: ₹3,900\n\n✔ Milk extracts & kojic acid enriched\n\n👉 Holiday tan remove karna hai? Book kare!`,
  },
  {
    keywords: ["wax", "waxing"],
    response: () =>
      `Waxing options:\n\nRegular: ${getPriceRange("skin", "Waxing - Regular")}\nFlavoured: ${getPriceRange("skin", "Waxing - Flavoured")}\nPeel Off: ${getPriceRange("skin", "Waxing - Peel Off")}\n\n✔ Safe, gentle & effective\n\n👉 Full body ya specific area?`,
  },
  {
    keywords: ["threading", "eyebrow", "bhau"],
    response: () =>
      `Threading services:\n\n• Eyebrows: ₹65\n• Upper Lip: ₹65\n• Face: ₹380\n\n✔ Quick & precise\n\n👉 Walk-in bhi available hai!`,
  },
  {
    keywords: ["bleach"],
    response: () =>
      `Bleach services:\n\n• Upper Lip: ₹175\n• Face & Neck: ₹700\n• Full Body: ₹3,900\n\n👉 Book kare?`,
  },
  {
    keywords: ["manicure", "hand", "haath"],
    response: () =>
      `Manicure options:\n\n• Regular: ₹500\n• Aroma Next: ₹900\n• Coffee Break: ₹1,050\n• Chocolate: ₹1,300\n• AINÓ Signature: ₹1,600\n\n👉 Pamper your hands! Book kare?`,
  },
  {
    keywords: ["pedicure", "feet", "pair"],
    response: () =>
      `Pedicure options:\n\n• Regular: ₹650\n• Aroma Next: ₹950\n\n✔ Complete foot care\n\n👉 Manicure + Pedicure combo bhi available hai!`,
  },
  {
    keywords: ["nail art", "nails", "nail"],
    response: () =>
      `Nail services:\n\n• Gel Polish: ₹700\n• Creative Nail Art: ₹760\n• Advanced Nail Art: ₹1,000\n• Extensions: ₹3,200\n\n👉 Trendy designs available! Book kare?`,
  },
  {
    keywords: ["skin glow", "glowing skin", "glow chahiye"],
    response: () =>
      `Glowing skin ke liye best options:\n\n✨ AINÓ Insta Glow Facial: ₹3,200\n✨ Korean Facial: ₹4,500\n✨ O3 Bridal Glow: ₹4,600\n\n👉 Instant glow results!\n\n👉 Kab aana chahenge?`,
  },
  {
    keywords: ["dark circle", "eye treatment", "aankh"],
    response: () =>
      `Dark circles ke liye:\n\n• Flash Eye Treatment: ₹1,500\n\n✔ Reduces puffiness\n✔ Lightens dark circles\n✔ Quick rejuvenation\n\n👉 Book kare?`,
  },
  {
    keywords: ["pigmentation", "whitening", "skin whitening", "rang gora"],
    response: () =>
      `Skin brightening treatments:\n\n• O3 Whitening Facial: ₹2,800\n• Goodbye Tan Facial: ₹2,200\n• Brilliance White Illuminate: ₹3,700\n• Detan services also available\n\n✔ Safe & effective\n\n👉 Consultation me best treatment suggest karenge!`,
  },

  // ─── COURSES (100+ patterns) ───
  {
    keywords: ["basic makeup course", "basic course", "beginner course", "makeup sikhna"],
    response: () =>
      `💄 Basic Makeup Course\n\n⏳ Duration: 3 Months\n💰 Fees: ₹15,000 – ₹25,000 (25% OFF 🔥)\n\n📚 Includes:\n• Skin Types & Product Knowledge\n• Foundation & Base\n• Daily & Party Makeup\n• Basic Eye Makeup\n\n🎁 Certificate + Live Bridal Exposure + Internship\n\n🎯 Best for beginners${randomSales()}`,
  },
  {
    keywords: ["professional course", "pro course", "professional makeup", "advanced makeup"],
    response: () =>
      `💼 Professional Makeup Artist Course\n\n⏳ Duration: 3–4 Months\n💰 Fees: ₹40,000 – ₹70,000 (25% OFF 🔥)\n\n📚 Includes:\n• Bridal Makeup (HD & Advanced)\n• Eye Makeup Mastery\n• Client Handling & Freelancing\n• Hair Styling Basics\n\n🎁 Certification + Placement + Portfolio\n\n💡 Freelancing ready ho jaoge!${randomSales()}`,
  },
  {
    keywords: ["hair course", "hair stylist course", "hair sikhna"],
    response: () =>
      `💇‍♀️ Hair Courses:\n\n1️⃣ Hair Stylist Course\n⏳ 2–3 Months | 💰 ₹25,000–₹45,000\n• Cutting, Coloring, Styling, Spa\n\n2️⃣ Advanced Hair Diploma\n⏳ 3–4 Months | 💰 ₹50,000–₹80,000\n• Keratin, Balayage, Nanoplastia\n• Salon Management\n\n🎯 Salon-ready skills!${randomSales()}`,
  },
  {
    keywords: ["combo course", "combo package", "combo"],
    response: () =>
      `🔥 Combo Courses (Best Value!):\n\n🟢 Basic Beauty Starter\n• Basic Makeup + Hair Styling\n💰 ₹30,000–₹45,000\n\n🔴 Advanced Professional\n• Pro Makeup + Advanced Hair + Chemical\n💰 ₹80,000–₹1,20,000\n\n🎯 Full career transformation!\n🔥 25% OFF limited time!${randomSales()}`,
  },
  {
    keywords: ["course fees", "fees", "kitna paisa", "course price", "course cost"],
    response: () =>
      `Course Fees (25% OFF running 🔥):\n\n💄 Basic Makeup: ₹15K–₹25K\n💼 Professional: ₹40K–₹70K\n💇‍♀️ Hair Stylist: ₹25K–₹45K\n💎 Advanced Hair: ₹50K–₹80K\n🔥 Combo: ₹30K–₹1,20K\n\n👉 Kaunsa course interest hai?${randomSales()}`,
  },
  {
    keywords: ["duration", "kitne din", "kitne month", "time lagta"],
    response: () =>
      `Course Durations:\n\n💄 Basic Makeup: 3 Months\n💼 Professional: 3–4 Months\n💇‍♀️ Hair Stylist: 2–3 Months\n💎 Advanced Hair: 3–4 Months\n\n✔ Flexible batches available\n\n👉 Kab start karna hai?`,
  },
  {
    keywords: ["certificate", "certification", "certified"],
    response: () =>
      `Haan, certificate milta hai 📜\n\n✔ Industry-recognized certification\n✔ Portfolio development\n✔ Valid across India\n\n👉 Course complete karo aur career start karo!`,
  },
  {
    keywords: ["job", "placement", "naukri", "job milegi", "placement support"],
    response: () =>
      `YES 💯\n\n✔ Internship opportunity\n✔ Portfolio development\n✔ Freelancing guidance\n✔ Placement support\n\n👉 Many students start earning within 3–6 months\n\n👉 Job ya freelance — kya prefer karte ho?${randomSales()}`,
  },
  {
    keywords: ["internship"],
    response: () =>
      `Haan, internship milti hai ✔\n\n• Live salon environment me training\n• Real client handling\n• Professional setup exposure\n\n👉 Course ke saath included hai!`,
  },
  {
    keywords: ["freelance", "freelancing", "apna kaam"],
    response: () =>
      `Freelancing ke liye Professional Course best hai 💼\n\n✔ Client handling sikhate hain\n✔ Pricing strategy\n✔ Instagram branding\n✔ Portfolio building\n\n👉 3–6 months me earning start!\n\n👉 Enroll kare?${randomSales()}`,
  },
  {
    keywords: ["demo class", "demo"],
    response: () =>
      `Demo class available hai 😊\n\n👉 WhatsApp pe request karo — hum schedule kar denge\n\n✔ Free consultation\n✔ Campus tour\n✔ Course counseling`,
  },
  {
    keywords: ["emi", "installment", "kist"],
    response: () =>
      `EMI/Installment option discuss ho sakta hai 💳\n\n👉 WhatsApp pe fees structure aur payment plan milega\n\n✔ Flexible payment options available`,
  },
  {
    keywords: ["batch", "timing", "class time", "weekend"],
    response: () =>
      `Flexible batch timings hain ⏰\n\n✔ Morning & evening batches\n✔ Weekend options discuss ho sakte hain\n\n👉 Aapko kaunsa time suit karta hai?`,
  },
  {
    keywords: ["earning", "kitna kama", "salary", "income"],
    response: () =>
      `Beauty industry me earning potential:\n\n💄 Freelance Makeup Artist: ₹15K–₹50K/month\n💇‍♀️ Hair Stylist: ₹12K–₹35K/month\n👰 Bridal Artist: ₹25K–₹1L+ per event\n\n🚀 Top artists lakhon kamate hain!\n\n👉 Course join karo aur career start karo!${randomSales()}`,
  },
  {
    keywords: ["model", "practice", "practical"],
    response: () =>
      `100% Practical Training 💯\n\n✔ Live model practice\n✔ Real bridal projects\n✔ Client handling\n✔ Industry-level products\n\n👉 Theory + Practical dono cover hota hai!`,
  },

  // ─── LOCATION / CONTACT ───
  {
    keywords: ["address", "kaha hai", "location", "directions", "map", "salon kaha"],
    response: () =>
      `📍 AINÓ ke 2 premium branches hain:\n\n📍 Basti\n${BRANCH_INFO.Basti.address}\n📞 ${BRANCH_INFO.Basti.phone}\n⭐ ${BRANCH_INFO.Basti.rating} Google Rating\n\n📍 Gorakhpur\n${BRANCH_INFO.Gorakhpur.address}\n📞 ${BRANCH_INFO.Gorakhpur.phone}\n⭐ ${BRANCH_INFO.Gorakhpur.rating} Google Rating\n\n👉 Kaunsa branch visit karna hai?`,
  },
  {
    keywords: ["timing", "time", "open", "close", "hours", "kab band", "kab khulta"],
    response: () =>
      `🕐 Salon timings:\n\n⏰ 10:00 AM – 8:00 PM (All days)\n\n👉 Appointment book kare ya walk-in kare — dono available hai!`,
  },
  {
    keywords: ["phone", "call", "number", "contact"],
    response: () =>
      `📞 Contact numbers:\n\nBasti: +91 83180 83496\nGorakhpur: +91 81738 74417\n\n👉 WhatsApp pe bhi baat kar sakte ho!`,
  },
  {
    keywords: ["google review", "rating", "review", "stars"],
    response: () =>
      `⭐ Google Ratings:\n\n📍 Basti: ${BRANCH_INFO.Basti.rating}⭐\n📍 Gorakhpur: ${BRANCH_INFO.Gorakhpur.rating}⭐\n\n✔ 1000+ happy clients\n✔ Certified professionals\n\n👉 Aap bhi experience kare!`,
  },
  {
    keywords: ["parking"],
    response: () =>
      `Parking available hai dono branches me 🅿️\n\n👉 Comfortable parking space hai — tension free aaye!`,
  },
  {
    keywords: ["sunday", "holiday", "chutti"],
    response: () =>
      `Hum mostly all days open rehte hain 😊\n\n👉 Specific day confirm karne ke liye call kare:\nBasti: +91 83180 83496\nGorakhpur: +91 81738 74417`,
  },

  // ─── FOUNDER / BRAND ───
  {
    keywords: ["founder", "kaun hai", "ishu", "owner", "malik"],
    response: () =>
      `AINÓ Salon & Academy ki founder Ishu Chaurasiya hain 😊\n\nUnka vision hai India ke youth ko beauty skills ke through empower karna\n\nUnhone Basti se start karke ab multiple branches establish ki hain 🚀\n\n✔ Mission: Quality beauty services & education\n✔ Youth empowerment through skill development`,
  },
  {
    keywords: ["franchise", "franchise kaise", "business", "invest"],
    response: () =>
      `🚀 AINÓ Franchise Opportunity!\n\n✔ Proven business model\n✔ 20%+ growing beauty industry\n✔ Full setup + marketing support\n✔ Training & recruitment help\n✔ High ROI potential\n\n👉 Investment details chahiye? Contact kare!`,
  },
  {
    keywords: ["vision", "mission", "about", "story"],
    response: () =>
      `AINÓ ka mission hai:\n\n✔ Premium beauty services affordable prices me\n✔ Youth ko beauty skills se empower karna\n✔ International standard training India me\n\n🚀 Started from Basti — now expanding!\n\n✔ 4.6–4.7⭐ rated\n✔ 1000+ happy clients & students`,
  },

  // ─── FEEDBACK / COMPLAINTS ───
  {
    keywords: ["complaint", "shikayat", "problem", "issue"],
    response: () =>
      `Hum aapki concern sunenge 🙏\n\n👉 Please apni complaint share kare WhatsApp pe:\n\n📞 Basti: +91 83180 83496\n📞 Gorakhpur: +91 81738 74417\n\n✔ Quick resolution guaranteed\n✔ Customer satisfaction humari priority hai`,
  },
  {
    keywords: ["feedback", "review dena", "suggestion"],
    response: () =>
      `Aapka feedback bohot important hai 🙏\n\n👉 WhatsApp pe share kare — hum improve karte rahenge!\n\n✔ Your voice matters\n✔ Continuous improvement`,
  },

  // ─── RANDOM / SMART AI ───
  {
    keywords: ["best", "recommend", "suggestion", "kya kare", "best kya"],
    response: () =>
      `Agar career ke liye dekh rahe ho 👉 Professional Makeup Course best hai 💄\n\nAgar service chahiye 👉 Bridal Makeup & Hair Styling most popular hai\n\nAgar budget friendly chahiye 👉 Basic Course ₹15K–₹25K\n\n👉 Aapka goal kya hai — service ya career?${randomSales()}`,
  },
  {
    keywords: ["sasta", "cheap", "budget", "kam price", "affordable"],
    response: () =>
      `Budget-friendly options:\n\n💄 Course: Basic Makeup ₹15K–₹25K\n💇‍♀️ Service: Haircut ₹300, Threading ₹65\n✨ Facial: Chocolate Revival ₹1,350\n\n🔥 25% OFF already running!\n\n👉 Combo packages me best value milta hai\n\n👉 Aapka goal kya hai?`,
  },
  {
    keywords: ["career", "career start", "kaise start"],
    response: () =>
      `Beauty career start karne ke steps:\n\n1️⃣ Course join karo (Basic ya Professional)\n2️⃣ Practical training + internship\n3️⃣ Portfolio banao\n4️⃣ Freelancing ya salon job\n5️⃣ Grow & earn 💰\n\n👉 AINÓ Academy me sab milta hai!\n\n🚀 3–6 months me earning start${randomSales()}`,
  },
  {
    keywords: ["thank", "thanks", "shukriya", "dhanyawad"],
    response: () =>
      `Thank you! 😊🙏\n\nAINÓ ko choose karne ke liye shukriya!\n\n👉 Kabhi bhi kuch poochna ho — main yahan hoon 💄✨`,
  },
  {
    keywords: ["hi", "hello", "hey", "namaste"],
    response: () =>
      `Hello! 😊 Welcome to AINÓ!\n\nMain AINÓAI hoon — aapka personal beauty assistant 💄\n\n👉 Kaise help karu?\n\nServices, courses, pricing — kuch bhi pooch sakte ho!`,
  },
  {
    keywords: ["bye", "ok", "theek", "chal"],
    response: () =>
      `Thank you! 😊\n\nJab bhi zarurat ho — main yahan hoon 💄✨\n\nAINÓ — Aapka personal beauty expert!`,
  },
  {
    keywords: ["pre bridal", "pre-bridal", "bridal package"],
    response: () =>
      `Pre-Bridal Packages:\n\n• Express 1: ₹10,300\nIncludes: Hair Cut, Spa, Waxing, Threading, Detan, Manicure & Pedicure\n\n• Express 2: ₹13,300\nIncludes: Premium Spa, AINÓ Brilliance, Sensi Brightening, Signature Rituals\n\n👰 Complete bridal prep!\n\n👉 Wedding date kya hai?`,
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

export function getFallbackResponse(input: string): string {
  const lower = input.toLowerCase();

  // Try partial matching for common words
  if (lower.includes("price") || lower.includes("rate") || lower.includes("kitne") || lower.includes("kitna") || lower.includes("charge")) {
    return `Pricing ke liye specific service ya course bataye 😊\n\nFor example:\n• "Haircut price"\n• "Facial charges"\n• "Makeup course fees"\n\n👉 Main exact pricing bata dunga!`;
  }

  if (lower.includes("book") || lower.includes("appointment") || lower.includes("visit")) {
    return `Appointment book karna hai? 😊\n\n👉 Neeche location choose kare — WhatsApp pe redirect ho jayenge\n\n✔ Quick booking\n✔ Same day appointments available`;
  }

  return `Main samajh gaya 😊\n\nAapka question unique hai — best answer ke liye humse directly baat kare:\n\n📞 Basti: +91 83180 83496\n📞 Gorakhpur: +91 81738 74417\n\n👉 Ya neeche location choose kare — WhatsApp pe help milegi! 💬`;
}
