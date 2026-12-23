export const site = {
  name: 'Usama Jawed',
  role: 'Senior Software Engineer (Frontend & UI/UX)',
  email: 'usamajawed@outlook.com',
  phone: '+92 341 2158965',
  location: 'Karachi, Pakistan · Working remotely',
  linkedin: 'https://www.linkedin.com/in/usamajawed512/',
  headline: 'Senior Software Engineer (Frontend & UI/UX)',
  subline:
    'I turn ideas into products people use, from the first wireframe to the production code to the analytics that show whether it worked.',
  summary:
    'Senior Software Engineer (Frontend & UI/UX) with 8+ years designing, building and measuring digital products. Astro, React, Sanity, GSAP, GA4 and AI-assisted development.',
  about: [
    "Over 8+ years I've designed enterprise video software (VIDIZMO), built mobile and web apps for a food-delivery platform across Pakistan, the UK and Ireland (Supermeal), shipped 8 club websites across North America and Australia in 6 months (Sibisoft), and now lead platform, experimentation and performance work at Multiplier.",
    "I work best where design, engineering and business goals meet, and I'm comfortable owning a project from the brief through to the numbers.",
  ],
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Recruiters', href: '#recruiters' },
    { label: 'Freelance', href: '#freelance' },
    { label: 'Contact', href: '#contact' },
  ],
  stats: [
    { value: '8+', label: 'Years designing and building digital products' },
    { value: '2', label: 'Enterprise products designed at VIDIZMO' },
    { value: '3', label: 'Platforms shipped: web, iOS, Android' },
  ],
  capabilities: [
    { group: 'Engineering', items: ['Astro', 'React', 'Next.js', 'Angular', 'React Native', 'PHP/MySQL', 'Headless CMS (Sanity)'] },
    { group: 'Design', items: ['User flows', 'Wireframes', 'Prototypes', 'Design systems'] },
    { group: 'Growth', items: ['A/B testing (Optimizely)', 'Conversion funnels', 'GA4 + GTM'] },
    { group: 'Performance & SEO', items: ['Core Web Vitals', 'Structured data', 'Generative Engine Optimization (GEO)', 'Answer Engine Optimization (AEO)'] },
    { group: 'Motion', items: ['GSAP and Lenis interactions that stay fast'] },
    { group: 'AI', items: ['AI-assisted development', 'Agentic workflows for code review, refactoring and prototyping', 'Prompt engineering', 'LLM-ready content and schema'] },
  ],
  // Used for JSON-LD knowsAbout.
  skills: [
    'Frontend engineering',
    'UI/UX design',
    'Astro',
    'React',
    'Next.js',
    'Angular',
    'React Native',
    'Sanity CMS',
    'A/B testing',
    'Google Analytics 4',
    'Google Tag Manager',
    'Core Web Vitals',
    'Structured data',
    'GSAP',
    'AI-assisted development',
    'Agentic AI workflows',
    'Prompt engineering',
    'Large language models',
    'Generative Engine Optimization',
    'Answer Engine Optimization',
  ],
};

export const experience = [
  {
    role: 'Senior Web Developer',
    company: 'Multiplier',
    period: 'June 2023 – Present',
    location: 'Singapore (Remote)',
    highlights: [
      'Partner with the Growth Marketing team to build and A/B test high-conversion landing pages, optimizing lead-capture workflows that directly feed the sales pipeline.',
      'Designed the tracking setup in Google Tag Manager and GA4, with custom event triggers and conversion tracking that give the Growth team granular, data-driven insights.',
      'Build and maintain high-performance web applications with Next.js, React and PHP/MySQL, focused on scalability and clean, maintainable code.',
      'Leading an enterprise-scale migration from WordPress to headless Sanity CMS, first on Next.js and now on Astro, after an earlier Webflow → WordPress migration.',
      'Build bespoke WordPress themes and plugins, using structured data to maximize AI-search (AISEO) and search visibility.',
      'Drive measurable Core Web Vitals improvements (LCP, FCP) through rigorous technical audits, boosting organic rankings and user retention.',
      'Implement GSAP (ScrollTrigger) and Lenis animations and fluid interactions while holding to strict performance best practices.',
      'Streamlined the development lifecycle by integrating LLMs and AI agents for automated code review, complex refactoring and faster prototyping.',
    ],
    stack: ['Next.js', 'Astro', 'Sanity', 'React', 'WordPress', 'PHP/MySQL', 'Optimizely', 'GSAP', 'GA4', 'GTM'],
  },
  {
    role: 'Web Developer',
    company: 'Multiplier',
    period: 'May 2022 – June 2023',
    location: 'Singapore (Remote)',
    highlights: [
      '[Placeholder: what I built and maintained, using which stack]',
      '[Placeholder: what I shipped, and one notable item]',
      'Promoted to Senior Web Developer in June 2023.',
    ],
  },
  {
    role: 'Web/Front-End Developer (UI/UX)',
    company: 'Sibisoft (Pvt.) Ltd.',
    period: 'Nov 2021 – Apr 2022',
    location: 'Pakistan',
    highlights: [
      'Delivered 8 client websites in 6 months for premier golf and country clubs across North America and Australia.',
      'Built responsive, modular interfaces with HTML5, SCSS and Bootstrap.',
      'Managed enterprise content on Liferay CMS, using JavaScript (Vanilla and jQuery) and Gulp to streamline front-end builds.',
      'Ran speed and cross-platform audits for consistent UX across Windows, macOS, iOS and Android.',
    ],
  },
  {
    role: 'Product Engineer (UI/UX)',
    company: 'VIDIZMO',
    period: 'Jun 2019 – Oct 2021',
    location: 'Karachi',
    highlights: [
      'Owned UX/UI design and front-end development for two enterprise products: EVCM (video content management) and DEM (digital evidence management). VIDIZMO is recognised in the Gartner Magic Quadrant.',
      'Turned feature concepts into user flows, wireframes, mockups and prototypes, including Live Webcast Control Room, Video Studio and Digital Evidence Redaction.',
      'Built and maintained the SCSS styling architecture used across the products.',
      'Developed reusable UI components in Angular, HTML5 and SCSS.',
      'Led a full UX overhaul of the VIDIZMO Help site.',
    ],
  },
  {
    role: 'UI / Front-End Engineer',
    company: 'Supermeal',
    period: 'May 2018 – May 2019',
    location: 'Karachi',
    highlights: [
      'Built the UI for the Android and iOS apps in React Native.',
      'Designed and built new screens for existing Ionic apps.',
      "Developed the web app's interface in React.",
      'Created rapid prototypes used as blueprints by content and engineering teams.',
    ],
  },
];

