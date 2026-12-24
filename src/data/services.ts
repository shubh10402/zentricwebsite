// Full content for each /services/<slug> page. Server-only: import it from
// server components (pages, generateMetadata), never from client components.
import type { TechKey } from "@/data/tech";

/** `gets` (home process deck) restates what the step hands over, from its own text. */
export type Step = { title: string; text: string; gets?: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  features: { title: string; text: string }[];
  technologies: TechKey[];
  /** Overrides the default design-and-build process. */
  process?: Step[];
  // TODO: add starting prices and typical timelines once confirmed by the owner.
  // The page shows the "Price and timeline" block only when both are set.
  startingPrice?: string;
  timeline?: string;
  faqs: Faq[];
  related: string[];
};

export const BUILD_PROCESS: Step[] = [
  {
    title: "Discovery call",
    text: "We learn what you sell, who buys it and what the project must achieve, then send a written scope and quote.",
    gets: "A written scope and quote",
  },
  {
    title: "Design",
    text: "Wireframes first, then full designs for mobile and desktop. Nothing is coded until you approve the screens.",
    gets: "Approved screens for mobile and desktop",
  },
  {
    title: "Development",
    text: "We build in stages on a private preview link, so you can check progress and give feedback as it takes shape.",
    gets: "A private preview link to follow progress",
  },
  {
    title: "Testing",
    text: "We test on real phones and browsers, check speed and forms, and fix what we find before anything goes live.",
    gets: "A site checked on real phones and browsers",
  },
  {
    title: "Launch",
    text: "We connect your domain, set up analytics and Search Console, and submit the sitemap to Google.",
    gets: "Domain, analytics and Search Console set up",
  },
  {
    title: "Support",
    text: "After launch we stay on for fixes, updates and new features as your business grows.",
    gets: "Fixes, updates and new features after launch",
  },
];

const MARKETING_PROCESS: Step[] = [
  {
    title: "Audit",
    text: "We review your website, search visibility, ads accounts and competitors to see where leads are being lost.",
  },
  {
    title: "Plan",
    text: "You get a written plan: target searches or audiences, channels, budget and the numbers we will report on.",
  },
  {
    title: "Set up tracking",
    text: "Google Analytics 4, Search Console and conversion tracking go in first, so every result can be measured.",
  },
  {
    title: "Run the work",
    text: "We fix, publish and launch in priority order, starting with the changes most likely to bring enquiries.",
  },
  {
    title: "Report and improve",
    text: "Each month you get a plain report of rankings, traffic, leads and spend, and what we will change next.",
  },
];

