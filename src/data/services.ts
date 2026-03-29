export type ServiceTier = "essential" | "curated" | "luxury";

export interface ServiceItem {
  name: string;
  description?: string;
  tier: ServiceTier;
  variants?: { label: string; price: number }[];
  price?: number;
}

export interface ServiceSubCategory {
  title: string;
  description?: string;
  items: ServiceItem[];
}

export interface ServiceCategory {
  id: string;
  tag: string;
  label: string;
  subCategories: ServiceSubCategory[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "hair",
    tag: "Hair",
    label: "Hair Services",
    subCategories: [
      {
        title: "Hair Cut",
        description: "Every haircut is more than a style, it's a transformation. Expert cuts with consultation, care, and a flawless finish.",
        items: [
          { name: "Child (Under 12 years)", tier: "essential", price: 300 },
          { name: "Fringe", tier: "essential", price: 300 },
          { name: "Stylist", tier: "essential", price: 600 },
          { name: "Senior Stylist", tier: "curated", price: 880 },
        ],
      },
      {
        title: "Hairstyling",
        description: "A new hairstyle can transform your entire vibe. Skilled experts and premium products for confidence and style.",
        items: [
          {
            name: "Blow-Dry",
            description: "Gentle wash and nourishing treatment followed by expert blow-drying for a flawless, polished finish.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 300 },
              { label: "Up to Mid-Back", price: 300 },
              { label: "Waist & Below", price: 600 },
            ],
          },
          {
            name: "Wash and Plain Dry",
            description: "Personalized consultation, wash and condition, then expertly blow-dry and style for a sleek finish.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 380 },
              { label: "Up to Mid-Back", price: 480 },
              { label: "Waist & Below", price: 530 },
            ],
          },
          {
            name: "Wash & Blow Dry",
            description: "Wash and condition your hair, then expertly blow-dry and style using high-quality brushes and products.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 500 },
              { label: "Up to Mid-Back", price: 700 },
              { label: "Waist & Below", price: 900 },
            ],
          },
          {
            name: "Crimping / Ironing",
            description: "Get a sleek, straight look with ironing or create texture with crimping — all done by experts at AINÓ.",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 900 },
              { label: "Up to Mid-Back", price: 1300 },
              { label: "Waist & Below", price: 1500 },
            ],
          },
          {
            name: "Tongs & Roller",
            description: "Set voluminous curls or long-lasting beach waves with Tongs and Roller.",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 1400 },
              { label: "Waist & Below", price: 1850 },
            ],
          },
          {
            name: "Moroccan Glaze",
            description: "Luxurious hairstyling using the Moroccanoil range. Nourishing shampoo and conditioner, then styled into a sleek, ironed look. Enriched with argan oil, omega-3 fatty acids, and vitamins.",
            tier: "curated",
            variants: [
              { label: "Up to Shoulder", price: 1600 },
              { label: "Up to Mid-Back", price: 1900 },
              { label: "Waist & Below", price: 2100 },
            ],
          },
        ],
      },
      {
        title: "Up Style",
        description: "Up your glam quotient with stylish updos by our trained experts.",
        items: [
          { name: "Braids", tier: "essential", price: 700 },
          { name: "Formal / Informal", tier: "curated", price: 1500 },
          { name: "Party", tier: "curated", price: 2650 },
          { name: "Elegant", tier: "luxury", price: 4400 },
        ],
      },
      {
        title: "Hair Spa & Treatment",
        description: "Scalp & hair concerns solution",
        items: [
          {
            name: "Essential Rejuvenating Treatment",
            description: "Keeps dandruff at bay, smooth and shiny hair. Infused with zinc pyrithione, allantoin, and hydrolysed certain.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 1500 },
              { label: "Up to Mid-Back", price: 1700 },
              { label: "Waist & Below", price: 1900 },
            ],
          },
          {
            name: "Essential Detox Treatment",
            description: "Balances oily scalp with lemongrass extract and menthol cooling effect.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 1500 },
              { label: "Up to Mid-Back", price: 1700 },
              { label: "Waist & Below", price: 1900 },
            ],
          },
          {
            name: "Lush Organic Detox Ritual",
            description: "Enriched with natural ingredients, volcanic water, selenium, zinc, copper, and Opuntia oil.",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 3800 },
              { label: "Up to Mid-Back", price: 4000 },
              { label: "Waist & Below", price: 4400 },
            ],
          },
          {
            name: "Ayurveda Oil Head Massage",
            description: "Relaxes and improves blood circulation using bhringraj oil with antimicrobial properties.",
            tier: "curated",
            price: 1200,
          },
          {
            name: "Moroccanoil Head Massage",
            description: "Enriched with vitamin-E, argan oil providing a fatty layer to prevent dryness and reduce frizz.",
            tier: "luxury",
            price: 1700,
          },
        ],
      },
      {
        title: "Hair Coloring",
        items: [
          { name: "Roorpt Touch-up (up to 2 inches)", tier: "essential", price: 1400 },
          {
            name: "Global Hair Coloring",
            description: "Permanent oxidizing colors with advanced formulas for radiant finish.",
            tier: "essential",
            variants: [
              { label: "Up to Shoulder", price: 3900 },
              { label: "Up to Mid-Back", price: 5200 },
              { label: "Waist & Below", price: 6800 },
            ],
          },
          { name: "Natural Root Touch-up (up to 2 inches)", tier: "curated", price: 1700 },
          {
            name: "Natural Global Hair Coloring",
            description: "Plant-based oils, seals cuticle for intense color. 100% grey coverage, no silicones or parabens.",
            tier: "curated",
            variants: [
              { label: "Up to Shoulder", price: 6000 },
              { label: "Up to Mid-Back", price: 7200 },
              { label: "Waist & Below", price: 9500 },
            ],
          },
          {
            name: "Tone on Tone",
            description: "Demi permanent ammonia-free color. Perfect for balayage, foilyage, ombré, and sombré.",
            tier: "curated",
            variants: [
              { label: "Up to Shoulder", price: 3000 },
              { label: "Up to Mid-Back", price: 3500 },
              { label: "Waist & Below", price: 4000 },
            ],
          },
          {
            name: "Free Spirit Color - Pre Foil",
            description: "Vibrant semi-permanent hair color with herbal infusions — hibiscus, aloe vera, amla, bhringraj.",
            tier: "curated",
            variants: [
              { label: "Up to Shoulder", price: 600 },
              { label: "Up to Mid-Back", price: 750 },
              { label: "Waist & Below", price: 900 },
            ],
          },
        ],
      },
      {
        title: "Pre-Lightening",
        description: "Prepare your hair for light color results with trendsetter techniques.",
        items: [
          {
            name: "Pre-lightening - Pre Foil",
            tier: "curated",
            variants: [
              { label: "Up to Shoulder", price: 700 },
              { label: "Up to Mid-Back", price: 800 },
              { label: "Waist & Below", price: 900 },
            ],
          },
          {
            name: "Pre-lightening Global",
            tier: "curated",
            variants: [
              { label: "Fringe", price: 850 },
              { label: "Up to Shoulder", price: 3800 },
              { label: "Up to Mid-Back", price: 4500 },
              { label: "Waist & Below", price: 5300 },
            ],
          },
          {
            name: "Pre-lightening Partial",
            tier: "curated",
            variants: [
              { label: "Fringe", price: 900 },
              { label: "Up to Shoulder", price: 5000 },
              { label: "Up to Mid-Back", price: 6200 },
              { label: "Waist & Below", price: 7600 },
            ],
          },
        ],
      },
      {
        title: "Highlights",
        description: "Customized hair color techniques to enhance brightness of every strand.",
        items: [
          {
            name: "Highlights - Pre Foil",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 800 },
              { label: "Up to Mid-Back", price: 900 },
              { label: "Waist & Below", price: 1200 },
            ],
          },
          {
            name: "Crown Highlights",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 2600 },
              { label: "Up to Mid-Back", price: 3000 },
              { label: "Waist & Below", price: 3100 },
            ],
          },
          {
            name: "T-Section Highlights",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 3000 },
              { label: "Up to Mid-Back", price: 3900 },
              { label: "Waist & Below", price: 4700 },
            ],
          },
          {
            name: "Full Highlights",
            tier: "luxury",
            variants: [
              { label: "Up to Shoulder", price: 3000 },
              { label: "Up to Mid-Back", price: 3900 },
              { label: "Waist & Below", price: 4700 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "skin",
    tag: "Skin",
    label: "Skin Services",
    subCategories: [
      {
        title: "Waxing - Regular",
        description: "Safe, gentle, and effective waxing services for smooth, flawless skin.",
        items: [
          { name: "Underarms", tier: "essential", price: 120 },
          { name: "Face", tier: "essential", price: 350 },
          { name: "Midriff", tier: "essential", price: 450 },
          { name: "Bikini Line", tier: "essential", price: 490 },
          { name: "Full Back/Front", tier: "essential", price: 450 },
          { name: "Half Legs", tier: "essential", price: 400 },
          { name: "Full Legs", tier: "essential", price: 550 },
          { name: "Half Arms", tier: "essential", price: 300 },
          { name: "Full Arms", tier: "essential", price: 380 },
          { name: "Body", tier: "essential", price: 1900 },
        ],
      },
      {
        title: "Waxing - Flavoured",
        description: "Flavored waxes packed with unique benefits to soothe, soften, and nourish your skin.",
        items: [
          { name: "Blouse Line", tier: "curated", price: 500 },
          { name: "Midriff", tier: "curated", price: 530 },
          { name: "Buttocks", tier: "curated", price: 600 },
          { name: "Full Back/Front", tier: "curated", price: 600 },
          { name: "Half Legs", tier: "curated", price: 550 },
          { name: "Full Legs", tier: "curated", price: 690 },
          { name: "Half Arms", tier: "curated", price: 360 },
          { name: "Full Arms", tier: "curated", price: 500 },
          { name: "Body", tier: "curated", price: 2300 },
        ],
      },
      {
        title: "Waxing - Peel Off",
        description: "Hygienic Peel-Off Waxing with avocado butter and natural honey beeswax. Nourishes, soothes, and protects delicate skin.",
        items: [
          { name: "Upper/Lower Lip", tier: "luxury", price: 130 },
          { name: "Chin", tier: "luxury", price: 110 },
          { name: "Forehead", tier: "luxury", price: 200 },
          { name: "Jawline", tier: "luxury", price: 200 },
          { name: "Sidelocks", tier: "luxury", price: 230 },
          { name: "Neck", tier: "luxury", price: 230 },
          { name: "Underarms", tier: "luxury", price: 270 },
          { name: "Face", tier: "luxury", price: 590 },
          { name: "Bikini Line", tier: "luxury", price: 800 },
          { name: "Buttock Crack", tier: "luxury", price: 800 },
          { name: "Brazilian", tier: "luxury", price: 2100 },
        ],
      },
      {
        title: "Threading",
        items: [
          { name: "Eyebrows", tier: "essential", price: 65 },
          { name: "Upper Lip", tier: "essential", price: 65 },
          { name: "Lower Lip", tier: "essential", price: 55 },
          { name: "Chin", tier: "essential", price: 55 },
          { name: "Side", tier: "essential", price: 90 },
          { name: "Forehead", tier: "essential", price: 75 },
          { name: "Jawline", tier: "essential", price: 100 },
          { name: "Neck", tier: "essential", price: 100 },
          { name: "Face", tier: "essential", price: 380 },
        ],
      },
      {
        title: "Bleach",
        description: "Reduce the appearance of body hair with our wide range of bleaching services.",
        items: [
          { name: "Upper Lip", tier: "essential", price: 175 },
          { name: "Underarms", tier: "essential", price: 350 },
          { name: "Feet", tier: "essential", price: 300 },
          { name: "Face & Neck", tier: "essential", price: 700 },
          { name: "Midriff", tier: "essential", price: 750 },
          { name: "Half Back/Front", tier: "essential", price: 750 },
          { name: "Full Back/Front", tier: "essential", price: 950 },
          { name: "Face, Neck & Blouse Line", tier: "essential", price: 750 },
          { name: "Half Legs", tier: "essential", price: 850 },
          { name: "Full Legs", tier: "essential", price: 850 },
          { name: "Half Arms", tier: "essential", price: 900 },
          { name: "Full Arms", tier: "essential", price: 1500 },
          { name: "Body", tier: "essential", price: 3900 },
        ],
      },
      {
        title: "Detan",
        description: "Get rid of that holiday tan with services enriched with milk extracts and kojic acid.",
        items: [
          { name: "Underarms", tier: "essential", price: 350 },
          { name: "Feet", tier: "essential", price: 360 },
          { name: "Face & Neck", tier: "essential", price: 790 },
          { name: "Midriff", tier: "essential", price: 790 },
          { name: "Half Back/Front", tier: "essential", price: 770 },
          { name: "Full Back/Front", tier: "essential", price: 970 },
          { name: "Face, Neck & Blouse Line", tier: "essential", price: 800 },
          { name: "Half Arms", tier: "essential", price: 700 },
          { name: "Full Legs", tier: "essential", price: 900 },
          { name: "Half Arms (Detan)", tier: "essential", price: 1000 },
          { name: "Full Arms (Detan)", tier: "essential", price: 1500 },
          { name: "Body (Detan)", tier: "essential", price: 3900 },
        ],
      },
      {
        title: "Clean-Up",
        description: "Commit to healthy skin with regular clean-ups based on your skin type and concerns.",
        items: [
          { name: "Regular Clean-up", description: "Refreshing clean-up enriched with chamomile, juniper berries, and natural ingredients.", tier: "essential", price: 800 },
          { name: "Biopower Clean-up", description: "Detoxify and clear daily build-up for fresh, clean, rejuvenated skin.", tier: "essential", price: 1100 },
          { name: "Fruit Clean-up", description: "Natural fruit extracts gently cleanse and refresh for naturally glowing skin.", tier: "essential", price: 1300 },
        ],
      },
      {
        title: "Flash Eye Treatment",
        description: "Quick rejuvenating service to refresh tired eyes — reduces puffiness, lightens dark circles.",
        items: [
          { name: "Flash Eye Treatment", tier: "curated", price: 1500 },
        ],
      },
      {
        title: "Facial",
        description: "Address different skin types and concerns. Each service rejuvenates, nourishes, and restores your natural glow.",
        items: [
          { name: "Chocolate Revival Facial", description: "Pure cocoa, antioxidant nourishment. Hydration through glycerine.", tier: "essential", price: 1350 },
          { name: "Deep Cleansing Treatment", description: "Deeply cleanses and clears clogged pores. Natural clay draws out impurities.", tier: "essential", price: 1900 },
          { name: "Sensi Calm Facial", description: "Ideal for delicate or sensitive skin. Soothes minor irritations and redness.", tier: "essential", price: 2100 },
          { name: "Goodbye Tan Facial", description: "Lemon and green tea for brightening. Mild AHAs enhance complexion.", tier: "essential", price: 2200 },
          { name: "Fruit Facial", description: "Natural fruit extracts nourish, leaving skin toned, healthy, and radiant.", tier: "essential", price: 2200 },
          { name: "O3 Whitening Facial", description: "Targets dullness and uneven skin tone, gently lightening and revitalizing.", tier: "essential", price: 2800 },
          { name: "AINÓ Insta Glow Facial", description: "Quick yet effective — cleanses, exfoliates, and hydrates for a luminous glow.", tier: "curated", price: 3200 },
          { name: "AINÓ Intense Hyderating Facial", description: "Deeply nourishing — replenishes moisture, soothes dryness, restores elasticity.", tier: "curated", price: 3500 },
          { name: "AINÓ Brilliance White Illuminate Facial", description: "Targets dullness and uneven tone for luminous brilliance.", tier: "curated", price: 3700 },
          { name: "AINÓ Youth Infinity Sculpting Facial", description: "Advanced treatment that firms and sculpts skin, targeting fine lines.", tier: "curated", price: 4200 },
          { name: "Korean Facial", description: "Multi-step treatment to deeply cleanse, exfoliate, and hydrate your skin.", tier: "curated", price: 4500 },
          { name: "O3 Bridal Glow Facial", description: "Radiant, picture-perfect complexion. Ideal for brides-to-be.", tier: "luxury", price: 4600 },
          { name: "O3 Diamond Facial", description: "Exfoliates, brightens, and deeply nourishes for a sparkling diamond-like glow.", tier: "luxury", price: 5200 },
          { name: "AINÓ Luminance 3+ Ritual", description: "Comprehensive treatment combining cleansing, exfoliation, and hydration.", tier: "luxury", price: 7150 },
        ],
      },
    ],
  },
  {
    id: "hands-feet",
    tag: "Hands & Feet",
    label: "Hands & Feet",
    subCategories: [
      {
        title: "Hands",
        description: "Beauty rituals to keep your hands looking and feeling soft and supple.",
        items: [
          { name: "Regular Manicure", description: "Nail shaping, cuticle care, and smooth finish for well-groomed nails.", tier: "essential", price: 500 },
          { name: "Aroma Next Manicure", description: "Classic treatment with aromatic essential oils.", tier: "essential", price: 900 },
          { name: "Coffee Break Manicure", description: "Rich coffee aroma refreshes and rejuvenates your senses.", tier: "curated", price: 1050 },
          { name: "White Tea Vitality Manicure", description: "White tea antioxidants revitalize hands — brighter, smoother, rejuvenated.", tier: "curated", price: 1300 },
          { name: "Chocolate Manicure", description: "Exfoliating dark chocolate ritual nourishes and softens hands.", tier: "curated", price: 1300 },
          { name: "AINÓ Signature Hands Ritual", description: "Luxurious treatment exfoliates, nourishes, and hydrates for radiant hands.", tier: "luxury", price: 1600 },
          { name: "Cappuccino Hand Spa", description: "Coffee goodness exfoliates, nourishes, and hydrates your skin.", tier: "luxury", price: 1600 },
        ],
      },
      {
        title: "Feet",
        description: "A good pedicure works on your sole as well as your soul.",
        items: [
          { name: "Regular Pedicure", description: "Nail shaping, cuticle care, and smooth polish finish.", tier: "essential", price: 650 },
          { name: "Aroma Next Pedicure", description: "Soothing essential oils nourish feet and soften rough skin.", tier: "essential", price: 950 },
        ],
      },
      {
        title: "Nails",
        items: [
          { name: "Change of Polish", tier: "essential", price: 130 },
          { name: "Cut, File & Polish", tier: "essential", price: 210 },
          { name: "Upgrade to Gel Polish", description: "Long-lasting, glossy nails designed for strength and shine.", tier: "curated", price: 700 },
          { name: "Gel Application & Removal", tier: "curated", price: 1600 },
          { name: "Gel Removal", tier: "essential", price: 650 },
        ],
      },
      {
        title: "Nail Art",
        description: "From subtle designs to bold patterns — personalized looks that stand out.",
        items: [
          { name: "Upgrade to Nail Art", tier: "curated", price: 450 },
          { name: "Creative Nail Art", description: "Trendsetter glam with stunning nail art.", tier: "curated", price: 760 },
          { name: "Creative Nail Art - Per Tip", tier: "curated", price: 80 },
          { name: "Advanced Nail Art", description: "Bespoke artistic work with mimic jewels, beads, crystals, and jewelry flakes.", tier: "luxury", price: 1000 },
          { name: "Advanced Nail Art - Per Tip", tier: "luxury", price: 100 },
        ],
      },
      {
        title: "Nail Extensions",
        items: [
          { name: "Application of Fake Nails - Per Tip", tier: "luxury", price: 80 },
          { name: "Application of Fake Nails", tier: "luxury", price: 600 },
          { name: "Natural - Per Tip", tier: "luxury", price: 400 },
          { name: "Natural - Removal", tier: "luxury", price: 900 },
          { name: "Natural - Refill", tier: "luxury", price: 1300 },
          { name: "Overlays", tier: "luxury", price: 2200 },
          { name: "Natural - Full Set", tier: "luxury", price: 3200 },
        ],
      },
    ],
  },
  {
    id: "bridal",
    tag: "Bridal",
    label: "Bridal Services",
    subCategories: [
      {
        title: "Wedding Makeup",
        description: "Includes Upstyle - Premium + Saree Draping + Nail Enamel",
        items: [
          { name: "Classic Crème", tier: "essential", price: 8500 },
          {
            name: "Liquid Lustre",
            tier: "curated",
            variants: [
              { label: "Artist", price: 12000 },
              { label: "Senior Artist", price: 15500 },
              { label: "Bridal Expert", price: 20000 },
            ],
          },
          {
            name: "Ultimate Airbrush",
            tier: "curated",
            variants: [
              { label: "Senior Artist", price: 18000 },
              { label: "Bridal Expert", price: 22000 },
            ],
          },
          {
            name: "High Definition Airbrush",
            tier: "luxury",
            variants: [
              { label: "Senior Artist", price: 24000 },
              { label: "Bridal Expert", price: 27000 },
            ],
          },
          { name: "AINÓ Premium Make-up", tier: "luxury", price: 31000 },
          { name: "AINÓ Designer Make-up", tier: "luxury", price: 41000 },
        ],
      },
      {
        title: "Bridal Occasion Makeup",
        description: "Engagement / Sagan / Mehndi / Cocktail — Includes Upstyle - Premium + Saree Draping + Nail Enamel",
        items: [
          { name: "Classic Crème", tier: "essential", price: 7200 },
          {
            name: "Liquid Lustre",
            tier: "curated",
            variants: [
              { label: "Artist", price: 8800 },
              { label: "Senior Artist", price: 11800 },
              { label: "Bridal Expert", price: 15800 },
            ],
          },
          {
            name: "Ultimate Airbrush",
            tier: "curated",
            variants: [
              { label: "Senior Artist", price: 15500 },
              { label: "Bridal Expert", price: 18500 },
            ],
          },
          { name: "High Definition Airbrush", tier: "luxury", price: 21500 },
          { name: "AINÓ Premium Make-up", tier: "luxury", price: 28000 },
          { name: "AINÓ Designer Make-up", tier: "luxury", price: 36000 },
        ],
      },
      {
        title: "Everyday Makeup",
        items: [
          { name: "Classy Corporate AINÓ Grooming Makeup", description: "Make the right impression with makeup perfect for an important day at work. Subtle and effortless corporate look. Lakme Absolute Makeup.", tier: "essential", price: 1800 },
        ],
      },
      {
        title: "Eye Zone",
        description: "Your eyes are your best feature — these looks keep your eye makeup game strong.",
        items: [
          {
            name: "Fab Lash - Single Lashes",
            description: "Add drama to your outfit with artful application of false lashes complemented with eyebrow grooming.",
            tier: "curated",
            variants: [
              { label: "Artist", price: 1500 },
              { label: "Senior Artist / Bridal Expert", price: 1500 },
            ],
          },
          {
            name: "Fab Lash - Full Lashes",
            tier: "curated",
            variants: [
              { label: "Artist", price: 2000 },
              { label: "Senior Artist / Bridal Expert", price: 2000 },
            ],
          },
          {
            name: "Mesmeri-Eyes",
            description: "Highlight your best feature to ensure your eyes do all the talking.",
            tier: "curated",
            variants: [
              { label: "Artist", price: 1500 },
              { label: "Senior Artist / Bridal Expert", price: 2000 },
            ],
          },
        ],
      },
      {
        title: "Complete Your Looks - Hair Do's",
        items: [
          { name: "Elegant", tier: "luxury", price: 4400 },
          { name: "Party", tier: "curated", price: 2650 },
          { name: "Formal / Informal", tier: "curated", price: 1500 },
          { name: "Braids", tier: "essential", price: 700 },
        ],
      },
      {
        title: "Complete Your Looks - Saree Drape",
        items: [
          { name: "Classic Saree Drape", tier: "essential", price: 450 },
          { name: "Specialize Saree Drape", tier: "curated", price: 850 },
        ],
      },
      {
        title: "Pre-Bridal Packages",
        items: [
          {
            name: "Pre-Bridal Express 1",
            description: "Bridal Consultation, Hair Cut (Sr. Stylist), Insta Care Spa (Upto Mid Back), Flavored Wax (Full Arms & Legs), Peel Off Waxing (Under Arm), Threading (Eyebrow), Detan (Midriff, Full Back, Front), Aroma Next Manicure & Pedicure.",
            tier: "curated",
            price: 10300,
          },
          {
            name: "Pre-Bridal Express 2",
            description: "Bridal Consultation, Hair Cut (Sr. Stylist), Top Up Health Boost, Destress Spa (Upto Mid Back), AINÓ Brilliance, AINÓ Algae Masque, Mojito Wax (Full Arms & Legs), Intimate Waxing, Underarms Sensi Brightening, Threading, Detan, AINÓ Signature Hand & Feet Ritual.",
            tier: "luxury",
            price: 13300,
          },
        ],
      },
    ],
  },
];

export const tierLabels: Record<ServiceTier, string> = {
  essential: "Pure Essential",
  curated: "Curated Services",
  luxury: "Luxury Experience",
};

export const tierColors: Record<ServiceTier, string> = {
  essential: "text-blue-400",
  curated: "text-primary",
  luxury: "text-amber-400",
};