export const education = [
  {
    school: 'NED University of Engineering and Technology',
    degree: 'MS, Computer Science & Information Technology',
    years: '2019–2022',
  },
  {
    school: 'NED University of Engineering and Technology',
    degree: 'BS, Applied Physics',
    years: '2014–2017',
  },
];

// Flip to true to publish the /services/* detail pages and link the cards to them.
export const showServicePages = false;

export const services = [
  {
    title: 'Product Design & UX',
    slug: 'product-design-ux',
    summary:
      'User flows, wireframes, prototypes and design systems that engineering can actually ship.',
    details:
      'I turn feature ideas into flows and prototypes, then carry them through to production UI, so design intent survives the build.',
  },
  {
    title: 'Astro & Headless CMS Platforms',
    slug: 'astro-headless-cms-websites',
    summary:
      'Fast, SEO-friendly platforms built on Astro, Sanity CMS and structured content models.',
    details:
      'Ideal for SaaS marketing sites, content hubs and company platforms that need speed, clean editing workflows and long-term maintainability.',
  },
  {
    title: 'React & Product UI Engineering',
    slug: 'nextjs-react-development',
    summary:
      'Reusable components and product interfaces in React, Next.js, Angular and React Native.',
    details:
      'I build component libraries, responsive views and app screens with modern React and TypeScript practices, across web and mobile.',
  },
  {
    title: 'Experimentation & Analytics',
    slug: 'experimentation-analytics',
    summary:
      'A/B testing with Optimizely, conversion funnels and GA4 + GTM tracking that shows what worked.',
    details:
      'I set up the events and conversion tracking first, then run experiments on landing pages and lead-capture flows with growth teams.',
  },
  {
    title: 'CMS Platform Migrations',
    slug: 'wordpress-development-migration',
    summary:
      'Migrations between Webflow, WordPress and headless CMS stacks, with SEO-safe redirects.',
    details:
      'I plan content models, rendering strategy and redirects so teams move platforms without losing search value or editor confidence.',
  },
  {
    title: 'Performance, SEO & AI-Search',
    slug: 'performance-seo-aiseo',
    summary:
      'Core Web Vitals work, structured data, technical SEO and GEO/AEO, so your site shows up in ChatGPT, Perplexity and Google AI Overviews.',
    details:
      'I focus on LCP, script loading, caching, image optimization, semantic HTML and schema markup that help search engines and AI tools understand your site.',
  },
  {
    title: 'GSAP Motion & Interactive UI',
    slug: 'gsap-animations-interactive-ui',
    summary:
      'GSAP ScrollTrigger and Lenis interactions that stay inside a performance budget.',
    details:
      'I design motion with performance in mind, using animation to clarify the story instead of slowing down the page.',
  },
];

// Flip to true once case study results are filled in.
export const showCaseStudies = false;

