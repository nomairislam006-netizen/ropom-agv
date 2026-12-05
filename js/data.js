/**
 * Portfolio Data — Nomair Islam Ropom
 * Structured skills and project catalog rendered on skills.html & projects.html.
 */
window.PORTFOLIO_DATA = {
  SKILLS: [
    {
      index: "01",
      category: "Digital Craft",
      title: "Frontend & UI Design",
      summary:
        "Editorial web layouts, component systems, responsive grids, and accessible user interfaces built for clarity and speed.",
      tags: ["HTML5", "CSS3", "JavaScript", "UI Design", "Design Systems", "Responsive UX"]
    },
    {
      index: "02",
      category: "Engineering",
      title: "Backend & App Development",
      summary:
        "Full-stack websites, structured APIs, data persistence, and practical utility applications engineered end-to-end.",
      tags: ["Node.js", "Python", "REST APIs", "Databases", "Web Apps", "Auth Flows"]
    },
    {
      index: "03",
      category: "Data Extraction",
      title: "Web Scraping",
      summary:
        "Resilient data extraction scripts, headless browser automation, and structured JSON/CSV pipelines for real-world datasets.",
      tags: ["Playwright", "Puppeteer", "BeautifulSoup", "DOM Parsing", "ETL Pipelines"]
    },
    {
      index: "04",
      category: "Workflows",
      title: "AI Automation",
      summary:
        "Intelligent workflow orchestration combining LLM processing, prompt routing, webhooks, and automated reporting.",
      tags: ["AI Workflows", "Prompt Engineering", "Webhooks", "Task Automation"]
    },
    {
      index: "05",
      category: "Academic Foundation",
      title: "Civil Technology Foundation",
      summary:
        "Diploma in Engineering (Civil Technology) at Narsingdi Polytechnic Institute (Session: 2025–2026) — structural discipline applied to code.",
      tags: ["Structural Logic", "Blueprint Planning", "Load Thinking", "Precision"]
    }
  ],

  PROJECT_CATEGORIES: ["All", "Web & UI", "Apps", "Scraping & AI"],

  PROJECTS: [
    {
      index: "01",
      title: "Weather & Clothing Planner",
      category: "Apps",
      summary:
        "Personal web app for choosing clothes based on weather conditions, built for quick daily decisions.",
      description:
        "Designed and developed a practical personal web application that reads local micro-weather signals—temperature, humidity, and rain outlook—and recommends appropriate clothing layers without friction.",
      stack: ["Web App", "Weather Logic", "Responsive UI", "Vercel"],
      liveUrl: "https://local-micro-weather-clothing-planne.vercel.app/"
    },
    {
      index: "02",
      title: "True Adam Bogo",
      category: "Web & UI",
      summary:
        "Commercial website built for a friend with bold promotional hierarchy and clean mobile-first UI.",
      description:
        "Crafted a modern commercial storefront experience for True Adam Bogo, balancing strong visual storytelling, clear offer presentation, fast loading performance, and seamless navigation across devices.",
      stack: ["Frontend", "Commercial UI", "JavaScript", "Vercel"],
      liveUrl: "https://true-adam-bogo.vercel.app/"
    },
    {
      index: "03",
      title: "Site Quantity & Unit Estimator",
      category: "Apps",
      summary:
        "Lightweight civil utility app for rapid material estimation, unit conversions, and clean calculation breakdowns.",
      description:
        "Bridges Civil Technology coursework with practical software by turning repetitive material and unit calculations into an instant, zero-error interactive calculator interface.",
      stack: ["JavaScript", "Civil Math", "UI Design", "Local Storage"],
      liveUrl: ""
    },
    {
      index: "04",
      title: "Catalog Price & Availability Scraper",
      category: "Scraping & AI",
      summary:
        "Automated web scraping tool tracking multi-page product listings, price changes, and stock status.",
      description:
        "Built a scheduled extraction pipeline that parses dynamic storefronts, normalizes pricing and availability records, and outputs clean JSON/CSV reports for quick comparison.",
      stack: ["Python", "Playwright", "Data Cleaning", "Automation"],
      liveUrl: ""
    },
    {
      index: "05",
      title: "AI Brief Triage & Reply Assistant",
      category: "Scraping & AI",
      summary:
        "AI automation workflow that categorizes incoming inquiries, extracts scope details, and drafts structured responses.",
      description:
        "Connects form/webhook triggers with structured LLM prompts to summarize client requirements, tag project categories, and prepare clean action items automatically.",
      stack: ["AI Automation", "Webhooks", "Prompt Routing", "JSON Schema"],
      liveUrl: ""
    }
  ]
};
