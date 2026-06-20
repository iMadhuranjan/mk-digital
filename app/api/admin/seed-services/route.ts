import { NextResponse } from "next/server";
import { dbConnect } from "@/src/libs/dbConnect";
import { ServicePage } from "@/src/admin/models/ServicePage";
import { getAuthenticatedAdmin } from "@/src/admin/lib/adminAuth";

const SERVICES = [
  /* ─────────────────────────────────────────────────────────
     1. Web Design & Development
  ───────────────────────────────────────────────────────── */
  {
    slug: "web-design-development",
    is_published: true,
    sort_order: 1,
    hero_badge: "Premium Web Design",
    hero_heading: "Websites That Convert Visitors Into Clients",
    hero_subtext: "We design and develop fast, stunning, and fully custom websites that work 24/7 to grow your business — built for performance, SEO, and conversions from day one.",
    hero_cta_label: "Get a Free Quote",
    about_heading: "About Our Web Design & Development Service",
    about_body: "Your website is your most powerful sales tool. We create custom-designed websites that don't just look great — they're built to convert visitors into paying customers. From small business sites to complex web applications, every project is crafted with a focus on speed, mobile responsiveness, and search engine visibility. We work closely with you at every stage: discovery, wireframing, design, development, and launch — with full support after go-live.",
    features: [
      { icon: "", title: "Custom Design", description: "100% unique design tailored to your brand — no templates, no shortcuts. Built to stand out in your industry." },
      { icon: "", title: "Mobile Responsive", description: "Pixel-perfect on every device — phones, tablets, and desktops. Over 70% of traffic is mobile." },
      { icon: "", title: "Fast Loading", description: "Optimised for Core Web Vitals. Sub-2 second load times to reduce bounce rates and rank higher on Google." },
      { icon: "", title: "SEO Ready", description: "Built with clean semantic code, proper meta structure, schema markup, and sitemap — ready for Google from day one." },
      { icon: "", title: "CMS Integration", description: "Easy-to-use admin panel so you can update content, blogs, and pages yourself without touching code." },
      { icon: "", title: "Post-Launch Support", description: "30 days of free support after launch. Ongoing maintenance packages available to keep your site secure and updated." },
    ],
    process_heading: "How We Build Your Website",
    process_steps: [
      { title: "Discovery & Strategy", description: "We start with a deep-dive into your business, target audience, competitors, and goals. This shapes every design and technical decision." },
      { title: "Wireframes & Design", description: "We present high-fidelity mockups for your approval before writing a single line of code. You see exactly what you're getting." },
      { title: "Development", description: "Our developers build your site with clean, scalable code — optimised for speed, accessibility, and search engines." },
      { title: "Testing & QA", description: "Rigorous cross-browser and cross-device testing before launch. We check every form, link, and pixel." },
      { title: "Launch", description: "We handle deployment, domain setup, SSL, and go-live. Your site is live with zero downtime." },
      { title: "Ongoing Support", description: "Post-launch monitoring, bug fixes, content updates, and performance reports to keep your site growing." },
    ],
    pricing_heading: "Website Packages",
    pricing_tiers: [
      {
        name: "Starter",
        is_recommended: false,
        old_price: "₹35,000",
        price: "₹25,000",
        price_note: "one-time",
        cta_label: "Get Started",
        features: ["Up to 5 pages", "Custom design", "Mobile responsive", "Contact form", "Basic SEO setup", "1 month free support"],
      },
      {
        name: "Growth",
        is_recommended: true,
        old_price: "₹80,000",
        price: "₹55,000",
        price_note: "one-time",
        cta_label: "Get This Package",
        features: ["Up to 12 pages", "Custom design + animations", "CMS (blog + pages)", "Advanced SEO setup", "Google Analytics setup", "Speed optimisation", "3 months free support"],
      },
      {
        name: "Enterprise",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["Unlimited pages", "Custom web application", "API & third-party integrations", "E-commerce ready", "Full SEO + Content strategy", "Priority support & SLA"],
      },
    ],
    faqs: [
      { question: "How long does it take to build a website?", answer: "A typical 5–10 page website takes 3–4 weeks. Larger projects with custom features may take 6–10 weeks. We'll give you a clear timeline before we start." },
      { question: "Do I own the website after it's built?", answer: "Yes — 100%. You own all the code, design files, and content. We hand everything over at project completion." },
      { question: "Will I be able to update the site myself?", answer: "Absolutely. Every website comes with a CMS so you can update text, images, blog posts, and pages without any technical knowledge." },
      { question: "Is SEO included?", answer: "Basic on-page SEO (meta titles, descriptions, schema markup, sitemap) is included in all packages. For ongoing SEO campaigns, check out our SEO service." },
      { question: "What if I need changes after launch?", answer: "Minor revisions are included in your support period. After that, we offer affordable maintenance packages or hourly rates." },
    ],
    meta_title: "Web Design & Development Services in India | MK Digital",
    meta_description: "Custom web design and development services that convert visitors into clients. Fast, mobile-first, SEO-ready websites built for Indian businesses.",
  },

  /* ─────────────────────────────────────────────────────────
     2. E-commerce Solutions
  ───────────────────────────────────────────────────────── */
  {
    slug: "ecommerce-solutions",
    is_published: true,
    sort_order: 2,
    hero_badge: "E-commerce Experts",
    hero_heading: "Online Stores That Sell Around the Clock",
    hero_subtext: "We build high-converting e-commerce stores on Shopify, WooCommerce, or custom platforms — with seamless payment gateways, inventory management, and a shopping experience your customers will love.",
    hero_cta_label: "Build My Store",
    about_heading: "About Our E-commerce Development Service",
    about_body: "Selling online is the biggest opportunity for Indian businesses right now — but most online stores lose sales due to poor design, slow loading, or a confusing checkout process. We build e-commerce stores that are designed to sell: fast, mobile-friendly, easy to manage, and optimised for conversions at every step. Whether you're launching your first store or migrating from an old platform, we handle everything end-to-end.",
    features: [
      { icon: "", title: "Custom Store Design", description: "A branded, professional storefront that builds trust and drives sales — not a generic template." },
      { icon: "", title: "Payment Gateway Integration", description: "Razorpay, Stripe, PayPal, UPI, COD — all major Indian and international payment methods integrated." },
      { icon: "", title: "Product Management", description: "Easy-to-use admin to add, edit, and organise thousands of products, variants, and categories." },
      { icon: "", title: "Mobile Commerce", description: "60%+ of online shopping happens on mobile. Your store is optimised for a seamless mobile buying experience." },
      { icon: "", title: "Order & Inventory Management", description: "Real-time inventory tracking, automated low-stock alerts, and a clean order management dashboard." },
      { icon: "", title: "Conversion Optimisation", description: "Abandoned cart recovery, discount codes, reviews, upsells — every feature designed to increase your revenue." },
    ],
    process_heading: "How We Launch Your Store",
    process_steps: [
      { title: "Business & Product Audit", description: "We understand your products, target customers, competitors, and business model before designing anything." },
      { title: "Store Design & UX", description: "We design every page — homepage, product pages, cart, checkout — with conversions as the primary goal." },
      { title: "Development & Integration", description: "We build the store and connect all your tools: payments, shipping, analytics, WhatsApp, email marketing." },
      { title: "Product Upload & Testing", description: "We help upload your products and run full end-to-end testing of the buying journey before launch." },
      { title: "Launch & Training", description: "We go live and give you a full walkthrough so you can manage your store confidently from day one." },
    ],
    pricing_heading: "E-commerce Store Packages",
    pricing_tiers: [
      {
        name: "Starter Store",
        is_recommended: false,
        old_price: "₹45,000",
        price: "₹30,000",
        price_note: "one-time",
        cta_label: "Get Started",
        features: ["Up to 50 products", "Custom storefront design", "Payment gateway setup", "Mobile responsive", "Basic SEO", "1 month support"],
      },
      {
        name: "Growth Store",
        is_recommended: true,
        old_price: "₹1,20,000",
        price: "₹75,000",
        price_note: "one-time",
        cta_label: "Build My Store",
        features: ["Unlimited products", "Advanced custom design", "Multi-payment gateways", "Abandoned cart recovery", "Inventory management", "WhatsApp order alerts", "Analytics & reporting", "3 months support"],
      },
      {
        name: "Enterprise",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["Custom e-commerce platform", "ERP / CRM integration", "Multi-vendor marketplace", "Subscription & membership", "Dedicated project manager", "Priority support & SLA"],
      },
    ],
    faqs: [
      { question: "Which platform do you build on — Shopify or WooCommerce?", answer: "We work with both. Shopify is better for businesses that want low maintenance and fast setup. WooCommerce gives more flexibility and lower long-term costs. We'll recommend the best fit for you." },
      { question: "Can you migrate my existing store?", answer: "Yes — we migrate all your products, customer data, and order history from any existing platform with zero data loss." },
      { question: "How do customers pay on my store?", answer: "We integrate Razorpay, Stripe, PayPal, UPI, and Cash on Delivery. Indian customers can pay via UPI, net banking, cards, or wallets." },
      { question: "Do I need technical knowledge to manage the store?", answer: "Not at all. You get a simple admin panel to add products, manage orders, and track inventory — no coding required." },
      { question: "How long does it take to build an e-commerce store?", answer: "A standard store takes 4–6 weeks. Larger projects with custom integrations may take 8–12 weeks." },
    ],
    meta_title: "E-commerce Website Development Services | MK Digital India",
    meta_description: "Custom Shopify and WooCommerce store development with payment gateways, inventory management, and conversion-optimised design for Indian businesses.",
  },

  /* ─────────────────────────────────────────────────────────
     3. SEO & Content Marketing
  ───────────────────────────────────────────────────────── */
  {
    slug: "seo-content-marketing",
    is_published: true,
    sort_order: 3,
    hero_badge: "Organic Growth",
    hero_heading: "Rank Higher. Get Found. Grow Organically.",
    hero_subtext: "Data-driven SEO strategies that put your business at the top of Google — driving consistent, high-quality traffic without paying for every click.",
    hero_cta_label: "Get a Free SEO Audit",
    about_heading: "About Our SEO & Content Marketing Service",
    about_body: "SEO is the only marketing channel that compounds over time. While ads stop the moment you stop paying, organic rankings keep sending you traffic — for free. We build sustainable SEO strategies combining technical optimisation, high-quality content, and authoritative backlinks. Every action we take is transparent, reported monthly, and focused on one thing: growing your revenue, not just your rankings.",
    features: [
      { icon: "", title: "Technical SEO Audit", description: "Deep-dive into your site's health — fixing crawl errors, page speed issues, broken links, and indexation problems." },
      { icon: "", title: "Keyword Research", description: "Finding the exact search terms your customers use to find businesses like yours — and building a strategy around them." },
      { icon: "", title: "On-Page Optimisation", description: "Optimising every page's title, meta description, headings, internal links, and content for target keywords." },
      { icon: "", title: "Content Marketing", description: "Blog posts, landing pages, and guides that rank on Google and position you as the authority in your industry." },
      { icon: "", title: "Link Building", description: "Earning high-quality backlinks from reputable Indian and international websites to boost your domain authority." },
      { icon: "", title: "Monthly Reporting", description: "Clear, transparent reports every month — ranking positions, traffic, leads generated, and what we're doing next." },
    ],
    process_heading: "Our SEO Process",
    process_steps: [
      { title: "Free SEO Audit", description: "We analyse your current rankings, traffic, technical health, and competitors to identify the biggest growth opportunities." },
      { title: "Strategy & Keyword Mapping", description: "We build a 3–6 month keyword strategy targeting high-intent searches most likely to convert to leads and sales." },
      { title: "Technical Fixes", description: "We fix all technical issues holding your site back — speed, mobile, crawlability, and structured data." },
      { title: "Content Creation", description: "Our writers create SEO-optimised content that ranks and converts — blog posts, service pages, and landing pages." },
      { title: "Link Building", description: "Outreach to relevant websites, directories, and publications to earn authoritative backlinks in your niche." },
      { title: "Monitor, Report & Refine", description: "Monthly ranking reviews, traffic analysis, and strategy adjustments based on what's working." },
    ],
    pricing_heading: "SEO Packages",
    pricing_tiers: [
      {
        name: "Local SEO",
        is_recommended: false,
        old_price: "₹18,000/mo",
        price: "₹12,000",
        price_note: "per month",
        cta_label: "Get Started",
        features: ["Google Business Profile optimisation", "Local keyword targeting", "5 pages optimised per month", "2 blog posts per month", "Monthly ranking report", "Basic link building"],
      },
      {
        name: "Growth SEO",
        is_recommended: true,
        old_price: "₹40,000/mo",
        price: "₹25,000",
        price_note: "per month",
        cta_label: "Start Growing",
        features: ["Full technical SEO audit", "15 pages optimised per month", "4 blog posts per month", "Aggressive link building", "Competitor gap analysis", "Keyword ranking tracker", "Monthly strategy call", "Detailed monthly report"],
      },
      {
        name: "Authority SEO",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["Everything in Growth", "Full content calendar", "Digital PR & outreach", "Dedicated SEO manager", "Weekly reporting", "Priority turnaround"],
      },
    ],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "Most businesses start seeing measurable improvements in 3–4 months. Significant traffic growth typically comes within 6–9 months. SEO is a long-term investment that compounds over time." },
      { question: "Do you guarantee first page rankings?", answer: "No ethical SEO agency can guarantee specific rankings — anyone who does is lying. We guarantee consistent, transparent work and have a strong track record of delivering results." },
      { question: "Will you write the content or do I need to?", answer: "We write all the content. Our team researches your industry, your audience, and your competitors to create content that ranks and converts." },
      { question: "What's the minimum commitment?", answer: "We recommend a minimum 6-month commitment to see meaningful results. SEO is not a one-time fix — it requires ongoing work to build and maintain rankings." },
      { question: "Do you work on local SEO?", answer: "Yes — our Local SEO package is specifically designed for businesses targeting customers in a specific city or region in India." },
    ],
    meta_title: "SEO Services in India | MK Digital — Rank Higher on Google",
    meta_description: "Data-driven SEO and content marketing services for Indian businesses. Technical SEO, link building, and content strategy to grow your organic traffic.",
  },

  /* ─────────────────────────────────────────────────────────
     4. Paid Advertising (PPC)
  ───────────────────────────────────────────────────────── */
  {
    slug: "paid-advertising",
    is_published: true,
    sort_order: 4,
    hero_badge: "Google & Meta Ads",
    hero_heading: "Turn Ad Spend Into Real Revenue",
    hero_subtext: "ROI-focused Google Ads and Meta Ads campaigns that bring you qualified leads and sales — not just clicks. We manage every rupee of your budget for maximum return.",
    hero_cta_label: "Get a Free Ad Audit",
    about_heading: "About Our Paid Advertising Service",
    about_body: "Most businesses waste 40–60% of their ad budget on the wrong audiences, poor targeting, and ads that don't convert. We change that. Our team of certified ad specialists builds, manages, and continuously optimises Google, Instagram, and Facebook campaigns with one goal: profitable growth. From writing compelling ad copy to designing high-converting landing pages, we handle everything so you can focus on fulfilling the leads we send you.",
    features: [
      { icon: "", title: "Google Search Ads", description: "Capture high-intent customers actively searching for your products or services on Google." },
      { icon: "", title: "Meta Ads (Facebook & Instagram)", description: "Reach your ideal audience on the platforms they use most, with scroll-stopping creative and precise targeting." },
      { icon: "", title: "Landing Page Design", description: "High-converting landing pages purpose-built for your campaigns — not just sending traffic to your homepage." },
      { icon: "", title: "Audience Research & Targeting", description: "Deep audience research to find exactly who your customers are and target them with laser precision." },
      { icon: "", title: "A/B Testing", description: "Continuous split-testing of ads, headlines, creatives, and landing pages to always improve performance." },
      { icon: "", title: "Transparent Reporting", description: "Real-time dashboard access and weekly reports showing spend, leads, CPL, and ROI in plain language." },
    ],
    process_heading: "How We Run Your Campaigns",
    process_steps: [
      { title: "Free Ad Account Audit", description: "We review your existing campaigns (or build from scratch) identifying wasted spend and quick wins." },
      { title: "Strategy & Campaign Build", description: "We build your campaign structure, ad sets, audience targeting, and creatives — all aligned to your business goals." },
      { title: "Launch & Monitor", description: "We launch campaigns with careful monitoring in the first 48–72 hours, making rapid adjustments as data comes in." },
      { title: "Optimise & Scale", description: "Weekly optimisation — pausing underperformers, scaling winners, and finding new audience opportunities." },
      { title: "Report & Refine", description: "Monthly strategy reviews with transparent performance data and recommendations for the next period." },
    ],
    pricing_heading: "Ad Management Packages",
    pricing_tiers: [
      {
        name: "Starter",
        is_recommended: false,
        old_price: "₹20,000/mo",
        price: "₹12,000",
        price_note: "per month + ad spend",
        cta_label: "Get Started",
        features: ["1 platform (Google OR Meta)", "Up to ₹50,000 ad spend managed", "Campaign setup & management", "Basic A/B testing", "Monthly performance report", "Min. 3 month commitment"],
      },
      {
        name: "Growth",
        is_recommended: true,
        old_price: "₹45,000/mo",
        price: "₹28,000",
        price_note: "per month + ad spend",
        cta_label: "Scale My Business",
        features: ["Google + Meta Ads", "Up to ₹2,00,000 ad spend managed", "Custom landing page design", "Advanced audience targeting", "Weekly optimisation & reporting", "Conversion tracking setup", "Monthly strategy call"],
      },
      {
        name: "Enterprise",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["All platforms (Google, Meta, YouTube)", "Unlimited ad spend managed", "Full creative production team", "Dedicated campaign manager", "Daily monitoring & reporting", "CRM integration & lead nurturing"],
      },
    ],
    faqs: [
      { question: "How much should I budget for ads?", answer: "We recommend a minimum ad spend of ₹15,000–20,000/month to gather enough data to optimise. Most of our clients see profitable returns with ₹30,000–50,000/month in ad spend." },
      { question: "How quickly will I see results?", answer: "Google Ads can deliver leads within days of launch. Meta Ads typically need 2–4 weeks to exit the learning phase and optimise. You'll see early data within the first week." },
      { question: "Do I pay you and also pay for the ads separately?", answer: "Yes — our management fee is separate from your ad spend. You pay Google/Meta directly for the ads; you pay us for managing them." },
      { question: "Can you manage my existing ad accounts?", answer: "Yes — we can take over and optimise existing campaigns. We'll start with a full audit to identify what's working and what's wasting budget." },
      { question: "What's your minimum contract?", answer: "We require a minimum 3-month commitment. Paid advertising needs time to gather data and optimise — month-to-month doesn't allow us to deliver real results." },
    ],
    meta_title: "Google Ads & Meta Ads Management Services | MK Digital India",
    meta_description: "ROI-focused Google and Meta advertising management for Indian businesses. We turn your ad budget into qualified leads and sales.",
  },

  /* ─────────────────────────────────────────────────────────
     5. AI Chatbot & Automation
  ───────────────────────────────────────────────────────── */
  {
    slug: "ai-chatbot-automation",
    is_published: true,
    sort_order: 5,
    hero_badge: "AI-Powered Solutions",
    hero_heading: "Automate Your Business With AI",
    hero_subtext: "Custom AI chatbots and business automation workflows that work 24/7 — capturing leads, answering customer queries, qualifying prospects, and freeing your team to focus on what matters.",
    hero_cta_label: "Explore AI Solutions",
    about_heading: "About Our AI Chatbot & Automation Service",
    about_body: "AI is no longer just for big corporations. We build practical, affordable AI solutions that give small and medium Indian businesses a competitive edge — from intelligent chatbots that handle customer queries instantly, to automation workflows that eliminate repetitive manual tasks. Whether you need a WhatsApp bot, a website AI assistant, or end-to-end business process automation, we design, build, and maintain it for you.",
    features: [
      { icon: "", title: "AI Website Chatbot", description: "A smart chatbot on your website that answers FAQs, collects leads, and books appointments — 24/7, without human involvement." },
      { icon: "", title: "WhatsApp AI Bot", description: "Automate customer support, order updates, and lead qualification directly on WhatsApp — India's most-used messaging app." },
      { icon: "", title: "Lead Qualification Bot", description: "Automatically qualify incoming leads with smart questions, scoring, and routing to the right sales person." },
      { icon: "", title: "Business Process Automation", description: "Eliminate repetitive tasks: automated invoicing, follow-up emails, data entry, report generation, and more." },
      { icon: "", title: "CRM Integration", description: "Connect your chatbot and automation flows directly to your CRM, email platform, or management tools." },
      { icon: "", title: "Custom AI Training", description: "We train your AI on your specific products, FAQs, pricing, and tone of voice — so it sounds like you, not a robot." },
    ],
    process_heading: "How We Build Your AI Solution",
    process_steps: [
      { title: "Discovery & Use Case Mapping", description: "We map out exactly what you need to automate, where AI will save the most time, and what your customers most frequently ask." },
      { title: "Design & Build", description: "We design the conversation flow, train the AI on your business data, and build the integration with your website or WhatsApp." },
      { title: "Testing & Refinement", description: "Extensive testing across different scenarios, queries, and edge cases to ensure the bot responds accurately and helpfully." },
      { title: "Launch & Monitor", description: "We deploy your AI solution and monitor its performance in the first weeks, making rapid improvements based on real conversations." },
      { title: "Ongoing Training", description: "As your business evolves, we continuously update and retrain your AI to handle new products, FAQs, and workflows." },
    ],
    pricing_heading: "AI & Automation Packages",
    pricing_tiers: [
      {
        name: "Starter Bot",
        is_recommended: false,
        old_price: "₹30,000",
        price: "₹18,000",
        price_note: "one-time setup",
        cta_label: "Get Started",
        features: ["Website or WhatsApp chatbot", "Up to 30 FAQ responses", "Lead capture form", "Email notification on new lead", "Basic analytics dashboard", "1 month free support"],
      },
      {
        name: "Business AI",
        is_recommended: true,
        old_price: "₹80,000",
        price: "₹48,000",
        price_note: "one-time setup",
        cta_label: "Automate My Business",
        features: ["Website + WhatsApp AI bot", "Unlimited FAQ training", "Lead qualification & scoring", "CRM integration", "Appointment booking", "Business process automation (3 flows)", "Monthly performance review"],
      },
      {
        name: "Enterprise AI",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["Full AI stack implementation", "Custom LLM training on your data", "Multi-platform automation", "ERP / CRM deep integration", "Dedicated AI engineer", "SLA & priority support"],
      },
    ],
    faqs: [
      { question: "Will the chatbot understand Indian languages and accents?", answer: "Yes — we can train your chatbot to handle English, Hinglish, and regional languages. It's designed for Indian users." },
      { question: "Can the bot handle complex queries or only simple FAQs?", answer: "Our AI bots are trained on your specific business knowledge and can handle nuanced questions. For queries it can't answer, it seamlessly escalates to a human." },
      { question: "What platforms does the chatbot work on?", answer: "We build chatbots for websites, WhatsApp (via the official WhatsApp Business API), Instagram DMs, and Facebook Messenger." },
      { question: "How long does it take to build and launch a chatbot?", answer: "A standard chatbot is live within 2–3 weeks. More complex automation workflows take 4–6 weeks." },
      { question: "Do I need to pay monthly after the setup fee?", answer: "There's a small monthly maintenance fee for ongoing training, monitoring, and API costs — which we'll be transparent about upfront." },
    ],
    meta_title: "AI Chatbot & Business Automation Services | MK Digital India",
    meta_description: "Custom AI chatbots for WhatsApp and websites, plus business process automation. Save time, capture more leads, and scale faster.",
  },

  /* ─────────────────────────────────────────────────────────
     6. Social Media Management
  ───────────────────────────────────────────────────────── */
  {
    slug: "social-media-management",
    is_published: true,
    sort_order: 6,
    hero_badge: "Social Media Experts",
    hero_heading: "A Brand People Follow, Trust, and Buy From",
    hero_subtext: "We manage your Instagram, Facebook, and LinkedIn — creating scroll-stopping content, building a genuine audience, and turning your social media into a real sales channel.",
    hero_cta_label: "Grow My Social Media",
    about_heading: "About Our Social Media Management Service",
    about_body: "Most businesses know they should be active on social media — but creating consistent, high-quality content while running a business is nearly impossible. That's where we come in. We become your dedicated social media team: researching your audience, creating branded content, writing captions, scheduling posts, responding to comments, and reporting on what's actually driving growth. The result: a consistent, professional presence that builds trust and drives real enquiries.",
    features: [
      { icon: "", title: "Content Creation", description: "Professionally designed graphics, reels, carousels, and stories that match your brand and stop the scroll." },
      { icon: "", title: "Caption & Copy Writing", description: "Engaging captions written with your brand voice — with the right hashtags, CTAs, and storytelling to drive action." },
      { icon: "", title: "Content Calendar", description: "A planned monthly content calendar you approve in advance — so there are never any surprises." },
      { icon: "", title: "Community Management", description: "We respond to comments, DMs, and mentions on time — building real relationships with your audience." },
      { icon: "", title: "Hashtag & Audience Research", description: "Data-driven hashtag strategies and audience insights to grow your reach to the right people." },
      { icon: "", title: "Performance Reporting", description: "Monthly analytics report showing follower growth, reach, engagement, and enquiries driven from social media." },
    ],
    process_heading: "How We Manage Your Social Media",
    process_steps: [
      { title: "Brand Audit & Strategy", description: "We audit your current social presence, analyse competitors, and build a content strategy aligned with your business goals." },
      { title: "Brand Kit & Templates", description: "We create branded design templates for your profile so every post looks professional and consistent." },
      { title: "Content Calendar Approval", description: "We plan the entire month's content in advance and share it with you for approval before anything goes live." },
      { title: "Publishing & Engagement", description: "We post at optimal times, monitor comments, respond to DMs, and keep your community engaged daily." },
      { title: "Review & Report", description: "Monthly performance review — what worked, what didn't, and what we're doing next month to keep growing." },
    ],
    pricing_heading: "Social Media Management Packages",
    pricing_tiers: [
      {
        name: "Starter",
        is_recommended: false,
        old_price: "₹18,000/mo",
        price: "₹10,000",
        price_note: "per month",
        cta_label: "Get Started",
        features: ["1 platform (Instagram or Facebook)", "12 posts per month", "Basic graphics & captions", "Hashtag research", "Monthly report"],
      },
      {
        name: "Growth",
        is_recommended: true,
        old_price: "₹38,000/mo",
        price: "₹22,000",
        price_note: "per month",
        cta_label: "Grow My Brand",
        features: ["2 platforms (Instagram + Facebook/LinkedIn)", "20 posts per month", "Reels & stories included", "Caption copywriting", "Community management (Mon–Sat)", "Content calendar approval", "Monthly analytics report"],
      },
      {
        name: "Brand Authority",
        is_recommended: false,
        old_price: "",
        price: "Custom",
        price_note: "get a quote",
        cta_label: "Contact Us",
        features: ["All major platforms", "Daily posting + stories", "Video scripting & production", "Influencer outreach", "Ad creative support", "Weekly reporting", "Dedicated brand manager"],
      },
    ],
    faqs: [
      { question: "Do I need to provide content or photos?", answer: "For designed posts, we handle everything. For lifestyle/product photos, we may need some from you — but we'll guide you on exactly what to capture. Many clients use smartphone photos." },
      { question: "Will I be able to approve posts before they go live?", answer: "Yes — we share the full month's content calendar for your approval before scheduling anything." },
      { question: "Which platforms do you manage?", answer: "We primarily manage Instagram, Facebook, and LinkedIn. We can also handle Twitter/X and YouTube Shorts. We'll recommend the right platforms for your audience." },
      { question: "How long does it take to see results?", answer: "Engagement improvements happen within the first month. Significant follower and lead growth typically shows within 3–6 months of consistent, strategic content." },
      { question: "Can you run paid social ads as well?", answer: "Yes — if you want to combine organic social media management with paid Meta ads, we can combine both services for a discounted package rate." },
    ],
    meta_title: "Social Media Management Services India | MK Digital",
    meta_description: "Professional Instagram, Facebook & LinkedIn management. Content creation, community management, and growth strategy for Indian businesses.",
  },
];

export async function POST() {
  const auth = await getAuthenticatedAdmin();
  if (!auth) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await dbConnect();

  const results = [];

  for (const service of SERVICES) {
    try {
      const existing = await ServicePage.findOne({ slug: service.slug });
      if (existing) {
        await ServicePage.findOneAndUpdate({ slug: service.slug }, { $set: service });
        results.push({ slug: service.slug, status: "updated" });
      } else {
        await ServicePage.create(service);
        results.push({ slug: service.slug, status: "created" });
      }
    } catch (e: any) {
      results.push({ slug: service.slug, status: "error", error: e?.message });
    }
  }

  return NextResponse.json({ ok: true, results });
}
