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

export const MAIN_MENU: MenuOption[] = [
  { emoji: "💇‍♀️", label: "Hair Services", id: "hair" },
  { emoji: "✨", label: "Skin Services", id: "skin" },
  { emoji: "💄", label: "Makeup Services", id: "makeup" },
  { emoji: "🎓", label: "Courses", id: "courses" },
  { emoji: "❓", label: "General Query", id: "query" },
  { emoji: "⚠️", label: "Feedback / Complaint", id: "feedback" },
  { emoji: "🤖", label: "Other (Ask Anything)", id: "other" },
];

export const HAIR_SUB_OPTIONS: MenuOption[] = [
  { emoji: "✂️", label: "Hair Cut", id: "haircut" },
  { emoji: "💁‍♀️", label: "Hair Styling", id: "hairstyling" },
  { emoji: "🎨", label: "Hair Color", id: "haircolor" },
  { emoji: "💆‍♀️", label: "Hair Spa / Treatment", id: "hairspa" },
];

export const SKIN_SUB_OPTIONS: MenuOption[] = [
  { emoji: "💆‍♀️", label: "Facial", id: "facial" },
  { emoji: "🧹", label: "Clean-Up", id: "cleanup" },
  { emoji: "☀️", label: "Detan", id: "detan" },
  { emoji: "🪒", label: "Waxing", id: "waxing" },
  { emoji: "🧵", label: "Threading", id: "threading" },
];

export const MAKEUP_SUB_OPTIONS: MenuOption[] = [
  { emoji: "👰", label: "Bridal Makeup", id: "bridal" },
  { emoji: "🎉", label: "Party Makeup", id: "party" },
  { emoji: "💍", label: "Engagement / Function", id: "engagement" },
  { emoji: "🌸", label: "Daily Makeup", id: "daily" },
];

export const COURSE_SUB_OPTIONS: MenuOption[] = [
  { emoji: "💄", label: "Basic Makeup", id: "basic_makeup" },
  { emoji: "💼", label: "Professional Makeup", id: "pro_makeup" },
  { emoji: "💇‍♀️", label: "Hair Courses", id: "hair_courses" },
  { emoji: "🔥", label: "Combo Courses", id: "combo_courses" },
];

export const LOCATION_OPTIONS: MenuOption[] = [
  { emoji: "📍", label: "Basti", id: "Basti" },
  { emoji: "📍", label: "Gorakhpur", id: "Gorakhpur" },
];

export const FINAL_CTA: MenuOption[] = [
  { emoji: "📅", label: "Book Appointment", id: "book" },
  { emoji: "🎓", label: "Enroll in Course", id: "enroll" },
  { emoji: "📞", label: "Talk to Expert", id: "talk" },
];

// Helper to get price range from service data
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
  return min === max ? `₹${min.toLocaleString("en-IN")}` : `₹${min.toLocaleString("en-IN")} – ₹${max.toLocaleString("en-IN")}`;
}

