export const templates = [
  {
    id: "saas-dashboard-pro",
    slug: "saas-dashboard-pro",
    title: "SaaS Dashboard Pro",
    description: "A modern, highly converting dashboard template for SaaS applications.",
    category: "saas",
    image: "/images/saas-dashboard.jpg",
    price: 49,
    features: [
      "Authentication ready",
      "Billing & Payments integration UI",
      "Dark mode support",
      "Responsive design",
      "React + Tailwind CSS",
      "Charts and Graphs components"
    ],
    useCases: [
      "B2B SaaS platforms",
      "Analytics dashboards",
      "Admin panels",
      "Internal tools"
    ],
    faqs: [
      {
        question: "Is this template fully responsive?",
        answer: "Yes, it is designed with mobile-first principles using Tailwind CSS."
      },
      {
        question: "Does it include a backend?",
        answer: "This is a frontend template, but it's structured to easily integrate with any backend."
      }
    ]
  },
  {
    id: "ai-startup-landing",
    slug: "ai-startup-landing",
    title: "AI Startup Landing",
    description: "Launch your AI tool with a sleek, dark-themed landing page designed to capture leads.",
    category: "ai-startup",
    image: "/images/ai-startup.jpg",
    price: 39,
    features: [
      "High-converting hero section",
      "Animated components",
      "Pricing tables",
      "Testimonial sliders",
      "Waitlist form UI"
    ],
    useCases: [
      "AI application waitlists",
      "New product launches",
      "Tech startups"
    ],
    faqs: [
      {
        question: "Can I customize the colors easily?",
        answer: "Absolutely, all colors are defined in the Tailwind configuration."
      }
    ]
  },
  {
    id: "creative-portfolio",
    slug: "creative-portfolio",
    title: "Creative Portfolio Minimal",
    description: "Showcase your work with this clean, minimalist portfolio template.",
    category: "portfolio",
    image: "/images/portfolio.jpg",
    price: 29,
    features: [
      "Masonry grid layout",
      "Project detail pages",
      "About me section",
      "Contact form",
      "SEO optimized structure"
    ],
    useCases: [
      "Freelance designers",
      "Photographers",
      "Web developers",
      "Agencies"
    ],
    faqs: [
      {
        question: "How do I add my projects?",
        answer: "Simply update the JSON data file or connect it to your favorite headless CMS."
      }
    ]
  }
];

export const categories = [
  { id: "saas", name: "SaaS", slug: "saas", description: "Templates for software as a service businesses." },
  { id: "ai-startup", name: "AI Startup", slug: "ai-startup", description: "Modern templates for AI tools and startups." },
  { id: "portfolio", name: "Portfolio", slug: "portfolio", description: "Showcase your work with creative portfolios." }
];
