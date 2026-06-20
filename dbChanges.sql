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

// --- Services ---
// Collection: services

db.services.insertMany([
  { title: "Web Design & Development", desc: "Custom websites engineered to rank, convert, and scale from day one.", features: ["Custom UI/UX design", "Mobile-first & lightning fast", "SEO-ready architecture"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 8l3 3-3 3"/><path d="M13 14h4"/></svg>`, sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "E-commerce Development", desc: "High-converting online stores built to sell 24/7 without limits.", features: ["Shopify & WooCommerce builds", "Secure payment integration", "Inventory & order management"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>`, sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "SEO & AEO", desc: "Rank on Google and get cited by ChatGPT, Claude & Gemini.", features: ["Technical SEO audit & fixes", "AI answer optimisation (AEO)", "Monthly performance reports"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>`, sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "Paid Advertising", desc: "ROI-driven Google & Meta campaigns that deliver qualified leads daily.", features: ["Google Ads management", "Meta (Instagram / Facebook) Ads", "A/B testing & optimisation"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`, sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "AI Chatbots & Systems", desc: "Intelligent automation that works for your business around the clock.", features: ["Custom AI chatbots", "CRM & management systems", "Workflow automation"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>`, sort_order: 5, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "Social Media Marketing", desc: "Content strategy & community building that turns followers into paying clients.", features: ["Content creation & strategy", "Instagram, Facebook & LinkedIn", "Analytics & growth reports"], icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`, sort_order: 6, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() }
]);

// --- Process Steps ---
// Collection: processsteps

db.processsteps.insertMany([
  { title: "Discovery", subtitle: "We listen before we build.", desc: "We start by deeply understanding your business, your audience, and the competitive landscape. Through focused discovery sessions we map your current digital presence, identify growth gaps, and define what success looks like for you.", extra_desc: "Nothing is assumed. Every campaign, every page, every decision is rooted in verified data and real market insight — not best guesses.", tags: ["Business Audit", "Audience Research", "Competitor Analysis"], img: "/images/icons/1.webp", sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "Strategy", subtitle: "Your custom digital roadmap.", desc: "Based on what we learn, we craft a precise roadmap aligned to your goals — right channels, right message, right timeline. From channel selection and budget allocation to KPI setting, every element is built to maximise ROI.", extra_desc: "You get a clear, actionable plan with milestones you can hold us to — not a generic template that could belong to any business.", tags: ["Goal Mapping", "Channel Strategy", "Budget Planning"], img: "/images/icons/2.webp", sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "Build", subtitle: "Crafted with precision.", desc: "Our team designs and builds your digital assets — fast, pixel-perfect, and performance-first. Every decision prioritises conversion, every line of code is optimised for speed, and every page is built to rank on Google from day one.", extra_desc: "Whether it's a full website, a landing page, or a campaign set — we build it to represent your brand at its absolute best.", tags: ["UI / UX Design", "Performance Dev", "SEO Architecture"], img: "/images/icons/3.webp", sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { title: "Launch & Grow", subtitle: "We don't just ship — we scale.", desc: "After launch we monitor results in real time, run continuous optimisations, and make data-driven improvements every month. You receive clear, honest performance reports with forward-looking next steps.", extra_desc: "The best digital results compound — and we're with you every step of the way to make sure they do, month after month.", tags: ["Live Monitoring", "Monthly Reports", "Continuous Growth"], img: "/images/icons/4.webp", sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() }
]);

// --- Tech Stack ---
// Collection: techitems

db.techitems.insertMany([
  { name: "HTML5",         icon: "https://cdn.simpleicons.org/html5/ffffff",       row: 1, sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "CSS3",          icon: "https://cdn.simpleicons.org/css3/ffffff",        row: 1, sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "JavaScript",    icon: "https://cdn.simpleicons.org/javascript/ffffff",  row: 1, sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "React",         icon: "https://cdn.simpleicons.org/react/ffffff",       row: 1, sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Next.js",       icon: "https://cdn.simpleicons.org/nextdotjs/ffffff",   row: 1, sort_order: 5, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Tailwind CSS",  icon: "https://cdn.simpleicons.org/tailwindcss/ffffff", row: 1, sort_order: 6, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "TypeScript",    icon: "https://cdn.simpleicons.org/typescript/ffffff",  row: 1, sort_order: 7, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "WordPress",     icon: "https://cdn.simpleicons.org/wordpress/ffffff",   row: 2, sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Node.js",       icon: "https://cdn.simpleicons.org/nodedotjs/ffffff",   row: 2, sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "AI / OpenAI",   icon: "https://cdn.simpleicons.org/openai/ffffff",      row: 2, sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Shopify",       icon: "https://cdn.simpleicons.org/shopify/ffffff",     row: 2, sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "SEO",           icon: "https://cdn.simpleicons.org/semrush/ffffff",     row: 2, sort_order: 5, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "WooCommerce",   icon: "https://cdn.simpleicons.org/woocommerce/ffffff", row: 2, sort_order: 6, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Figma",         icon: "https://cdn.simpleicons.org/figma/ffffff",       row: 2, sort_order: 7, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() }
]);

// --- Client Logos ---
// Collection: clientlogos

db.clientlogos.insertMany([
  { name: "Baklol Store",         logo: "/images/client/1.webp", logo_height: 82,  sort_order: 1, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Shaadi Biodata Maker", logo: "/images/client/2.webp", logo_height: 104, sort_order: 2, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Dream Den Realty",     logo: "/images/client/3.webp", logo_height: 78,  sort_order: 3, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Cjp Member",          logo: "/images/client/4.webp", logo_height: 70,  sort_order: 4, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Rail One",             logo: "/images/client/5.webp", logo_height: 74,  sort_order: 5, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() },
  { name: "Kobra Store",          logo: "/images/client/6.webp", logo_height: 60,  sort_order: 6, is_active: true, is_deleted: false, createdAt: new Date(), updatedAt: new Date() }
]);
