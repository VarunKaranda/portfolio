// ============================================================
// lib/data.ts — All portfolio content typed and structured
// Single Source of Truth: Varun Karanda's Approved ATS Resume
// ============================================================

export const personalInfo = {
  name: "Varun Karanda",
  title: "Senior Frontend Engineer",
  headline:
    "Senior Frontend Engineer | AI-Native Engineering | React.js | JavaScript | TypeScript | Redux | Scalable Web Applications",
  taglines: [
    "Senior Frontend Engineer",
    "React.js & TypeScript Specialist",
    "State-Scale Architecture (35M+ Citizens)",
    "150+ REST API Integrations",
    "AI-Assisted Workflow Pioneer",
  ],
  email: "varunkaranda@gmail.com",
  secondaryEmail: "karandavarun@gmail.com",
  phone: "+91 80759 72279",
  location: "Kannur, Kerala, India",
  linkedin: "https://www.linkedin.com/in/varun-karanda/",
  portfolio: "https://portfolio-tau-inky-33.vercel.app/",
  resumeUrl: "/Varun_Karanda_Resume_Optimized.pdf",
  summary:
    "Senior Frontend Engineer with 5+ years of experience building high-performance, accessible web applications using React.js, JavaScript (ES6+), and TypeScript. Core contributor to a state-scale e-governance platform serving 35M+ citizens, contributing to 150+ REST API integrations, complex multi-step form workflows, and production debugging. Experienced in leading feature delivery, mentoring frontend developers, developing shared component libraries, and optimizing application performance. Embraces AI-native engineering practices using tools such as Claude Code, OpenAI Codex, and Google Antigravity to accelerate development, refactoring, testing, and debugging while maintaining code quality and engineering standards.",
};

export const stats = [
  { label: "Years Experience", value: 5, suffix: "+" },
  { label: "Citizens Supported", value: 35, suffix: "M+" },
  { label: "REST APIs Integrated", value: 150, suffix: "+" },
  { label: "Local Governance Modules", value: 15, suffix: "+" },
];

export const skills = {
  Frontend: [
    "React.js",
    "JavaScript (ES6+)",
    "TypeScript",
    "React Hooks",
    "Redux Toolkit",
    "Redux-Saga",
    "React Hook Form",
    "Next.js",
  ],
  "UI & Styling": [
    "Tailwind CSS",
    "Chakra UI",
    "Styled Components",
    "HTML5",
    "CSS3",
  ],
  "Backend & APIs": [
    "Node.js",
    "Python (Flask, Django)",
    "SQL",
    "REST APIs",
    "API Integration",
  ],
  "Tools & Infrastructure": [
    "Git",
    "GitHub",
    "Redis",
    "AWS S3",
    "Puppeteer",
    "K9s",
  ],
  "Testing & Quality": [
    "Vitest",
    "Unit Testing",
    "Component Testing",
    "Test-Driven Debugging",
  ],
  "AI & AI-Assisted Dev": [
    "Claude Code (CLI)",
    "OpenAI Codex (CLI)",
    "Google Antigravity (CLI)",
    "LangChain",
    "LLM Concepts",
    "Agentic AI",
  ],
  "AI & Emerging Technologies": [
    "Claude (Anthropic)",
    "Generative AI",
    "Prompt Engineering",
    "Context Management",
    "Model Context Protocol (MCP)",
    "Tool Use",
    "Agentic AI Workflows",
    "AI Application Evaluation",
    "AI Security",
    "Responsible AI Development",
  ],
  "Engineering Practices": [
    "Agile",
    "Code Review",
    "Responsive Design",
    "Accessibility",
    "Debugging",
    "Problem Solving",
  ],
};

export type SkillCategory = keyof typeof skills;