export const caseStudies = [
  {
    title: 'VIDIZMO Enterprise Video & Evidence UX',
    slug: 'vidizmo-product-ux-ui-systems',
    type: 'Product design',
    problem:
      'Two enterprise products, EVCM (video content management) and DEM (digital evidence management), needed complex workflows turned into usable, consistent interfaces.',
    role: 'Product Engineer (UI/UX): owned UX/UI design and front-end development.',
    did: [
      'Design: user flows, wireframes, mockups and prototypes for Live Webcast Control Room, Video Studio and Digital Evidence Redaction.',
      'Engineering: built the shared SCSS styling architecture and reusable Angular, HTML5 and SCSS components.',
      'UX: led a full UX overhaul of the VIDIZMO Help site.',
    ],
    result: ['[result]'],
    stack: ['Angular', 'SCSS', 'HTML5', 'Figma', 'Adobe XD'],
  },
  {
    title: 'Supermeal Food-Delivery Apps',
    slug: 'supermeal-food-delivery-apps',
    type: 'Mobile & web app',
    problem:
      'A food-delivery platform serving Pakistan, the UK and Ireland needed consistent interfaces across Android, iOS and web.',
    role: 'UI / Front-End Engineer.',
    did: [
      'Design: designed new screens for existing Ionic apps and created rapid prototypes used as blueprints by content and engineering teams.',
      'Engineering: built the Android and iOS UI in React Native and the web app interface in React.',
    ],
    result: ['[result]'],
    stack: ['React Native', 'React', 'Ionic'],
  },
  {
    title: 'Landing Page Experimentation & Tracking',
    slug: 'experimentation-and-tracking',
    type: 'Growth & experimentation',
    problem:
      'Landing pages and lead-capture flows needed changes backed by data rather than opinion.',
    role: 'Senior Web Developer, working with Growth Marketing.',
    did: [
      'Measurement: designed the GA4 + Google Tag Manager setup: [N] custom events and conversion tracking feeding [reporting].',
      'Experimentation: ran A/B tests on landing pages and lead-capture flows with Optimizely.',
    ],
    result: ['[best result]'],
    stack: ['Optimizely', 'GA4', 'Google Tag Manager'],
  },
  {
    title: 'Headless Platform Migration',
    slug: 'multiplier-website-platform',
    type: 'Platform migration',
    problem:
      'An enterprise-scale WordPress marketing site needed to move to a headless stack without losing search value.',
    role: 'Senior Web Developer, leading the migration.',
    did: [
      'Architecture: evaluated Next.js and moved the platform to Astro + Sanity CMS for [reason].',
      'Content: content modelling, rendering strategy and SEO-safe redirects across [N] pages.',
      'Performance & SEO: technical audits, structured data for search and AI-search visibility, and GSAP/Lenis motion within a performance budget.',
      'Earlier: led the Webflow → WordPress migration, building custom themes and plugins.',
    ],
    result: [
      'Resulting in [result].',
      'LCP cut from [X]s to [Y]s on [key pages].',
      'Lighthouse performance kept at [90+].',
    ],
    stack: ['Astro', 'Sanity', 'WordPress', 'React', 'PHP/MySQL', 'GSAP'],
  },
  {
    title: 'Golf & Country Club Website Delivery',
    slug: 'golf-country-club-websites',
    type: 'Multi-site delivery',
    problem:
      'Premier golf and country clubs across North America and Australia needed content-rich websites delivered on a tight timeline.',
    role: 'Web/Front-End Developer (UI/UX).',
    did: [
      'Engineering: built responsive, modular interfaces with HTML5, SCSS and Bootstrap.',
      'CMS: managed enterprise content on Liferay CMS, using JavaScript (Vanilla and jQuery) and Gulp to streamline builds.',
      'Quality: ran speed and cross-platform audits across Windows, macOS, iOS and Android.',
    ],
    result: ['8 client websites delivered in 6 months.'],
    stack: ['Liferay CMS', 'SCSS', 'Bootstrap', 'Gulp', 'JavaScript', 'jQuery'],
  },
];

export const testimonials = [
  {
    quote:
      'Usama is precise, thorough, hands-on, and always ready to help. He is a great website developer.',
    name: 'Aanchal K.',
    source: 'LinkedIn recommendation',
  },
  {
    quote:
      'Usama consistently impressed with his technical expertise, dedication, and collaborative approach. His work on WordPress, Webflow, and website migration significantly improved performance and user experience.',
    name: 'Syed Harib Bin Kaleem',
    source: 'LinkedIn recommendation',
  },
];

// Flip to true once articles are written.
export const showArticles = false;

export const articles = [
  {
    title: 'Why Astro Is a Strong Choice for Developer Portfolios',
    slug: 'why-astro-for-developer-portfolios',
    summary:
      'A practical look at why Astro works well for fast, content-driven personal and freelance websites.',
  },
  {
    title: 'Webflow to WordPress Migration Checklist',
    slug: 'webflow-to-wordpress-migration-checklist',
    summary:
      'The technical and content steps I consider before moving a marketing site from Webflow to WordPress.',
  },
  {
    title: 'How I Approach Core Web Vitals Optimization',
    slug: 'core-web-vitals-optimization-approach',
    summary:
      'A developer-friendly checklist for improving LCP, FCP, asset loading, scripts, and perceived performance.',
  },
];