const MAINTENANCE_PROCESS: Step[] = [
  {
    title: "Site audit",
    text: "We check your code, hosting, plugins, backups and security, and list anything that needs urgent attention.",
  },
  {
    title: "Set up",
    text: "Off-site backups, uptime monitoring and security scanning are configured before regular work begins.",
  },
  {
    title: "Monitor and update",
    text: "We apply updates on a schedule, test the site after each one and watch for downtime or malware.",
  },
  {
    title: "Fix and change",
    text: "Send bugs and content changes to one contact; we handle them and confirm when they are live.",
  },
  {
    title: "Monthly report",
    text: "A short report lists the updates, fixes, backups and speed checks done that month.",
  },
];

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    h1: "Website Development Company",
    metaTitle: "Website Development Company in Ahmedabad",
    metaDescription:
      "Custom business websites designed and built in Ahmedabad. Fast, mobile-first and ready for Google, with a free consultation and quote.",
    intro: [
      "Zentric Technologies designs and builds business websites for companies across India and abroad. Every site is planned around your customers, coded to load fast and set up to be found on Google.",
      "You work with one team for the whole job: planning, page structure, design, development, launch and the support that follows. No handing your project between a designer, a developer and an SEO freelancer.",
    ],
    features: [
      {
        title: "Custom design",
        text: "Layouts designed for your brand and your buyers, approved by you before development starts.",
      },
      {
        title: "Mobile-first build",
        text: "Most visitors arrive on a phone, so every page is built for small screens first and scaled up from there.",
      },
      {
        title: "Fast pages",
        text: "Compressed images, lean code and good hosting, aimed at Google's Core Web Vitals targets.",
      },
      {
        title: "SEO foundations",
        text: "Page titles, meta descriptions, headings, schema, sitemap and robots.txt set up from day one.",
      },
      {
        title: "Enquiry tools",
        text: "Contact forms, WhatsApp and click-to-call buttons, with every form submission sent to your inbox.",
      },
      {
        title: "Editable content",
        text: "A content editor for your team, so text, images and new pages can change without touching code.",
      },
    ],
    technologies: ["nextjs", "react", "tailwind", "wordpress", "node", "vercel", "netlify"],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "It depends on the number of pages, the features and who writes the content. After a free consultation we send a written quote with a fixed price for the agreed scope, so you know the cost before work starts.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A small business site takes less time than a store or a web app with logins and payments. Your quote includes a timeline with dates for design approval, development and launch.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Every site is built mobile-first and tested on Android phones and iPhones of different sizes before launch.",
      },
      {
        q: "Will my website rank on Google?",
        a: "We build in what Google needs to read and trust a site: fast pages, clean headings, metadata, schema and a sitemap. Ranking for competitive searches also takes content and links over time, which our SEO service covers.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We set up an editor for your text, images and pages, and walk your team through it before handover.",
      },
      {
        q: "Do you work with clients in other cities and countries?",
        a: "Yes. We work with businesses across India and abroad over calls, WhatsApp and email.",
      },
    ],
    related: ["nextjs-development", "wordpress-development", "seo"],
  },
  {
    slug: "nextjs-development",
    h1: "Next.js Development Company in India",
    metaTitle: "Next.js Development Company in India",
    metaDescription:
      "Next.js and React development from Ahmedabad: fast marketing sites, web apps and dashboards with server rendering and strong SEO.",
    intro: [
      "Next.js is the React framework behind many of the fastest, most search-friendly sites on the web. Zentric Technologies builds Next.js projects for startups and businesses that have outgrown page builders, or need a web app with logins, dashboards and their own data.",
      "This website is built with Next.js too, so you can judge the speed yourself.",
    ],
    features: [
      {
        title: "Server-rendered pages",
        text: "Pages arrive as complete HTML, so Google reads them easily and the first screen appears fast.",
      },
      {
        title: "Marketing sites",
        text: "Company sites and landing pages on a headless CMS, so your team edits content without a developer.",
      },
      {
        title: "Web apps and dashboards",
        text: "Logins, user roles, forms, payments and admin panels, built with React and TypeScript.",
      },
      {
        title: "APIs and integrations",
        text: "Connections to your CRM, payment gateway, email service or any REST or GraphQL API.",
      },
      {
        title: "Image and font optimisation",
        text: "Built-in Next.js image and font handling keeps pages light without resizing files by hand.",
      },
      {
        title: "Preview deployments",
        text: "Hosting on Vercel, Netlify or AWS, with a preview link for every change before it goes live.",
      },
    ],
    technologies: ["nextjs", "react", "typescript", "tailwind", "node", "postgresql", "prisma", "vercel"],
    faqs: [
      {
        q: "Should I choose Next.js or WordPress?",
        a: "Next.js suits sites that need top speed, custom features or app-like screens. WordPress suits content-heavy sites where editors want a familiar dashboard. We build both and recommend the one that fits your project.",
      },
      {
        q: "Is Next.js good for SEO?",
        a: "Yes. Next.js renders pages on the server, so search engines receive complete HTML with titles, headings and structured data already in place.",
      },
      {
        q: "Can you move my existing site to Next.js?",
        a: "Yes. We rebuild the pages, move your content, and keep your URLs or set up 301 redirects to protect the rankings you already have.",
      },
      {
        q: "Do you build full web applications with Next.js?",
        a: "Yes. We build dashboards, customer portals, booking systems and SaaS products with Next.js, a database and an API layer.",
      },
      {
        q: "Can you work alongside our in-house developers?",
        a: "Yes. We can take on a feature, one part of the product or the whole build, working in your Git repository and following your workflow.",
      },
    ],
    related: ["website-development", "cms-development", "website-maintenance"],
  },
  {
    slug: "mobile-app-development",
    h1: "Mobile App Development Company",
    metaTitle: "Mobile App Development Company in Ahmedabad",
    metaDescription:
      "Android and iOS app development in Ahmedabad: native and cross-platform apps, from UI design to Play Store and App Store launch.",
    intro: [
      "Zentric Technologies designs and develops mobile apps for Android and iOS. We take an idea from rough screens to a published app, together with the backend, admin panel and notifications it needs to run.",
      "Most clients start with a focused first version that tests the idea with real users, then add features based on how those users behave.",
    ],
    features: [
      {
        title: "App UI and UX design",
        text: "Screen flows and designs for each platform, tested as a clickable prototype before development.",
      },
      {
        title: "Native and cross-platform",
        text: "Kotlin and Swift for deep device access; React Native or Flutter to ship both platforms from one codebase.",
      },
      {
        title: "Backend and admin panel",
        text: "APIs, databases and a web admin panel to manage users, orders and content.",
      },
      {
        title: "Payments and notifications",
        text: "Razorpay or Stripe payments, Firebase push notifications, maps, camera and other device features.",
      },
      {
        title: "Store publishing",
        text: "We prepare listings, screenshots and release builds, and take the app through Play Store and App Store review.",
      },
      {
        title: "Analytics and crash reports",
        text: "Firebase Analytics and Crashlytics show how people use the app and flag errors as they happen.",
      },
    ],
    technologies: ["reactNative", "flutter", "kotlin", "swift", "android", "ios", "firebase", "node"],
    faqs: [
      {
        q: "How much does it cost to build an app in India?",
        a: "Cost depends on the number of screens, the features and whether you need Android, iOS or both. We scope the first version with you and send a fixed quote before development starts.",
      },
      {
        q: "Should I build a native or cross-platform app?",
        a: "Cross-platform apps (React Native or Flutter) cost less and launch on Android and iOS together, which suits most business apps. Native apps suit heavy graphics or deep hardware access. We recommend one after hearing your plans.",
      },
      {
        q: "Do you publish the app on the Play Store and App Store?",
        a: "Yes. We prepare the store listings and builds and take the app through Google and Apple review. We recommend registering the developer accounts in your company's name, and help you set them up.",
      },
      {
        q: "Do I need a backend for my app?",
        a: "If users log in, save data or pay inside the app, yes. We build the backend and admin panel alongside the app itself.",
      },
      {
        q: "Can you add features after launch?",
        a: "Yes. After launch we fix bugs, keep the app working with new Android and iOS versions, and build the next set of features.",
      },
    ],
    related: ["react-native-flutter-apps", "nextjs-development", "website-maintenance"],
  },
  {
    slug: "react-native-flutter-apps",
    h1: "React Native & Flutter App Development",
    metaTitle: "React Native & Flutter App Development Company",
    metaDescription:
      "Cross-platform apps in React Native and Flutter from Zentric Technologies, Ahmedabad. One codebase, launched on Android and iOS together.",
    intro: [
      "React Native and Flutter let one codebase run on both Android and iOS. Zentric Technologies uses both frameworks to build business apps, marketplaces, booking apps and internal tools that launch on both stores at the same time.",
      "We pick the framework for each project: React Native when your team already works in JavaScript or React, Flutter when the app needs custom, heavily animated screens.",
    ],
    features: [
      {
        title: "One codebase, two stores",
        text: "A single codebase builds your Android and iOS apps, so features ship to both platforms together.",
      },
      {
        title: "Native modules when needed",
        text: "Camera, GPS, Bluetooth, biometrics and payments through native code wherever the framework falls short.",
      },
      {
        title: "Offline support",
        text: "Local storage and background sync keep key screens working on a weak connection.",
      },
      {
        title: "Code shared with your website",
        text: "With React Native, business logic and types can be shared with a React or Next.js web app.",
      },
      {
        title: "Over-the-air updates",
        text: "Small fixes reach React Native users through Expo updates, without waiting for a store release.",
      },
      {
        title: "Real-device testing",
        text: "Every release is tested on Android phones and iPhones of different sizes before it ships.",
      },
    ],
    technologies: ["reactNative", "expo", "flutter", "dart", "typescript", "firebase", "supabase"],
    faqs: [
      {
        q: "Which is better, React Native or Flutter?",
        a: "Both build fast, polished apps. React Native suits teams that know JavaScript and want to share code with a website. Flutter suits apps with custom, highly animated interfaces. We explain the trade-offs for your app before you decide.",
      },
      {
        q: "Will a cross-platform app feel native?",
        a: "For most business apps, yes. Both frameworks follow each platform's navigation, gestures and typography, and we add native code for anything they cannot do on their own.",
      },
      {
        q: "Is cross-platform cheaper than native development?",
        a: "Usually, because one codebase replaces two. Testing and store publishing still happen separately for each platform.",
      },
      {
        q: "Can you take over an existing React Native or Flutter app?",
        a: "Yes. We review the code first, report what needs fixing, then take over updates and new features.",
      },
      {
        q: "Do you build the backend as well?",
        a: "Yes. We build the APIs, database and admin panel, often on Firebase, Supabase or Node.js.",
      },
    ],
    related: ["mobile-app-development", "nextjs-development", "website-maintenance"],
  },
  {
    slug: "wordpress-development",
    h1: "WordPress Development Company",
    metaTitle: "WordPress Development Company in Ahmedabad",
    metaDescription:
      "Custom WordPress websites, themes and WooCommerce stores built in Ahmedabad. Fast, secure and easy for your team to update.",
    intro: [
      "WordPress powers a large share of the web because editors find it easy to use. Zentric Technologies builds custom WordPress sites that keep that ease for your team, while avoiding the heavy page builders and plugin piles that slow most WordPress sites down.",
      "We build the theme from your design, add only the plugins the site needs, and configure caching and security so pages stay fast and safe after launch.",
    ],
    features: [
      {
        title: "Custom themes",
        text: "A theme coded from your design, with no unused features weighing down every page.",
      },
      {
        title: "Block editor layouts",
        text: "Reusable Gutenberg blocks matched to your design, so new pages look right without a developer.",
      },
      {
        title: "WooCommerce stores",
        text: "Products, payments, shipping and tax rules on WooCommerce, managed from the same dashboard.",
      },
      {
        title: "Speed tuning",
        text: "Caching, image compression and a lean plugin list, checked against Google PageSpeed before launch.",
      },
      {
        title: "Security setup",
        text: "Updates, firewall rules, limited admin access and scheduled off-site backups configured from day one.",
      },
      {
        title: "Migrations",
        text: "Moves from Wix, Squarespace or an old WordPress site, with redirects to keep your search traffic.",
      },
    ],
    technologies: ["wordpress", "woocommerce", "php", "mysql", "cloudflare"],
    faqs: [
      {
        q: "Is WordPress a good choice for a business website?",
        a: "Yes, for sites where your team publishes often: services, news, blogs and resources. For app-like features or top speed we may suggest Next.js instead.",
      },
      {
        q: "Will I be able to edit the site myself?",
        a: "Yes. We build with the WordPress block editor and walk your team through it, so text, images and new pages need no code.",
      },
      {
        q: "Can you speed up my existing WordPress site?",
        a: "Yes. We audit the theme, plugins and hosting, then fix what slows the site down, often without a full redesign.",
      },
      {
        q: "Do you use page builders like Elementor?",
        a: "Custom themes load faster, so we recommend them for new sites. If your team already relies on a page builder, we can work with it.",
      },
      {
        q: "Do you offer WordPress maintenance?",
        a: "Yes. Our maintenance service covers core and plugin updates, backups, security checks and small content changes.",
      },
    ],
    related: ["cms-development", "ecommerce-development", "website-maintenance"],
  },
  {
    slug: "ecommerce-development",
    h1: "Ecommerce Website Development",
    metaTitle: "Ecommerce Website Development in Ahmedabad",
    metaDescription:
      "Shopify, WooCommerce and custom ecommerce stores built in Ahmedabad, with Indian payment gateways, shipping and GST invoice setup.",
    intro: [
      "Zentric Technologies builds online stores on Shopify, WooCommerce and custom Next.js stacks. Each store gets product pages that sell, a checkout that works on any phone, and the payment and shipping setup that Indian and international customers expect.",
      "We set up the store so your team can add products, change prices and manage orders from day one.",
    ],
    features: [
      {
        title: "Store design",
        text: "Home, category and product pages designed around your products and how your customers shop.",
      },
      {
        title: "Product catalogue",
        text: "Variants, filters, search and bulk product import from a spreadsheet or your old store.",
      },
      {
        title: "Payments",
        text: "Razorpay, UPI, cards, net banking and cash on delivery, plus Stripe or PayPal for international orders.",
      },
      {
        title: "Shipping and GST",
        text: "Shipping rates, courier integrations and invoice templates with your GSTIN, set up for your products.",
      },
      {
        title: "Marketing tools",
        text: "Discount codes, abandoned-cart emails, and product feeds for Google Shopping and Meta.",
      },
      {
        title: "Store SEO",
        text: "Product schema, clean URLs and fast pages, so products can appear in Google search and Shopping.",
      },
    ],
    technologies: ["shopify", "woocommerce", "wordpress", "nextjs", "razorpay", "stripe", "paypal"],
    faqs: [
      {
        q: "Should I choose Shopify or WooCommerce?",
        a: "Shopify suits stores that want hosting, security and updates handled in one monthly plan. WooCommerce suits businesses that want full control and already use WordPress. We compare both for your catalogue and budget.",
      },
      {
        q: "Can you connect Indian payment gateways?",
        a: "Yes. We set up Razorpay with UPI, cards, net banking and wallets, plus cash on delivery, and Stripe or PayPal if you sell abroad.",
      },
      {
        q: "Can customers receive GST invoices?",
        a: "Yes. We configure tax rules and invoice templates with your GSTIN, using the platform's tax settings or a trusted invoicing app.",
      },
      {
        q: "Can you move my store from another platform?",
        a: "Yes. We migrate products, customers and order history, and set up redirects so old product links keep working.",
      },
      {
        q: "Will I be able to manage products myself?",
        a: "Yes. You add products, change prices and handle orders from the store dashboard, and we show your team how before launch.",
      },
    ],
    related: ["wordpress-development", "website-development", "digital-marketing"],
  },
  {
    slug: "seo",
    h1: "SEO Services",
    metaTitle: "SEO Services in Ahmedabad",
    metaDescription:
      "SEO services in Ahmedabad: technical audits, keyword research, on-page fixes, local SEO and content that bring qualified visitors to your site.",
    intro: [
      "SEO puts your business in front of people who are already searching for what you sell. Zentric Technologies fixes the technical problems that stop Google reading your site, targets the searches your buyers actually type, and builds the content and local signals that move you up.",
      "SEO takes months. We agree target searches at the start and report rankings, traffic and leads every month, so you can see what the work is doing.",
    ],
    features: [
      {
        title: "Technical SEO audit",
        text: "Indexing, crawl errors, sitemaps, canonical tags, page speed and schema checked and fixed.",
      },
      {
        title: "Keyword research",
        text: "The searches your buyers use, how hard each one is to win, and which page should target it.",
      },
      {
        title: "On-page SEO",
        text: "Titles, meta descriptions, headings, internal links and image alt text rewritten for each target search.",
      },
      {
        title: "Local SEO",
        text: "Google Business Profile, local directory listings, reviews and matching business details everywhere.",
      },
      {
        title: "Content",
        text: "Service pages and blog posts written around the questions your customers ask before they buy.",
      },
      {
        title: "Link building",
        text: "Directory profiles, partner mentions and digital PR. No paid link schemes that risk a Google penalty.",
      },
    ],
    process: MARKETING_PROCESS,
    technologies: ["searchConsole", "analytics", "tagManager"],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can show within weeks once Google recrawls your site. Rankings for competitive searches usually take several months of content and link building. Monthly reports show the trend as it builds.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No. Google controls rankings and nobody can promise a position. We commit to the work, the targets and a clear monthly report of results.",
      },
      {
        q: "What is local SEO?",
        a: "Local SEO helps you appear in Google Maps and in searches that include a city, like 'web developer in Ahmedabad'. It covers your Google Business Profile, reviews, directory listings and location pages.",
      },
      {
        q: "Do you write the content?",
        a: "Yes. We write service pages and blog posts based on interviews with you, so they carry your real experience.",
      },
      {
        q: "Can you do SEO for a website you did not build?",
        a: "Yes. We start with an audit of your current site and fix what we find, whatever platform it runs on.",
      },
    ],
    related: ["digital-marketing", "website-development", "website-maintenance"],
  },
  {
    slug: "digital-marketing",
    h1: "Digital Marketing Agency",
    metaTitle: "Digital Marketing Agency in Ahmedabad",
    metaDescription:
      "Digital marketing in Ahmedabad: Google Ads, Meta ads, social media and content marketing, planned around leads and sales you can measure.",
    intro: [
      "Zentric Technologies plans and runs digital marketing for businesses that want enquiries and sales they can count. We manage Google Ads, Meta ads, social media and content, and connect every campaign to tracking so you see which spend brings customers.",
      "Because we also build websites, we can fix a weak landing page when a campaign underperforms, instead of only adjusting the ads.",
    ],
    features: [
      {
        title: "Google Ads",
        text: "Search, display and Performance Max campaigns with conversion tracking from the first click.",
      },
      {
        title: "Meta ads",
        text: "Facebook and Instagram campaigns with audience targeting, retargeting and lead forms.",
      },
      {
        title: "Social media marketing",
        text: "A monthly content calendar, designed posts and reels for Instagram, Facebook and LinkedIn.",
      },
      {
        title: "Content marketing",
        text: "Blog posts, guides and email newsletters that answer buyers' questions and bring them back.",
      },
      {
        title: "Landing pages",
        text: "A focused page for each campaign, built and tested by the same team that runs the ads.",
      },
      {
        title: "Tracking and reports",
        text: "GA4 and conversion tracking set up first, then a monthly report of leads, sales and cost per lead.",
      },
    ],
    process: MARKETING_PROCESS,
    technologies: ["googleAds", "meta", "instagram", "analytics", "tagManager"],
    faqs: [
      {
        q: "How much should I spend on ads?",
        a: "It depends on your industry, location and goals. We suggest a test budget for the first month, then put more behind what brings leads at a cost that works for you.",
      },
      {
        q: "Which platform is right for my business?",
        a: "Google Ads reaches people searching for your service right now. Instagram and Facebook build demand for products people are not searching for yet. LinkedIn suits B2B services. We recommend a mix after studying your market.",
      },
      {
        q: "Do you manage our social media accounts?",
        a: "Yes. We plan a monthly content calendar, design the posts and reels, and publish them on your accounts.",
      },
      {
        q: "How do you measure results?",
        a: "We set up GA4 and conversion tracking before campaigns start, so every report shows leads, sales and cost per lead.",
      },
      {
        q: "Do I need a new website to run ads?",
        a: "Not always. We review your current pages first; often a dedicated landing page is enough.",
      },
    ],
    related: ["seo", "website-development", "ecommerce-development"],
  },
  {
    slug: "cms-development",
    h1: "CMS Development Services",
    metaTitle: "CMS Development: WordPress, Strapi, Headless",
    metaDescription:
      "CMS development by Zentric Technologies: WordPress, Strapi and headless CMS setups that let your team publish content without a developer.",
    intro: [
      "A content management system (CMS) lets your team change text, images, products and blog posts without editing code. Zentric Technologies builds CMS setups around how you publish: who writes, who approves, and where the content appears.",
      "We use WordPress for familiar editing, and Strapi or another headless CMS when one source of content feeds a website, an app and more.",
    ],
    features: [
      {
        title: "Content modelling",
        text: "Fields and content types that match your real pages, products, listings or case studies.",
      },
      {
        title: "Roles and approvals",
        text: "Writers draft, reviewers approve and only admins change settings, each with their own login.",
      },
      {
        title: "Headless CMS",
        text: "Content delivered through an API to Next.js websites, mobile apps and other screens.",
      },
      {
        title: "Multilingual content",
        text: "Pages in English, Hindi, Gujarati or any other language, managed side by side.",
      },
      {
        title: "Content migration",
        text: "Existing pages, posts and media moved from your old CMS or from spreadsheets.",
      },
      {
        title: "Editor training",
        text: "A walkthrough for your editors and a short written guide to keep for new team members.",
      },
    ],
    technologies: ["wordpress", "strapi", "nextjs", "node", "postgresql", "mongodb"],
    faqs: [
      {
        q: "What is a headless CMS?",
        a: "A headless CMS stores your content and sends it through an API to any front end: a website, a mobile app or a kiosk. You edit once and every channel updates.",
      },
      {
        q: "Which CMS should I choose?",
        a: "WordPress suits teams that want a familiar editor and a large plugin choice. Strapi and other headless CMSs suit Next.js sites, or content that also feeds an app. We recommend one after seeing how your team works.",
      },
      {
        q: "Can you add a CMS to my existing website?",
        a: "Yes. We can connect a headless CMS to your current front end, or rebuild the site on WordPress, depending on the code you have today.",
      },
      {
        q: "Can different people have different permissions?",
        a: "Yes. We set up roles so writers draft, reviewers approve and only admins can change settings.",
      },
      {
        q: "Will you train my team?",
        a: "Yes. Every CMS project ends with a walkthrough for your editors and a short written guide.",
      },
    ],
    related: ["wordpress-development", "nextjs-development", "website-maintenance"],
  },
  {
    slug: "website-maintenance",
    h1: "Website Maintenance Services in India",
    metaTitle: "Website Maintenance Services in India",
    metaDescription:
      "Website maintenance from Zentric Technologies: updates, backups, security monitoring, speed checks and fixes for WordPress, Shopify and custom sites.",
    intro: [
      "A website needs care after launch: software updates, backups, security patches, broken links and content changes. Zentric Technologies looks after websites for businesses across India and abroad, whether we built them or someone else did.",
      "You get one contact for anything on your site, and a monthly report of what was updated and fixed.",
    ],
    features: [
      {
        title: "Software updates",
        text: "CMS core, themes, plugins and framework versions updated on a schedule and tested afterwards.",
      },
      {
        title: "Backups",
        text: "Scheduled off-site backups of files and databases, with restores tested before you ever need one.",
      },
      {
        title: "Security monitoring",
        text: "Malware scans, uptime monitoring and SSL certificate renewals, with alerts when something breaks.",
      },
      {
        title: "Speed checks",
        text: "Regular PageSpeed reviews, with image, caching and code fixes when scores drop.",
      },
      {
        title: "Fixes and small changes",
        text: "Bug fixes, content edits, new sections and form changes handled by the same team.",
      },
      {
        title: "Monthly report",
        text: "A plain summary of updates, fixes, backups and speed results for the month.",
      },
    ],
    process: MAINTENANCE_PROCESS,
    technologies: ["wordpress", "shopify", "nextjs", "cloudflare", "netlify", "vercel"],
    faqs: [
      {
        q: "What does website maintenance include?",
        a: "Software updates, backups, security and uptime monitoring, speed checks, bug fixes and small content changes, with a monthly report of the work.",
      },
      {
        q: "Can you maintain a website you did not build?",
        a: "Yes. We start with an audit of the code, hosting and plugins, fix anything urgent, then take over regular maintenance.",
      },
      {
        q: "What happens if my site goes down?",
        a: "Uptime monitoring alerts us when the site stops responding. We find the cause and fix it, restoring from a backup if needed.",
      },
      {
        q: "Which platforms do you maintain?",
        a: "WordPress, WooCommerce, Shopify, Next.js and custom PHP or Node.js sites.",
      },
    ],
    related: ["wordpress-development", "seo", "website-development"],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
