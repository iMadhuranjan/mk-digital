// ============================================================
// MK Digital — MongoDB Seed Queries
// Run these in MongoDB Shell (mongosh) or MongoDB Compass
// ============================================================

// --- Testimonials ---
// Collection: testimonials
// Run: use your_database_name  (e.g. "test" or whatever is in your MONGODB_URI)

db.testimonials.insertMany([
  {
    quote: "MK Digital completely transformed our e-commerce. Revenue jumped 180% in the first 90 days. Their work is beyond anything we imagined possible.",
    name: "Raj Sharma",
    role: "CEO, FashionHub India",
    photo: "https://i.pravatar.cc/800?img=11",
    accent: "#f97316",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    quote: "From page 5 to position 1 on Google for every keyword in just 3 months. The SEO strategy they built is unlike anything we have experienced before.",
    name: "Priya Kapoor",
    role: "Director, MediCare Clinic",
    photo: "https://i.pravatar.cc/800?img=47",
    accent: "#fb923c",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    quote: "Our Shopify redesign delivered 220% more revenue in two months. Best investment we have ever made — without a single doubt.",
    name: "David Chen",
    role: "Owner, StyleBox",
    photo: "https://i.pravatar.cc/800?img=15",
    accent: "#f97316",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    quote: "Delivered ahead of schedule and exceeded every expectation. Our conversion rate doubled in the first two weeks. Truly an exceptional team.",
    name: "Emma Thompson",
    role: "Managing Director, LuxeConsult",
    photo: "https://i.pravatar.cc/800?img=45",
    accent: "#fb923c",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    quote: "They understood our brand vision from the very first call and built exactly what we imagined — then made it even better.",
    name: "Sarah Williams",
    role: "CMO, ExportBridge Global",
    photo: "https://i.pravatar.cc/800?img=38",
    accent: "#f97316",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    quote: "Our platform has been flawless since launch. Professional, talented, and genuinely invested in your success as a business.",
    name: "Neha Singh",
    role: "CEO, PropertyKing",
    photo: "https://i.pravatar.cc/800?img=51",
    accent: "#fb923c",
    is_active: true,
    is_deleted: false,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);

// --- FAQs ---
// Collection: faqs

db.faqs.insertMany([
  { question: "What services does MK Digital offer?", answer: "We specialize in web design & development, Shopify e-commerce, SEO & digital marketing, brand identity, and AI-powered solutions — everything your business needs to grow online, under one roof.", sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "How long does a typical project take?", answer: "A standard website takes 2–4 weeks. Complex e-commerce or custom platforms typically take 4–8 weeks. We always provide a clear timeline upfront — no surprises, ever.", sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "What does MK Digital charge for a website?", answer: "Our projects start from ₹25,000 for simple websites and scale with complexity. We offer flexible payment plans and 100% transparent pricing — zero hidden fees, guaranteed.", sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "Do you work with international clients?", answer: "Absolutely. We work with clients across India, UAE, UK, USA, and beyond. All communication and delivery is handled seamlessly online — no disruption to quality or timelines.", sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "Can you redesign my existing website?", answer: "Yes. We regularly take over existing websites, audit what's hurting conversions, and rebuild them to load faster and perform better — from day one.", sort_order: 5, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "Do you provide support after launch?", answer: "Every project includes a 30-day post-launch support window. We also offer monthly retainer packages for ongoing updates, SEO, and performance monitoring.", sort_order: 6, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "How do I get started with MK Digital?", answer: "Reach out via our contact form or WhatsApp. We'll schedule a free discovery call, understand your goals, and deliver a custom proposal within 24 hours.", sort_order: 7, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { question: "What sets MK Digital apart from other agencies?", answer: "We blend deep technical skill with genuine business understanding. Every project is custom-built — no templates, no shortcuts. Our success is measured by your results.", sort_order: 8, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() }
]);