export const experience = [
  {
    company: "Edstem Technologies Pvt. Ltd.",
    location: "Kochi, Kerala, India",
    roles: [
      {
        title: "Software Engineer 2",
        period: "May 2024 – Present",
        current: true,
        bullets: [
          "Delivered end-to-end frontend solutions powering both citizen services and government employee workflows on a state-scale e-governance platform, establishing scalable state architecture and reusable UI patterns.",
          "Owned frontend integration and optimization of core citizen record registration workflows, ensuring robust data validation, accessibility, and high availability for 35M+ users.",
          "Integrated 150+ REST APIs across distributed service modules, implementing resilient centralized error handling and diagnosing production anomalies using K9s and Kubernetes cluster logs.",
          "Partnered in building an asynchronous document generation microservice utilizing Puppeteer, Redis, and AWS S3; implemented Redis job deduplication and S3 caching strategies that cut certificate retrieval times from multi-second rendering to sub-second responses under peak traffic.",
          "Led and mentored a frontend team of 8 engineers, conducting structured code reviews with a 24–48 hour turnaround, and collaborating with backend and QA teams to maintain rigorous release quality.",
          "Leveraged AI-assisted development tools including Claude Code, OpenAI Codex, and Google Antigravity to accelerate component scaffolding, complex refactoring, test creation, and edge-case debugging.",
        ],
      },
      {
        title: "Software Engineer",
        period: "Jun 2022 – Apr 2024",
        current: false,
        bullets: [
          "Engineered and maintained a centralized React component library adopted across multiple platform modules, standardizing design tokens and UI consistency while reducing code duplication.",
          "Engineered dynamic multi-step registration forms with complex validation rules and role-based access controls using React Hook Form and Redux-Saga, decreasing user validation errors by ~20%.",
          "Integrated RESTful APIs across core service modules, managing complex asynchronous side effects via Redux-Saga and contributing to platform-wide error-handling patterns.",
        ],
      },
      {
        title: "Junior Software Engineer",
        period: "Jun 2021 – May 2022",
        current: false,
        bullets: [
          "Developed interactive client-facing features for an expert consultation marketplace (RecSperts – USA) using React.js, implementing multi-criteria search filters, real-time booking flows, and provider analytics dashboards.",
          "Constructed compliance and risk visualization dashboards for an Australian enterprise cybersecurity platform (Crown Jewel), rendering complex asset-protection metrics into responsive, digestible visual panels.",
        ],
      },
    ],
  },
  {
    company: "My Softnet",
    location: "Kerala, India",
    roles: [
      {
        title: "Frontend Intern",
        period: "Nov 2020 – May 2021",
        current: false,
        bullets: [
          "Developed responsive, accessible UI components using React.js, HTML5, and CSS3, translating design mockups into pixel-perfect interfaces with cross-browser compatibility.",
          "Collaborated with senior engineers to identify and resolve REST API integration discrepancies in a production environment and assisted in agile feature release cycles.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: "egov-platform",
    name: "State-Scale E-Governance Platform",
    tag: "Public Sector",
    tech: [
      "React.js",
      "JavaScript",
      "Redux-Saga",
      "React Hook Form",
      "Tailwind CSS",
      "REST APIs",
    ],
    metrics: [
      { label: "Citizens Supported", value: "35M+" },
      { label: "REST APIs Integrated", value: "150+" },
      { label: "Governance Modules", value: "15+" },
    ],
    description:
      "Implemented high-throughput, multi-step application workflows with dynamic role-based permissions and real-time status tracking, supporting 35M+ citizens and departmental employees across 15+ local governance modules.",
    highlights: [
      "Delivered end-to-end frontend solutions powering both citizen services and departmental employee workflows.",
      "Engineered accessible, reusable form components adhering to government digital design standards, reducing user input errors and submission latency.",
      "Architected complex multi-step validation and role-based state flows with Redux-Saga and React Hook Form.",
      "Monitored and resolved production anomalies with K9s and Kubernetes cluster logs.",
    ],
    featured: true,
    badge: "Flagship Production System",
    category: "Full Lifecycle Frontend Architecture",
  },
  {
    id: "pdf-service",
    name: "High-Performance PDF & Certificate Generation Service",
    tag: "Infrastructure",
    tech: [
      "Node.js",
      "Puppeteer",
      "Redis",
      "AWS S3",
      "Docker",
      "Kubernetes",
    ],
    metrics: [
      { label: "Retrieval Latency", value: "< 1s (Sub-second)" },
      { label: "Architecture", value: "Asynchronous Pipeline" },
      { label: "Optimization", value: "Deduplication & S3 Cache" },
    ],
    description:
      "Designed an asynchronous document rendering pipeline utilizing Puppeteer cluster workers, handling high-volume certificate processing under peak state traffic. Implemented hash-based Redis caching and AWS S3 storage strategies, eliminating redundant document generation and reducing retrieval latency from multiple seconds to sub-second responses.",
    highlights: [
      "Offloaded CPU-intensive headless browser rendering from main API threads into dedicated background workers.",
      "Engineered deterministic hashing for request deduplication in Redis, eliminating redundant concurrent PDF generations.",
      "Stored generated artifacts in AWS S3 with CDN pre-signed caching, delivering sub-second download response times.",
      "Packaged and scaled as Dockerized microservices monitored via Kubernetes and K9s.",
    ],
    pipelineSteps: [
      { step: "01", title: "Client Request", desc: "Citizen applies for certificate via React frontend" },
      { step: "02", title: "Redis Queue", desc: "Deduplication check & asynchronous job enqueueing" },
      { step: "03", title: "Puppeteer Cluster", desc: "Headless Chrome workers render pixel-perfect PDF" },
      { step: "04", title: "AWS S3 & CDN", desc: "Secure artifact upload & cached sub-second retrieval" },
    ],
    featured: true,
    badge: "Distributed Microservice",
    category: "High-Throughput Infrastructure",
  },
  {
    id: "recsperts",
    name: "RecSperts – Expert Consultation Marketplace",
    tag: "USA Client",
    tech: ["React.js", "JavaScript", "Redux", "REST APIs", "Tailwind CSS"],
    metrics: [
      { label: "Market", value: "USA" },
      { label: "Core Feature", value: "Multi-Criteria Search" },
      { label: "UI Library", value: "Reusable Component System" },
    ],
    description:
      "Delivered a multi-category marketplace platform connecting service providers with users, implementing authentication, real-time booking workflows, and client review systems. Constructed reusable UI components and analytics dashboards for provider insights, delivering scalable marketplace functionality with a consistent, responsive design.",
    highlights: [
      "Built multi-criteria faceted search filters allowing users to discover vetted consultants in real-time.",
      "Designed interactive provider analytics dashboards displaying booking conversions, client ratings, and earnings.",
      "Engineered secure, step-by-step booking and scheduling workflows integrated with backend REST APIs.",
    ],
    featured: false,
    badge: "Commercial Marketplace",
    category: "Full-Featured SaaS",
  },
  {
    id: "crown-jewel",
    name: "Crown Jewel – Enterprise Cyber Resilience System",
    tag: "Australia Client",
    tech: [
      "React.js",
      "JavaScript",
      "Data Visualization",
      "REST APIs",
    ],
    metrics: [
      { label: "Market", value: "Australia" },
      { label: "Focus", value: "Asset Risk & Telemetry" },
      { label: "Stakeholders", value: "Enterprise Executives" },
    ],
    description:
      "Built interactive compliance monitoring and security posture dashboards, rendering complex multi-dimensional asset risk metrics into digestible panels for stakeholders. Developed responsive telemetry views and automated compliance report generation for enterprise executive reviews.",
    highlights: [
      "Translated complex cyber risk vulnerability formulas into intuitive visual scorecards and risk heatmaps.",
      "Engineered responsive telemetry monitors with automated tabular and graphical export capabilities.",
      "Maintained zero-latency UI responsiveness during large-scale enterprise asset data refreshes.",
    ],
    featured: false,
    badge: "Enterprise Security",
    category: "Interactive Data Visualization",
  },
];

export const aiEngineeringData = {
  sectionTitle: "AI-Assisted Engineering & Workflow Innovation",
  sectionSubtitle:
    "How modern AI developer tooling accelerates everyday production engineering, paired with active exploration of agentic LLM architectures.",
  tools: [
    {
      name: "Claude Code (CLI)",
      category: "Daily Workflow Tooling",
      role: "Terminal-Native Agentic Engineering",
      description:
        "Leveraged inside production terminal environments for accelerated refactoring, large-scale codebase semantic searches, automated unit test generation, and pull request preparation.",
      useCases: [
        "Complex multi-file refactoring across React component hierarchies",
        "Vitest unit test scaffolding with edge-case branch coverage",
        "AST code transformation and deprecation remediation",
      ],
      tag: "Active Daily Use",
    },
    {
      name: "OpenAI Codex (CLI)",
      category: "Daily Workflow Tooling",
      role: "Context-Aware Autocompletion & Linting",
      description:
        "Employed for rapid function boilerplate creation, typed schema validations (Yup/Zod), and instant algorithmic optimization during complex form lifecycle handling.",
      useCases: [
        "Rapid validation schema generation for 150+ API payloads",
        "Regex and data sanitization pattern generation",
        "Repetitive boilerplate minimization in Redux slice definitions",
      ],
      tag: "Active Daily Use",
    },
    {
      name: "Google Antigravity (CLI)",
      category: "Daily Workflow Tooling",
      role: "Multi-Agent System Orchestration",
      description:
        "Utilized for end-to-end autonomous coding tasks, project-level architectural analysis, and systematic regression verification across multi-repo environments.",
      useCases: [
        "Repository-wide health checks and type consistency auditing",
        "Automated regression diagnostics and dependency conflict resolution",
        "System documentation distillation and ATS compliance verification",
      ],
      tag: "Active Daily Use",
    },
  ],
  exploratoryTech: [
    {
      name: "LangChain",
      focus: "Chains & Memory",
      description:
        "Hands-on architectural exploration of LCEL (LangChain Expression Language), contextual document retrieval (RAG), and stateful conversational memory buffers for frontend assistants.",
      status: "Active Exploration",
    },
    {
      name: "LLM Orchestration & Prompts",
      focus: "Structured Outputs",
      description:
        "Evaluating prompt engineering techniques, JSON-mode structured schema responses, and model fine-tuning evaluations to bridge LLM outputs reliably into typed TypeScript frontends.",
      status: "Active Exploration",
    },
    {
      name: "Agentic AI Workflows",
      focus: "Tool Calling & ReAct",
      description:
        "Prototyping multi-step autonomous agents equipped with web search and API execution tools, following the ReAct (Reasoning + Acting) and human-in-the-loop patterns.",
      status: "Active Exploration",
    },
  ],
};

export interface Certification {
  name: string;
  issuer: string;
  link: string;
  credentialId: string;
  verified: boolean;
  issuedDate?: string;
  expiryDate?: string;
  certificateImage?: string;
}

export const certifications: Certification[] = [
  {
    name: "Claude Certified Developer - Foundations",
    issuer: "Anthropic",
    link: "https://www.credly.com/badges/1af45c2a-1a04-4671-bb79-3fc4fa32a8d0",
    credentialId: "1af45c2a-1a04-4671-bb79-3fc4fa32a8d0",
    verified: true,
    issuedDate: "Dec 2026",
    expiryDate: "Dec 2027",
    certificateImage: "/certificates/ccdv-f-certificate.jpeg",
  },
  {
    name: "Microsoft Azure AI Fundamentals (AI-900)",
    issuer: "Microsoft",
    link: "https://learn.microsoft.com/api/credentials/share/en-us/varunkaranda/34BE79F88F323A65?sharingId=8ABD49D609BE9A1B",
    credentialId: "34BE79F88F323A65",
    verified: true,
  },
  {
    name: "Claude Code in Action",
    issuer: "Anthropic",
    link: "https://verify.skilljar.com/c/58wqspn5esze",
    credentialId: "58wqspn5esze",
    verified: true,
  },
  {
    name: "Gemini CLI: Code & Create with an Open-Source Agent",
    issuer: "Google",
    link: "",
    credentialId: "Completed Training",
    verified: false,
  },
  {
    name: "Agent Skills with Anthropic",
    issuer: "Anthropic",
    link: "",
    credentialId: "Completed Training",
    verified: false,
  },
  {
    name: "Agentic AI",
    issuer: "DeepLearning.AI",
    link: "https://learn.deeplearning.ai/certificates/70d5085a-8f64-4675-9151-9f87d6aab875?usp=sharing",
    credentialId: "70d5085a-8f64-4675-9151-9f87d6aab875",
    verified: true,
  },
  {
    name: "LangChain for LLM Application Development",
    issuer: "DeepLearning.AI / Andrew Ng",
    link: "",
    credentialId: "Completed Course",
    verified: false,
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  university: "Cochin University of Science and Technology",
  college: "College of Engineering Trikaripur, Kerala, India",
  location: "Kerala, India",
  years: "2010 – 2014",
};
