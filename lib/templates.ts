import { BusinessType, TemplateProfile } from "@/lib/types";

export const TEMPLATE_LIBRARY: Record<BusinessType, TemplateProfile[]> = {
  restaurant: [
    {
      id: "restaurant-modern",
      templateName: "Modern Bistro",
      businessType: "restaurant",
      industryLabel: "Restaurant",
      siteName: "Urban Spoon",
      badge: "Restaurant Suite",
      headline: "A premium dining experience, beautifully online.",
      description: "Turn menu visits into bookings with cinematic food visuals, chef stories, and seamless reservations.",
      ctaText: "Reserve a Table",
      note: "Chef-crafted flavors with seasonal ingredients and intimate ambiance.",
      announcement: "Tasting Menu Week: Friday to Sunday",
      socialProof: "4.8 stars from 1,200+ diners",
      contactEmail: "hello@urbanspoon.com",
      phone: "+1 (415) 555-0189",
      address: "219 Market Street, San Francisco, CA",
      heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [
        { id: "m1", name: "Truffle Pasta", price: "$24", description: "House-made tagliatelle, truffle cream, aged parmesan." },
        { id: "m2", name: "Seared Salmon", price: "$29", description: "Citrus glaze, asparagus, roasted baby potatoes." },
        { id: "m3", name: "Chocolate Torte", price: "$12", description: "Dark cocoa torte with vanilla bean cream." }
      ],
      collectionItems: [],
      primaryColor: "#D4662F",
      secondaryColor: "#F7C07A",
      accentColor: "#2C3B2A",
      fontTheme: "editorial",
      heroLayout: "split",
      cardStyle: "glass",
      showGallery: true,
      showTestimonials: true,
      features: ["Menu & combos", "Reservation widget", "Delivery zones", "Chef highlights", "Reviews section"]
    },
    {
      id: "restaurant-minimal",
      templateName: "Minimal Cafe",
      businessType: "restaurant",
      industryLabel: "Restaurant",
      siteName: "Beanline Cafe",
      badge: "Cafe Express",
      headline: "Designed for neighborhood cafes that move fast.",
      description: "Promote daily specials, pre-order pickup, and community events from a clean, modern website.",
      ctaText: "Order Ahead",
      note: "Third-wave coffee, all-day brunch, and local bakery collaborations.",
      announcement: "Happy Hour 4PM to 6PM",
      socialProof: "Featured in City Food Guide",
      contactEmail: "contact@beanline.com",
      phone: "+1 (646) 555-0122",
      address: "55 Hudson Ave, Brooklyn, NY",
      heroImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1513267048331-5611cad62e41?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1461988625982-7e46a099bf4f?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [
        { id: "m1", name: "Cold Brew", price: "$6", description: "18-hour brew with caramel notes." },
        { id: "m2", name: "Avocado Toast", price: "$11", description: "Sourdough, avocado mash, chili flakes, lemon." },
        { id: "m3", name: "Blueberry Muffin", price: "$5", description: "Fresh-baked daily with lemon glaze." }
      ],
      collectionItems: [],
      primaryColor: "#80573F",
      secondaryColor: "#E4C9A8",
      accentColor: "#1F2A30",
      fontTheme: "modern",
      heroLayout: "centered",
      cardStyle: "soft",
      showGallery: true,
      showTestimonials: false,
      features: ["Daily specials", "Pre-order pickup", "Map embed", "Customer testimonials", "Loyalty program"]
    }
  ],
  retail: [
    {
      id: "retail-bold",
      templateName: "Bold Commerce",
      businessType: "retail",
      industryLabel: "Retail Store",
      siteName: "Northlane Outfitters",
      badge: "Retail Commerce",
      headline: "Turn your store into a premium online brand destination.",
      description: "Showcase hero products, collection drops, and smart in-store pickup for higher conversion.",
      ctaText: "Explore Collections",
      note: "Performance outerwear with modern cuts and utility-first details.",
      announcement: "New Drop: Winter Capsule Collection",
      socialProof: "Trusted by 20K+ repeat customers",
      contactEmail: "support@northlane.com",
      phone: "+1 (512) 555-0138",
      address: "108 King Street, Austin, TX",
      heroImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [
        {
          id: "c1",
          name: "Storm Jacket",
          price: "$129",
          image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: "c2",
          name: "Trail Boots",
          price: "$149",
          image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: "c3",
          name: "Explorer Bag",
          price: "$89",
          image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80"
        }
      ],
      primaryColor: "#0F5D72",
      secondaryColor: "#80C6D6",
      accentColor: "#102A43",
      fontTheme: "modern",
      heroLayout: "split",
      cardStyle: "outline",
      showGallery: true,
      showTestimonials: true,
      features: ["Product grid", "Promotion strips", "Store locator", "Inventory badge", "WhatsApp CTA"]
    },
    {
      id: "retail-lux",
      templateName: "Luxury Boutique",
      businessType: "retail",
      industryLabel: "Retail Store",
      siteName: "Aurum Goods",
      badge: "Premium Retail",
      headline: "A visual-first storefront for curated luxury shopping.",
      description: "Highlight signature collections, concierge sessions, and private launches in an elegant website format.",
      ctaText: "Explore Collections",
      note: "Limited-edition accessories sourced from independent designers.",
      announcement: "Private Preview: Members Only This Weekend",
      socialProof: "As seen in Modern Retail Journal",
      contactEmail: "concierge@aurumgoods.com",
      phone: "+1 (310) 555-0115",
      address: "72 Melrose Ave, Los Angeles, CA",
      heroImage: "https://images.unsplash.com/photo-1481437156560-3205f6a55735?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1495121605193-b116b5b9c5fe?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [
        {
          id: "c1",
          name: "Silk Evening Dress",
          price: "$220",
          image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: "c2",
          name: "Signature Handbag",
          price: "$180",
          image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80"
        },
        {
          id: "c3",
          name: "Diamond Heel",
          price: "$260",
          image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80"
        }
      ],
      primaryColor: "#1B2D3A",
      secondaryColor: "#D0E0EA",
      accentColor: "#7E5F3B",
      fontTheme: "elegant",
      heroLayout: "centered",
      cardStyle: "glass",
      showGallery: true,
      showTestimonials: true,
      features: ["Curated collections", "Event banners", "Gift card section", "VIP signup", "Store appointments"]
    }
  ],
  realestate: [
    {
      id: "realestate-premium",
      templateName: "Premium Realty",
      businessType: "realestate",
      industryLabel: "Real Estate",
      siteName: "Summit Realty Group",
      badge: "Property Showcase",
      headline: "Sell trust first, homes second.",
      description: "Showcase high-end listings with cinematic visuals, local market insights, and lead-first calls to action.",
      ctaText: "View Listings",
      note: "Advisory-led real estate for buyers, sellers, and investors.",
      announcement: "Open House Weekend Across 12 Properties",
      socialProof: "$180M+ in properties closed",
      contactEmail: "agents@summitrealty.com",
      phone: "+1 (212) 555-0141",
      address: "640 Madison Ave, New York, NY",
      heroImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [],
      primaryColor: "#2E4B68",
      secondaryColor: "#A8BED3",
      accentColor: "#1D2633",
      fontTheme: "elegant",
      heroLayout: "split",
      cardStyle: "outline",
      showGallery: true,
      showTestimonials: true,
      features: ["Listing cards", "Map sections", "Lead forms", "Open house events", "Agent profiles"]
    },
    {
      id: "realestate-local",
      templateName: "Local Property Hub",
      businessType: "realestate",
      industryLabel: "Real Estate",
      siteName: "Harbor Homes",
      badge: "Neighborhood Focus",
      headline: "Local market expertise presented in a premium way.",
      description: "Help buyers find the right neighborhood with school data, recent sales, and agent video highlights.",
      ctaText: "Book a Consultation",
      note: "A community-first team helping families move with confidence.",
      announcement: "Weekly Market Report Now Available",
      socialProof: "500+ successful relocations",
      contactEmail: "team@harborhomes.com",
      phone: "+1 (206) 555-0170",
      address: "411 Pine Street, Seattle, WA",
      heroImage: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [],
      primaryColor: "#355A52",
      secondaryColor: "#B2D6CB",
      accentColor: "#21323B",
      fontTheme: "modern",
      heroLayout: "centered",
      cardStyle: "soft",
      showGallery: true,
      showTestimonials: false,
      features: ["Neighborhood guides", "School data", "Recent sales", "Lead booking", "Agent intro videos"]
    }
  ],
  salon: [
    {
      id: "salon-soft",
      templateName: "Soft Wellness",
      businessType: "salon",
      industryLabel: "Salon & Wellness",
      siteName: "Bloom Studio",
      badge: "Service Booking",
      headline: "Your signature beauty brand, online in minutes.",
      description: "Promote services, stylists, and recurring memberships with a polished and conversion-ready website.",
      ctaText: "Book Appointment",
      note: "Color specialists and wellness-forward beauty treatments.",
      announcement: "New Client Offer: 20% Off First Session",
      socialProof: "Top-rated studio in Downtown Miami",
      contactEmail: "bookings@bloomstudio.com",
      phone: "+1 (305) 555-0103",
      address: "89 Coral Way, Miami, FL",
      heroImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [],
      primaryColor: "#8A4B6D",
      secondaryColor: "#E6B8D2",
      accentColor: "#39304A",
      fontTheme: "elegant",
      heroLayout: "split",
      cardStyle: "glass",
      showGallery: true,
      showTestimonials: true,
      features: ["Service catalog", "Stylist pages", "Booking calendar", "Membership offers", "Gallery"]
    },
    {
      id: "salon-vibrant",
      templateName: "Vibrant Beauty",
      businessType: "salon",
      industryLabel: "Salon & Wellness",
      siteName: "Glow District",
      badge: "Beauty Growth",
      headline: "A high-energy digital presence for high-performing salons.",
      description: "Drive bookings with dynamic visuals, package highlights, and social-first content blocks.",
      ctaText: "See Packages",
      note: "Trend-led cuts, color, and bridal styling by a specialist team.",
      announcement: "Weekend Bridal Slots Filling Fast",
      socialProof: "10K+ social followers and counting",
      contactEmail: "hello@glowdistrict.com",
      phone: "+1 (702) 555-0166",
      address: "120 Fremont St, Las Vegas, NV",
      heroImage: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80"
      ],
      menuItems: [],
      collectionItems: [],
      primaryColor: "#B13F63",
      secondaryColor: "#F2B7C6",
      accentColor: "#24203B",
      fontTheme: "editorial",
      heroLayout: "centered",
      cardStyle: "outline",
      showGallery: true,
      showTestimonials: true,
      features: ["Package pricing", "Before/after gallery", "Realtime booking", "Product upsell", "Instagram feed"]
    }
  ]
};

export const DEFAULT_TEMPLATE = TEMPLATE_LIBRARY.restaurant[0];

export const getTemplatesForBusiness = (businessType: BusinessType): TemplateProfile[] => TEMPLATE_LIBRARY[businessType];

export const getTemplate = (businessType: BusinessType, templateId: string): TemplateProfile => {
  const templates = TEMPLATE_LIBRARY[businessType];
  return templates.find((template) => template.id === templateId) ?? templates[0];
};
