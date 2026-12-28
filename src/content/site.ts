export const site = {
  name: 'Usama Jawed',
  role: 'Tech Growth Engineer',
  email: 'usamajawed@outlook.com',
  phone: '+92 341 2158965',
  location: 'Karachi, Pakistan · Working remotely',
  linkedin: 'https://www.linkedin.com/in/usamajawed512/',
  headline: 'I build websites, then teach them to sell.',
  subline:
    "I'm a tech growth engineer: part developer, part designer, part person who won't stop checking the analytics. I design the page, ship the code, run the A/B test and let the numbers pick the winner.",
  summary:
    'Tech growth engineer with 8+ years of designing, building and measuring digital products. I ship fast websites, run A/B tests and let the numbers pick the winner.',
  about: [
    "Most teams have someone who builds the page and someone else who asks why it isn't converting. I'm both of those people, which makes for some very short meetings.",
    "At Multiplier I lead platform, experimentation and performance work: landing pages, A/B tests, tracking, and a big move from WordPress to headless. Before that I designed enterprise video software (VIDIZMO), built food-delivery apps for Pakistan, the UK and Ireland (Supermeal), and shipped 8 golf and country club websites in 6 months (Sibisoft).",
    "Hand me a brief and I'll take it from first sketch to final number. My first degree was in applied physics, so running experiments is an old habit.",
  ],
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Recruiters', href: '#recruiters' },
    { label: 'Freelance', href: '#freelance' },
    { label: 'Contact', href: '#contact' },
  ],
  stats: [
    { value: '8+', label: 'Years of designing, building and measuring' },
    { value: '8', label: 'Club websites shipped in 6 months' },
    { value: '3', label: 'Platforms shipped: web, iOS, Android' },
  ],
  capabilities: [
    { group: 'Growth', items: ['A/B testing (Optimizely)', 'Conversion funnels', 'GA4 + GTM'] },
    { group: 'Engineering', items: ['Astro', 'React', 'Next.js', 'Angular', 'React Native', 'PHP/MySQL', 'Headless CMS (Sanity)'] },
    { group: 'Design', items: ['User flows', 'Wireframes', 'Prototypes', 'Design systems'] },
    { group: 'Performance & SEO', items: ['Core Web Vitals', 'Structured data', 'Generative Engine Optimization (GEO)', 'Answer Engine Optimization (AEO)'] },
    { group: 'Motion', items: ['GSAP and Lenis interactions that stay fast'] },
    { group: 'AI', items: ['AI-assisted development', 'Agentic workflows for code review, refactoring and prototyping', 'Prompt engineering', 'LLM-ready content and schema'] },
  ],
  // Used for JSON-LD knowsAbout.
  skills: [
    'Growth engineering',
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
      "Team up with Growth Marketing to build and A/B test landing pages and lead-capture flows that feed the sales pipeline. Opinions are welcome, but the test gets the final vote.",
      "Designed the tracking setup in Google Tag Manager and GA4, with custom events and conversion tracking, so the Growth team can see what visitors do instead of guessing.",
      "Leading an enterprise-scale move from WordPress to headless Sanity CMS, first on Next.js and now on Astro. The Webflow to WordPress migration before it was the warm-up.",
      "Put slow pages on a diet: technical audits that brought measurable Core Web Vitals gains (LCP, FCP) and helped organic rankings and retention.",
      "Build custom WordPress themes and plugins, with structured data that helps both search engines and AI assistants understand the site.",
      "Build and maintain fast web apps with Next.js, React and PHP/MySQL, in code the next developer can read without sighing.",
      "Add GSAP (ScrollTrigger) and Lenis motion that makes pages feel alive without making them slow.",
      "Put LLMs and AI agents to work on code review, big refactors and prototypes, so ideas get to the testing stage faster.",
    ],
    stack: ['Next.js', 'Astro', 'Sanity', 'React', 'WordPress', 'PHP/MySQL', 'Optimizely', 'GSAP', 'GA4', 'GTM'],
  },
  {
    role: 'Web Developer',
    company: 'Multiplier',
    period: 'May 2022 – June 2023',
    location: 'Singapore (Remote)',
    highlights: [
      "Joined as a Web Developer and leveled up to Senior in June 2023.",
    ],
  },
  {
    role: 'Web/Front-End Developer (UI/UX)',
    company: 'Sibisoft (Pvt.) Ltd.',
    period: 'Nov 2021 – Apr 2022',
    location: 'Pakistan',
    highlights: [
      "Shipped 8 websites in 6 months for premier golf and country clubs across North America and Australia. That is a lot of golf for someone holding a keyboard.",
      "Built responsive, modular interfaces with HTML5, SCSS and Bootstrap.",
      "Ran enterprise content on Liferay CMS, with JavaScript (Vanilla and jQuery) and Gulp keeping the front-end builds quick.",
      "Checked speed and UX across Windows, macOS, iOS and Android, so nobody got the broken version.",
    ],
  },
  {
    role: 'Product Engineer (UI/UX)',
    company: 'VIDIZMO',
    period: 'Jun 2019 – Oct 2021',
    location: 'Karachi',
    highlights: [
      "Owned UX/UI design and front-end development for two enterprise products: EVCM (video content management) and DEM (digital evidence management). VIDIZMO is recognised in the Gartner Magic Quadrant.",
      "Took features from \"what if\" to flows, wireframes, mockups and prototypes, including Live Webcast Control Room, Video Studio and Digital Evidence Redaction.",
      "Built and maintained the SCSS architecture that kept both products looking related.",
      "Developed reusable UI components in Angular, HTML5 and SCSS. Build once, use everywhere.",
      "Led a full UX overhaul of the VIDIZMO Help site, because the help site should not need a help site.",
    ],
  },
  {
    role: 'UI / Front-End Engineer',
    company: 'Supermeal',
    period: 'May 2018 – May 2019',
    location: 'Karachi',
    highlights: [
      "Built the UI for the Android and iOS apps in React Native, for people at their least patient: hungry.",
      "Designed and built new screens for the existing Ionic apps.",
      "Developed the web app's interface in React.",
      "Made rapid prototypes that content and engineering teams used as blueprints.",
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
    title: 'Experimentation & Analytics',
    slug: 'experimentation-analytics',
    summary:
      'A/B tests with Optimizely, conversion funnels and GA4 + GTM tracking. Settle the button debate with data and get your meeting time back.',
    details:
      'I set up the events and conversion tracking first, then run experiments on landing pages and lead-capture flows with growth teams.',
  },
  {
    title: 'Performance, SEO & AI-Search',
    slug: 'performance-seo-aiseo',
    summary:
      'Core Web Vitals, structured data, technical SEO and GEO/AEO, to help Google, ChatGPT and Perplexity find you, understand you and bring you up.',
    details:
      'I focus on LCP, script loading, caching, image optimization, semantic HTML and schema markup that help search engines and AI tools understand your site.',
  },
  {
    title: 'Astro & Headless CMS Platforms',
    slug: 'astro-headless-cms-websites',
    summary:
      'Fast, SEO-friendly sites on Astro and Sanity. Marketing can publish without filing a ticket, and developers can sleep.',
    details:
      'Ideal for SaaS marketing sites, content hubs and company platforms that need speed, clean editing workflows and long-term maintainability.',
  },
  {
    title: 'CMS Platform Migrations',
    slug: 'wordpress-development-migration',
    summary:
      'Moving house between Webflow, WordPress and headless stacks, with SEO-safe redirects so your rankings make the trip too.',
    details:
      'I plan content models, rendering strategy and redirects so teams move platforms without losing search value or editor confidence.',
  },
  {
    title: 'Product Design & UX',
    slug: 'product-design-ux',
    summary:
      'User flows, wireframes, prototypes and design systems, drawn by someone who also has to build them.',
    details:
      'I turn feature ideas into flows and prototypes, then carry them through to production UI, so design intent survives the build.',
  },
  {
    title: 'React & Product UI Engineering',
    slug: 'nextjs-react-development',
    summary:
      'Reusable components and product interfaces in React, Next.js, Angular and React Native. Like LEGO, but safer to step on.',
    details:
      'I build component libraries, responsive views and app screens with modern React and TypeScript practices, across web and mobile.',
  },
  {
    title: 'GSAP Motion & Interactive UI',
    slug: 'gsap-animations-interactive-ui',
    summary:
      'Scroll effects and interactions with GSAP and Lenis that earn a "whoa" and still respect the performance budget.',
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
    result: [],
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
    result: [],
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
      'Measurement: designed the GA4 + Google Tag Manager setup, with custom events and conversion tracking.',
      'Experimentation: ran A/B tests on landing pages and lead-capture flows with Optimizely.',
    ],
    result: [],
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
      'Architecture: evaluated Next.js and moved the platform to Astro + Sanity CMS.',
      'Content: content modelling, rendering strategy and SEO-safe redirects.',
      'Performance & SEO: technical audits, structured data for search and AI-search visibility, and GSAP/Lenis motion within a performance budget.',
      'Earlier: led the Webflow → WordPress migration, building custom themes and plugins.',
    ],
    result: [],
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