function getItemsList(categoryId: string, subTitle: string): string {
  const cat = serviceCategories.find((c) => c.id === categoryId);
  if (!cat) return "";
  const sub = cat.subCategories.find((s) =>
    s.title.toLowerCase().includes(subTitle.toLowerCase())
  );
  if (!sub) return "";
  return sub.items
    .slice(0, 5)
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

// Response generators
export function getHairSubResponse(subId: string): { text: string; options?: MenuOption[] } {
  switch (subId) {
    case "haircut":
      return {
        text: `✂️ Haircut starts from ₹300 💇‍♀️\n\n${getItemsList("hair", "Hair Cut")}\n\n👉 Want to book appointment or know more?`,
        options: [...FINAL_CTA],
      };
    case "hairstyling":
      return {
        text: `💁‍♀️ Hair Styling options:\n\n${getItemsList("hair", "Hairstyling")}\n\nPrice range: ${getPriceRange("hair", "Hairstyling")}\n\n👉 Want to book appointment?`,
        options: [...FINAL_CTA],
      };
    case "haircolor":
      return {
        text: `🎨 Hair Coloring available!\n\n${getItemsList("hair", "Hair Coloring")}\n\nPrice range: ${getPriceRange("hair", "Hair Coloring")}\n\n👉 Want consultation for best color?`,
        options: [...FINAL_CTA],
      };
    case "hairspa":
      return {
        text: `💆‍♀️ Hair Spa & Treatment:\n\n${getItemsList("hair", "Hair Spa")}\n\nPrice range: ${getPriceRange("hair", "Hair Spa")}\n\n👉 Want to book a session?`,
        options: [...FINAL_CTA],
      };
    default:
      return { text: "Please select an option above." };
  }
}

export function getSkinSubResponse(subId: string): { text: string; options?: MenuOption[] } {
  switch (subId) {
    case "facial":
      return {
        text: `💆‍♀️ Facials start from ₹1,350 and go up to ₹7,150\n\n${getItemsList("skin", "Facial")}\n\n✨ Korean facial, O3, Bridal glow also available\n\n👉 Want recommendation based on your skin type?`,
        options: [...FINAL_CTA],
      };
    case "cleanup":
      return {
        text: `🧹 Clean-Up services:\n\n${getItemsList("skin", "Clean-Up")}\n\nPrice range: ${getPriceRange("skin", "Clean-Up")}\n\n👉 Regular clean-ups = healthy skin!`,
        options: [...FINAL_CTA],
      };
    case "detan":
      return {
        text: `☀️ Detan services:\n\n${getItemsList("skin", "Detan")}\n\nPrice range: ${getPriceRange("skin", "Detan")}\n\n👉 Get rid of that tan! Book now?`,
        options: [...FINAL_CTA],
      };
    case "waxing":
      return {
        text: `🪒 Waxing options available:\n\nRegular: ${getPriceRange("skin", "Waxing - Regular")}\nFlavoured: ${getPriceRange("skin", "Waxing - Flavoured")}\nPeel Off: ${getPriceRange("skin", "Waxing - Peel Off")}\n\n👉 Which type would you prefer?`,
        options: [...FINAL_CTA],
      };
    case "threading":
      return {
        text: `🧵 Threading services:\n\n${getItemsList("skin", "Threading")}\n\nPrice range: ${getPriceRange("skin", "Threading")}\n\n👉 Quick & precise threading by experts!`,
        options: [...FINAL_CTA],
      };
    default:
      return { text: "Please select an option above." };
  }
}

export function getMakeupSubResponse(subId: string): { text: string; options?: MenuOption[] } {
  switch (subId) {
    case "bridal":
      return {
        text: `👰 Bridal packages start from ₹8,500 and go up to ₹41,000 💍✨\n\nTop Options:\n• Classic Crème: ₹8,500\n• HD Airbrush: ₹24,000+\n• Premium Bridal: ₹31,000\n• Designer Bridal: ₹41,000\n\n🎁 Includes: Makeup + Hair + Draping\n\n👉 Your wedding date? I'll suggest best package 👰`,
        options: [...FINAL_CTA],
      };
    case "party":
    case "engagement":
      return {
        text: `🎉 Occasion Makeup:\n\nEngagement / Sagan / Mehndi / Cocktail\n\n• Classic Crème: ₹7,200\n• Liquid Lustre: ₹8,800+\n• Ultimate Airbrush: ₹15,500+\n• HD Airbrush: ₹21,500\n• Premium: ₹28,000\n\n🎁 Includes: Upstyle + Saree Draping + Nail Enamel\n\n👉 Want to book for your event?`,
        options: [...FINAL_CTA],
      };
    case "daily":
      return {
        text: `🌸 Daily / Corporate Makeup:\n\n• Classy Corporate AINÓ Grooming: ₹1,800\n\nSubtle & effortless look with Lakme Absolute Makeup\n\n👉 Perfect for important days at work!`,
        options: [...FINAL_CTA],
      };
    default:
      return { text: "Please select an option above." };
  }
}

export function getCourseSubResponse(subId: string): { text: string; options?: MenuOption[] } {
  switch (subId) {
    case "basic_makeup":
      return {
        text: `💄 Basic Makeup Course\n\n⏳ Duration: 3 Months\n💰 Fees: ₹15,000 – ₹25,000 (25% OFF running 🔥)\n\n📚 Includes:\n• Skin Types & Product Knowledge\n• Foundation & Base Application\n• Daily & Party Makeup\n• Basic Eye Makeup\n\n🎁 Certificate + Live Bridal Exposure + Internship\n\n🎯 Best for beginners & self makeup learners\n\n👉 Want full details or demo class?`,
        options: [...FINAL_CTA],
      };
    case "pro_makeup":
      return {
        text: `💼 Professional Makeup Artist Course\n\n⏳ Duration: 3–4 Months\n💰 Fees: ₹40,000 – ₹70,000 (25% OFF running 🔥)\n\n📚 Includes:\n• Bridal Makeup (HD & Advanced)\n• Eye Makeup Mastery\n• Client Handling & Freelancing\n• Hair Styling Basics\n\n🎁 Certification + Live Bridal Projects + Placement\n\n💡 Freelancing Ready + Bridal Specialist Track\n\n👉 Want to enroll or book demo?`,
        options: [...FINAL_CTA],
      };
    case "hair_courses":
      return {
        text: `💇‍♀️ Hair Courses Available:\n\n1️⃣ Hair Stylist Course\n⏳ 2–3 Months | 💰 ₹25,000 – ₹45,000\n• Cutting, Coloring, Styling, Spa\n\n2️⃣ Advanced Hair Diploma\n⏳ 3–4 Months | 💰 ₹50,000 – ₹80,000\n• Keratin, Balayage, Nanoplastia\n• Salon Management\n\n🎯 Salon-ready skills + high-income potential\n\n👉 Which course interests you?`,
        options: [...FINAL_CTA],
      };
    case "combo_courses":
      return {
        text: `🔥 Combo Courses (Best Value!):\n\n🟢 Combo 1: Basic Beauty Starter\n• Basic Makeup + Hair Styling\n💰 ₹30,000 – ₹45,000\n\n🔴 Combo 2: Advanced Professional\n• Pro Makeup + Advanced Hair + Chemical\n💰 ₹80,000 – ₹1,20,000\n\n🎯 Full career transformation package!\n\n🔥 Limited seats — 25% OFF running!\n\n👉 Want to reserve your seat?`,
        options: [...FINAL_CTA],
      };
    default:
      return { text: "Please select an option above." };
  }
}

// Keyword-based intent detection for "Other" / free-form queries
interface IntentMatch {
  category: string;
  response: string;
  options?: MenuOption[];
}

const KEYWORD_MAP: { keywords: string[]; intent: () => IntentMatch }[] = [
  {
    keywords: ["haircut", "hair cut", "baal", "cutting", "kaat"],
    intent: () => ({
      category: "hair",
      response: `✂️ Haircut starts from ₹300 💇‍♀️\n\n${getItemsList("hair", "Hair Cut")}\n\n👉 Want to book appointment?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["keratin", "smoothening", "rebonding", "straightening", "smooth"],
    intent: () => ({
      category: "hair",
      response: `💇‍♀️ Keratin / Smoothening / Rebonding treatments available!\n\n👉 Price depends on hair length & consultation\n\n👉 Would you like to visit for free consultation or book appointment?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["color", "colour", "highlight", "balayage"],
    intent: () => ({
      category: "hair",
      response: `🎨 Hair Coloring available!\n\n${getItemsList("hair", "Hair Coloring")}\n\nHighlights: ${getPriceRange("hair", "Highlights")}\n\n👉 Want consultation for best color?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["facial", "face treatment", "glow"],
    intent: () => ({
      category: "skin",
      response: `💆‍♀️ Facials from ₹1,350 to ₹7,150\n\nKorean, O3, Bridal Glow available ✨\n\n👉 Want skin-type recommendation?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["wax", "waxing"],
    intent: () => ({
      category: "skin",
      response: `🪒 Waxing options:\n\nRegular: ${getPriceRange("skin", "Waxing - Regular")}\nFlavoured: ${getPriceRange("skin", "Waxing - Flavoured")}\nPeel Off: ${getPriceRange("skin", "Waxing - Peel Off")}\n\n👉 Which type?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["bridal", "shaadi", "wedding", "dulhan"],
    intent: () => ({
      category: "makeup",
      response: `👰 Bridal packages: ₹8,500 – ₹41,000\n\nIncludes Makeup + Hair + Draping\n\n• Classic: ₹8,500\n• HD Airbrush: ₹24,000+\n• Designer: ₹41,000\n\n👉 Your wedding date?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["course", "learn", "sikhna", "training", "career", "class"],
    intent: () => ({
      category: "courses",
      response: `🎓 Beauty Courses Available:\n\n💄 Basic Makeup: ₹15K–₹25K (3 months)\n💼 Professional: ₹40K–₹70K (3-4 months)\n💇‍♀️ Hair Stylist: ₹25K–₹45K\n💎 Advanced Hair: ₹50K–₹80K\n\n🔥 25% OFF running!\n\n👉 Which course interests you?`,
      options: COURSE_SUB_OPTIONS,
    }),
  },
  {
    keywords: ["job", "placement", "naukri", "earning", "freelance"],
    intent: () => ({
      category: "courses",
      response: `YES 💯\n\n✔ Internship opportunity\n✔ Portfolio development\n✔ Freelancing guidance\n✔ Placement support\n\n👉 Many students start earning within 3–6 months\n\n👉 Do you want job or freelance career?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["discount", "offer", "sasta", "cheap", "budget", "emi"],
    intent: () => ({
      category: "general",
      response: `🔥 Right now 25% OFF already running!\n\n👉 Limited seats — prices may increase soon\n\n✔ Free demo class available\n✔ EMI option (if applicable)\n\n👉 Should I reserve your seat?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["address", "kaha", "location", "directions", "map"],
    intent: () => ({
      category: "general",
      response: `📍 We have 2 premium branches:\n\n📍 Basti\n${BRANCH_INFO.Basti.address}\n📞 ${BRANCH_INFO.Basti.phone}\n⭐ ${BRANCH_INFO.Basti.rating} Google Rating\n\n📍 Gorakhpur\n${BRANCH_INFO.Gorakhpur.address}\n📞 ${BRANCH_INFO.Gorakhpur.phone}\n⭐ ${BRANCH_INFO.Gorakhpur.rating} Google Rating\n\n👉 Which location is closer?`,
      options: LOCATION_OPTIONS,
    }),
  },
  {
    keywords: ["book", "appointment", "visit"],
    intent: () => ({
      category: "booking",
      response: `📅 Let's book your appointment!\n\nStep 1: Choose Location\n👉 Basti / Gorakhpur\n\nStep 2: Select Service\nStep 3: Select Time\n\n👉 Choose your location:`,
      options: LOCATION_OPTIONS,
    }),
  },
  {
    keywords: ["franchise", "business", "invest"],
    intent: () => ({
      category: "franchise",
      response: `🚀 Great decision!\n\nAINÓ Franchise offers:\n✔ Proven business model\n✔ 20%+ growing industry\n✔ Full setup + marketing support\n✔ High ROI potential\n\n👉 Investment & details share karu?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["best", "why", "kyu", "special"],
    intent: () => ({
      category: "trust",
      response: `💎 AINÓ is trusted because:\n\n✔ Certified professionals\n✔ 4.6–4.7⭐ Google rating\n✔ Live bridal experience\n✔ Affordable luxury services\n✔ Job-oriented training\n\n👉 1000+ happy clients & students 💯`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["time", "timing", "open", "close", "hours"],
    intent: () => ({
      category: "general",
      response: `🕐 Our salon timings:\n\n⏰ Morning: 10 AM – 12 PM\n⏰ Afternoon: 12 PM – 3 PM\n⏰ Evening: 3 PM – 6 PM\n⏰ Late Evening: 6 PM – 8 PM\n\n👉 Want to book a slot?`,
      options: [...FINAL_CTA],
    }),
  },
  {
    keywords: ["manicure", "pedicure", "nail", "hand", "feet"],
    intent: () => ({
      category: "skin",
      response: `💅 Hands & Feet services:\n\n${getItemsList("hands-feet", "Hands")}\n\nPedicure: ${getPriceRange("hands-feet", "Feet")}\nNail Art: ${getPriceRange("hands-feet", "Nail Art")}\n\n👉 Want to book?`,
      options: [...FINAL_CTA],
    }),
  },
];

export function detectIntent(input: string): IntentMatch | null {
  const lower = input.toLowerCase();
  for (const entry of KEYWORD_MAP) {
    if (entry.keywords.some((k) => lower.includes(k))) {
      return entry.intent();
    }
  }
  return null;
}

export function getFallbackResponse(): string {
  return `I understand your question 😊\n\nLet me help you better — please choose from:\n\n1️⃣ Services & Pricing\n2️⃣ Courses & Training\n3️⃣ Booking & Location\n\nOr type your question and I'll guide you! 💬`;
}

export const WELCOME_MESSAGE = `Hi! Welcome to AINÓ 💄✨\nMain aapka AINÓAI Beauty Assistant hoon — aap jo bhi poochna chahte ho, main help karunga instantly 😊\n\n👉 Please choose what you're looking for:`;

export const FEEDBACK_MESSAGE = `We value your feedback 🙏\n\nPlease share:\n• Your issue / feedback\n• Location (Basti / Gorakhpur)\n\n👉 Our team will resolve it quickly\n\n📞 Or call directly:\nBasti: +91 83180 83496\nGorakhpur: +91 81738 74417`;

export const QUERY_MESSAGE = `Sure 😊 Ask me anything related to:\n\n• Services & Pricing\n• Courses & Training\n• Location & Timings\n• Booking & Appointments\n\n👉 I'll help you instantly! 💬`;

export const OTHER_MESSAGE = `Ask me anything 💬\nMain AI powered hoon — aap kuch bhi pooch sakte ho 😊\n\nType your question below 👇`;

// Sales trigger messages
export const SALES_TRIGGERS = [
  "🔥 Limited seats available for courses!",
  "👉 Want to book now? Special offers running!",
  "👉 Shall I reserve your slot? 25% OFF this month!",
];
