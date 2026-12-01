export type PastelTone = "cyan" | "peach" | "lavender" | "pink" | "mint";

export interface NavItem {
  label: string;
  href: string;
}

export interface BenefitItem {
  icon: "shield-check" | "calendar-check" | "receipt" | "badge-check";
  title: string;
  text: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  colour: PastelTone;
  icon: "droplet" | "filter" | "thermometer" | "cooking-pot" | "bath" | "wrench";
  title: string;
  footerLabel: string;
  selectOption: string;
  text: string;
}

export interface WhyItem {
  n: string;
  colour: PastelTone;
  title: string;
  text: string;
}

export interface WorkItem {
  tag: string;
  title: string;
  text: string;
  image: string;
  alt: string;
}

export interface TestimonialItem {
  quote: string;
  initials: string;
  name: string;
  location: string;
}

export interface PricingPlan {
  name: string;
  badge?: string;
  price: string;
  bestFor: string;
  includes: string;
  button: string;
  style: "outline" | "purple";
  featured?: boolean;
  preselectService: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const pastelTokens: Record<PastelTone, { bg: string; chip: string }> = {
  cyan: { bg: "#BFE7F1", chip: "#4E9FB5" },
  peach: { bg: "#FCD8AA", chip: "#EE8A3A" },
  lavender: { bg: "#C9CCF8", chip: "#6B67F0" },
  pink: { bg: "#F8CBC4", chip: "#E2707F" },
  mint: { bg: "#AEE0D0", chip: "#3C9C80" },
};

export const siteContent = {
  brand: {
    name: "Pipevora",
    tagline: "Plumbing Solutions. A Better Flow.",
    phoneDisplay: "(512) 555-0147",
    phoneHref: "tel:+15125550147",
    phoneE164: "+15125550147",
    email: "hello@pipevora.com",
    emailHref: "mailto:hello@pipevora.com",
    serviceAreaShort: "Austin, TX",
    serviceAreaFull: "Austin, TX and nearby communities",
    areasServed: [
      "Austin, TX",
      "Round Rock, TX",
      "Cedar Park, TX",
      "Pflugerville, TX",
      "Georgetown, TX",
      "Leander, TX",
      "Bee Cave, TX",
    ],
  },
  seo: {
    title: "Pipevora | Plumbing Solutions in Austin, TX",
    description:
      "From unexpected leaks to planned upgrades, Pipevora delivers dependable plumbing services that keep your home running smoothly. Get clear communication, careful workmanship, and solutions built to last.",
    ogImage: "/images/hero-plumber.jpg",
  },
  nav: {
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Testimonials", href: "/testimonials" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
    ] satisfies NavItem[],
    cta: {
      label: "Book a Service",
      href: "/contact",
    },
  },
  hero: {
    eyebrow: "YOUR LOCAL PLUMBING PARTNER",
    headingLine1: "Plumbing Solutions.",
    headingLine2: "A Better Flow.",
    lead: "From unexpected leaks to planned upgrades, Pipevora delivers dependable plumbing services that keep your home running smoothly. Get clear communication, careful workmanship, and solutions built to last.",
    checklist: [
      "Friendly professionals",
      "Clear estimates",
      "Work done with care",
    ],
    primaryButton: { label: "Book a Service", href: "/contact" },
    secondaryButton: { label: "Watch Our Story", href: "/about" },
    mosaic: {
      leftImage: {
        src: "/images/hero-plumber.jpg",
        alt: "Pipevora plumber working on pipes under a sink",
      },
      noteCard: {
        title: "Clear estimates before work begins",
        text: "Know the recommended work up front.",
      },
      areaCard: {
        title: "Austin, TX",
        text: "Serving Austin and nearby communities.",
      },
      rightImage: {
        src: "/images/hero-portrait.jpg",
        alt: "Smiling Pipevora plumber in blue cap and work jacket",
      },
    },
  },
  benefits: [
    {
      icon: "shield-check",
      title: "Licensed & Insured Professionals",
      text: "Service delivered with care and accountability.",
    },
    {
      icon: "calendar-check",
      title: "Responsive Scheduling",
      text: "Convenient appointment options for everyday plumbing needs.",
    },
    {
      icon: "receipt",
      title: "Upfront Estimates",
      text: "Understand the recommended work before it begins.",
    },
    {
      icon: "badge-check",
      title: "Workmanship You Can Trust",
      text: "Practical solutions and a tidy work area.",
    },
  ] satisfies BenefitItem[],
  about: {
    eyebrow: "WHO WE ARE",
    headingLine1: "Good Service Starts",
    headingLine2: "with Listening.",
    lead: "Plumbing problems can disrupt your whole day. Pipevora makes the process simpler with thoughtful advice, clear next steps, and workmanship focused on the needs of your property. Whether it is a small repair or a larger improvement, we treat every job with attention and respect.",
    button: { label: "Get to Know Pipevora", href: "/about" },
    image: {
      src: "/images/about-pipes.jpg",
      alt: "Close-up of a plumber's hands repairing pipes under a sink",
    },
  },
  services: {
    eyebrow: "WHAT WE DO",
    headingLine1: "Practical Plumbing Help",
    headingLine2: "for Every Day.",
    lead: "From routine maintenance to urgent repairs, explore services designed to protect your home and restore your peace of mind.",
    button: { label: "Explore Services", href: "/services" },
    items: [
      {
        id: "leak-repair",
        slug: "leak-repair",
        colour: "cyan",
        icon: "droplet",
        title: "Leak Detection & Repair",
        footerLabel: "Leak Repair",
        selectOption: "Leak Repair",
        text: "Find the source, limit water waste, and address leaks before they cause more damage.",
      },
      {
        id: "drain-cleaning",
        slug: "drain-cleaning",
        colour: "peach",
        icon: "filter",
        title: "Drain Cleaning",
        footerLabel: "Drain Cleaning",
        selectOption: "Drain Cleaning",
        text: "Clear common blockages and help restore smooth drainage.",
      },
      {
        id: "water-heater",
        slug: "water-heater",
        colour: "lavender",
        icon: "thermometer",
        title: "Water Heater Services",
        footerLabel: "Water Heater Services",
        selectOption: "Water Heater",
        text: "Repair, maintain, or replace water heaters based on your needs and system type.",
      },
      {
        id: "kitchen-plumbing",
        slug: "kitchen-plumbing",
        colour: "pink",
        icon: "cooking-pot",
        title: "Kitchen Plumbing",
        footerLabel: "Kitchen Plumbing",
        selectOption: "Kitchen Plumbing",
        text: "Help with faucets, sinks, garbage disposals, and kitchen water connections.",
      },
      {
        id: "bathroom-plumbing",
        slug: "bathroom-plumbing",
        colour: "mint",
        icon: "bath",
        title: "Bathroom Plumbing",
        footerLabel: "Bathroom Plumbing",
        selectOption: "Bathroom Plumbing",
        text: "Repairs and installations for toilets, showers, tubs, faucets, and fixtures.",
      },
      {
        id: "pipe-repair",
        slug: "pipe-repair",
        colour: "cyan",
        icon: "wrench",
        title: "Pipe Repair & Replacement",
        footerLabel: "Pipe Repair",
        selectOption: "Pipe Repair",
        text: "Resolve damaged, corroded, or leaking pipes with a suitable repair plan.",
      },
    ] satisfies ServiceItem[],
  },
  why: {
    eyebrow: "THE PIPEVORA DIFFERENCE",
    headingLine1: "Reliable Work.",
    headingLine2: "Respectful Service.",
    lead: "You deserve to know what is happening in your home and what it will take to fix it. Our approach keeps you informed from the first conversation to the final check.",
    cards: [
      {
        n: "01",
        colour: "lavender",
        title: "Clear Recommendations",
        text: "We explain the issue and discuss sensible options.",
      },
      {
        n: "02",
        colour: "mint",
        title: "Respect for Your Home",
        text: "We work carefully and clean up the work area.",
      },
      {
        n: "03",
        colour: "peach",
        title: "Solutions That Fit",
        text: "Recommendations are based on your plumbing system and priorities.",
      },
      {
        n: "04",
        colour: "cyan",
        title: "Communication You Can Count On",
        text: "Know what to expect before, during, and after the visit.",
      },
    ] satisfies WhyItem[],
  },
  work: {
    eyebrow: "WORK THAT MAKES A DIFFERENCE",
    headingLine1: "From Plumbing Problems",
    headingLine2: "to Peace of Mind.",
    lead: "Explore examples of common improvements Pipevora can help homeowners plan.",
    items: [
      {
        tag: "Bathroom",
        title: "Bathroom Fixture Refresh",
        text: "Swapped dated fixtures for a new rainfall shower, low-flow toilet, and matching faucets in a Hyde Park bungalow.",
        image: "/images/work-bathroom.jpg",
        alt: "Bright modern bathroom with freestanding tub and wood-panel walls",
      },
      {
        tag: "Kitchen",
        title: "Kitchen Sink & Faucet Upgrade",
        text: "Installed a deep single-basin sink, pull-down faucet, and new shut-off valves for a busy family kitchen.",
        image: "/images/work-kitchen.jpg",
        alt: "Hand turning on a chrome kitchen faucet and sink",
      },
      {
        tag: "Pipes",
        title: "Pipe Repair Project",
        text: "Traced a slab-adjacent leak, replaced a corroded copper section, and pressure-tested the full line.",
        image: "/images/work-pipes.jpg",
        alt: "Close-up of brass pipe valves and fittings",
      },
    ] satisfies WorkItem[],
  },
  testimonials: {
    eyebrow: "CUSTOMER STORIES",
    headingLine1: "Service That Leaves",
    headingLine2: "a Good Impression.",
    lead: "We aim to make every service visit clear, respectful, and dependable.",
    items: [
      {
        quote:
          "“The plumber explained the issue clearly and walked me through every option. The whole process felt straightforward and fair.”",
        initials: "JM",
        name: "Jordan M.",
        location: "South Austin, TX",
      },
      {
        quote:
          "“Booking took two minutes, they showed up on time, and the work area was left spotless. Great communication from start to finish.”",
        initials: "TR",
        name: "Taylor R.",
        location: "Round Rock, TX",
      },
      {
        quote:
          "“They told us what needed fixing now and what could safely wait. No upselling, just honest advice. We’ll use them again.”",
        initials: "CL",
        name: "Casey L.",
        location: "Cedar Park, TX",
      },
    ] satisfies TestimonialItem[],
  },
  pricing: {
    eyebrow: "SIMPLE STARTING OPTIONS",
    heading: "Know What to Expect.",
    lead: "Clear, upfront starting rates for the jobs we do most. You’ll always get a firm quote before any work begins.",
    plans: [
      {
        name: "Basic Repair Visit",
        price: "$149",
        bestFor: "Select minor repairs and an initial assessment.",
        includes:
          "Issue review, recommended next steps, and pricing explanation before additional work.",
        button: "Book a Visit",
        style: "outline",
        preselectService: "Leak Repair",
      },
      {
        name: "Standard Plumbing Service",
        badge: "MOST REQUESTED",
        price: "$249",
        bestFor: "Common repair or fixture-service needs.",
        includes:
          "Assessment, agreed service work, and a basic completion review, subject to the final scope.",
        button: "Book Standard",
        style: "purple",
        featured: true,
        preselectService: "Kitchen Plumbing",
      },
      {
        name: "Advanced Plumbing Work",
        price: "$449",
        bestFor: "More involved jobs that need additional planning or labor.",
        includes:
          "Job assessment, proposed work scope, and a project-specific estimate.",
        button: "Get an Estimate",
        style: "outline",
        preselectService: "Pipe Repair",
      },
    ] satisfies PricingPlan[],
    footnote:
      "Starting rates for standard jobs in the Austin metro area. Parts, after-hours visits, and larger projects are quoted separately.",
  },
  faq: {
    eyebrow: "QUESTIONS & ANSWERS",
    headingLine1: "Frequently Asked",
    headingLine2: "Questions.",
    lead: "Can’t find what you’re looking for? Our team is happy to help with your specific plumbing question.",
    button: { label: "Contact Our Team", href: "/contact" },
    items: [
      {
        id: "emergency-plumbing",
        q: "Do you offer emergency plumbing?",
        a: "Yes. We answer emergency calls 24/7 for burst pipes, major leaks, sewer backups, and no-hot-water situations anywhere in our service area.",
      },
      {
        id: "visit-speed",
        q: "How soon can you visit?",
        a: "Most standard repairs are booked within 24 to 48 hours. For emergencies, a plumber is usually at your door within two hours.",
      },
      {
        id: "estimate-before-work",
        q: "Will I receive an estimate before work begins?",
        a: "Always. Your plumber explains the problem, walks you through your options, and gives you a written price before any work starts.",
      },
      {
        id: "licensed-insured",
        q: "Are your plumbers licensed and insured?",
        a: "Yes. Every Pipevora plumber is licensed by the Texas State Board of Plumbing Examiners, and we carry full general liability and workers’ compensation coverage.",
      },
      {
        id: "free-estimates",
        q: "Do you provide free estimates?",
        a: "Estimates for larger projects like repiping or water heater replacement are free. Diagnostic visits for repairs are credited toward the job if you go ahead.",
      },
      {
        id: "payment-methods",
        q: "What payment methods do you accept?",
        a: "We accept all major credit and debit cards, Apple Pay, Google Pay, checks, and cash. Payment is due once the work is complete and you’re happy with it.",
      },
      {
        id: "warranty",
        q: "Do you warranty your work?",
        a: "All workmanship is covered for 12 months. Parts and fixtures carry the manufacturer’s warranty, and we’ll register them for you where applicable.",
      },
      {
        id: "service-areas",
        q: "Which areas do you serve?",
        a: "We serve Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, and Bee Cave. Not sure if you’re covered? Give us a call.",
      },
    ] satisfies FaqItem[],
  },
  contact: {
    eyebrow: "LET’S GET IT FLOWING",
    heading: "Tell Us What’s Going On.",
    lead: "Have a leak, a stubborn drain, or a plumbing upgrade in mind? Send us a few details and our team will help you understand the next step.",
    serviceOptions: [
      "Leak Repair",
      "Drain Cleaning",
      "Water Heater",
      "Kitchen Plumbing",
      "Bathroom Plumbing",
      "Pipe Repair",
      "Other",
    ],
  },
  footer: {
    description:
      "Pipevora provides practical plumbing solutions for homes and small businesses, with clear communication and care at every step.",
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
} as const;
