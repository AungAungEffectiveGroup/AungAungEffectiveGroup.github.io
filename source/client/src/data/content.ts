// Draft website content: offerings require company confirmation before publication.
// Project entries are illustrative archetypes, not completed company projects.
// Resource entries are original samples, not verified company publications.

export const services: {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
}[] = [
  {
    id: "structural-engineering",
    number: "01",
    title: "Structural Engineering",
    short: "Clear structural thinking, from concept to detail.",
    description:
      "Structural concepts, design development, and buildable detailing. A considered approach connects architectural intent with the realities of materials, loading, and construction — from the first concept to the final connection.",
    deliverables: [
      "Structural concept studies",
      "Design calculations and drawings",
      "Detailing and coordination reviews",
      "Technical responses during construction",
    ],
  },
  {
    id: "civil-infrastructure",
    number: "02",
    title: "Civil & Infrastructure",
    short: "A considered foundation for connected places.",
    description:
      "Site development and infrastructure planning shaped around terrain, access, drainage, and utilities. Bringing site constraints into the conversation early creates a clearer foundation for connected, practical places.",
    deliverables: [
      "Site feasibility and constraint reviews",
      "Grading and drainage concepts",
      "Access and utility coordination",
      "Civil design documentation",
    ],
  },
  {
    id: "mep-engineering",
    number: "03",
    title: "MEP Engineering",
    short: "Building systems planned to work together.",
    description:
      "Mechanical, electrical, and plumbing systems considered as a connected whole. Coordinated design balances occupant needs, spatial integration, and maintenance access, making room for every system to work effectively.",
    deliverables: [
      "Building systems concept studies",
      "Coordinated services layouts",
      "Equipment and space requirements",
      "Design review and technical documentation",
    ],
  },
  {
    id: "project-consultancy",
    number: "04",
    title: "Project Consultancy",
    short: "Clarity at the decisions that shape a project.",
    description:
      "Technical guidance through project definition, design review, and delivery planning. Clear responsibilities, informed options, and visible design decisions help teams find a considered path through complexity.",
    deliverables: [
      "Project brief and scope development",
      "Technical option assessments",
      "Design coordination workshops",
      "Risk and decision tracking",
    ],
  },
];

export const projects: {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  scope: string[];
  approach: string;
}[] = [
  {
    id: "commercial-spaces",
    title: "Commercial spaces",
    category: "Commercial",
    image: "/images/project-commercial.jpg",
    description:
      "Adaptable workplaces where structure, comfort, and flexible building systems come together.",
    scope: [
      "Flexible structural layouts",
      "Integrated building services",
      "Access and maintenance planning",
    ],
    approach:
      "Explore how structural grids, service zones and occupancy requirements can support practical spaces that accommodate change.",
  },
  {
    id: "connected-infrastructure",
    title: "Connected infrastructure",
    category: "Infrastructure",
    image: "/images/project-infrastructure.jpg",
    description:
      "The essential connections that bring movement, water management, and everyday places into balance.",
    scope: [
      "Site constraints and levels",
      "Drainage and utility interfaces",
      "Access and construction sequencing",
    ],
    approach:
      "Establish the site context first, then test the relationships between movement, water management, existing assets and future use.",
  },
  {
    id: "industrial-environments",
    title: "Industrial environments",
    category: "Industrial",
    image: "/images/project-industrial.jpg",
    description:
      "Purposeful environments that connect operational needs with robust structure and coordinated services.",
    scope: [
      "Equipment and operational requirements",
      "Structural and services interfaces",
      "Maintenance and expansion allowances",
    ],
    approach:
      "Start with the operational brief and map equipment loads, service needs and access requirements before developing coordinated design options.",
  },
  {
    id: "residential-settings",
    title: "Residential settings",
    category: "Residential",
    image: "/images/project-residential.jpg",
    description:
      "Thoughtful residential spaces shaped by the site, the structure, and the people who will call them home.",
    scope: [
      "Structural concept and site response",
      "Water and building services coordination",
      "Buildability and maintenance considerations",
    ],
    approach:
      "Align the architectural brief with site information and coordinated engineering concepts, keeping everyday use and long-term care in view.",
  },
];

export const books: {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  pages: string;
  description: string;
  file: string;
  chapters: string[];
}[] = [
  {
    id: "project-brief-checklist",
    title: "Project Brief Checklist",
    subtitle: "A clearer starting point for your next project.",
    category: "Project planning",
    pages: "5 min read",
    description:
      "A free, original sample guide to defining outcomes, gathering site information and recording the decisions a design team needs. General information only.",
    file: "/resources/project-brief-checklist.md",
    chapters: [
      "Define the outcome",
      "Describe the site",
      "Make requirements testable",
      "Set roles and boundaries",
      "Prepare the first conversation",
    ],
  },
  {
    id: "structural-design-primer",
    title: "Structural Design Primer",
    subtitle: "Understand the questions behind a structural concept.",
    category: "Engineering fundamentals",
    pages: "5 min read",
    description:
      "A free, original sample guide to load paths, structural systems and the information behind informed design discussions. General information only.",
    file: "/resources/structural-design-primer.md",
    chapters: [
      "Follow the load path",
      "Understand the demands",
      "Compare systems thoughtfully",
      "Include the ground",
      "Ask better design questions",
    ],
  },
  {
    id: "coordinating-building-systems",
    title: "Coordinating Building Systems",
    subtitle: "Bring structure, space and services into one conversation.",
    category: "Design coordination",
    pages: "5 min read",
    description:
      "A free, original sample guide to system interfaces, shared space requirements and practical coordination reviews. General information only.",
    file: "/resources/coordinating-building-systems.md",
    chapters: [
      "Agree the coordination basis",
      "Reserve space early",
      "Make interfaces visible",
      "Review beyond clashes",
      "Close the information loop",
    ],
  },
];

export const ebookCatalog: {
  number: string;
  title: string;
  status: "free" | "paid" | "coming-soon";
  cover?: string;
  file?: string;
  sampleFile?: string;
  price?: string;
  description?: string;
  about?: string;
  chapters?: string[];
}[] = [
  {
    number: "01",
    title: "AutoCAD Express Tools User Reference Guide",
    status: "free",
    cover: "/books/autocad-express-tools-cover.png",
    file: "/books/01-autocad-express-tools-user-reference-guide.pdf",
    sampleFile: "/books/01-autocad-express-tools-sample-chapter-block.pdf",
    description:
      "A practical reference guide to AutoCAD Express Tools, organised by category with command-focused explanations for everyday CAD workflows.",
    chapters: [
      "Block tools",
      "Text tools",
      "Layout tools",
      "Dimension tools",
      "Selection tools",
      "Modify tools",
      "Drawing and Hatch tools",
      "File and Drawing Management",
      "Web tools",
      "Tools and Customization",
      "Command Reference",
    ],
  },
  {
    number: "02",
    title: "CAD Manager Handbook",
    status: "paid",
    cover: "/books/cad-manager-handbook-cover.png",
    price: "MMK 20,000",
    description:
      "A practical professional CAD management guide for Design Office standards, workflow, project setup, quality control and team development.",
    sampleFile: "/books/cad-manager-handbook-sample-chapters.pdf",
    about:
      "Written by Aung Myat Kyaw and published by Effective Engineering Group, this first-edition 2026 handbook addresses the everyday systems problems that affect Design Offices: inconsistent layer names, missing or inconsistent files, different templates, and project close-out issues. It presents a structured path from CAD Manager roles and standards through templates, file management, backup, software deployment, automation, quality control and team training. The sample edition is for educational use and may require Pyidaungsu Font for accurate Myanmar text rendering.",
    chapters: [
      "1. CAD Manager Role and Responsibilities — workflow, skill map and KPIs",
      "2. Creating CAD Standards — layers, styles, title blocks and DWS checks",
      "3. Templates and Content Library — DWT, blocks, tool palettes and plot styles",
      "4. File/Folder Structure and Project Setup — naming, Xrefs and Sheet Set Manager",
      "5. Version Control, Backup and Data Security — revision, access and recovery",
      "6. Software Deployment, License and Update — installation, licensing and hardware",
      "7. Automation and Customization — scripts, LISP, Action Recorder and batch publishing",
      "8. Quality Control and Drawing Review — checklists, errors, audit and file health",
      "9. Training, Onboarding and Team Management — onboarding, roadmap, assessment and support",
      "Appendices — checklists, glossary and command quick reference",
    ],
  },
  {
    number: "03",
    title: "Mastering AutoCAD Power User Guide — Volume 1",
    status: "free",
    cover: "/books/autocad-power-user-guide-volume-1-cover.png",
    file: "/books/03-autocad-power-user-guide-volume-1.pdf",
    description:
      "A practical, workflow-oriented guide to AutoCAD Objects, Properties and Layers for experienced Modellers and Drafters progressing toward Power User level.",
    about:
      "This is not a beginner guide. It is written for AutoCAD users with hands-on experience who want to progress toward Power User level by connecting Objects, Information, Standards, Workflow, Output and Quality Control. English AutoCAD technical terms are preserved with Myanmar explanations, and Volume 1 can be studied on its own or as part of the complete Mastering AutoCAD Power User Guide set.",
    chapters: [
      "Chapter 01 — Understanding AutoCAD Objects",
      "Chapter 02 — Layers",
      "Chapter 03 — Object Selection, Filtering & Management",
    ],
  },
  {
    number: "03.2",
    title: "Mastering AutoCAD Power User Guide — Volume 2: Text, Blocks & Dimensions",
    status: "paid",
    description: "Paid volume — Chapters 04–06: Text, Blocks & Dimensions.",
  },
  {
    number: "03.3",
    title: "Mastering AutoCAD Power User Guide — Volume 3: Xrefs, Fields & Dynamic Information",
    status: "paid",
    description: "Paid volume — Chapters 07–08: Xrefs, Fields & Dynamic Information.",
  },
  {
    number: "03.4",
    title: "Mastering AutoCAD Power User Guide — Volume 4: Professional CAD Standards & Automation",
    status: "paid",
    description: "Paid volume — Chapters 09–11: Professional CAD Standards & Automation.",
  },
  {
    number: "03.5",
    title: "Mastering AutoCAD Power User Guide — Volume 5: Plot, Publish, Troubleshooting & Quality Control",
    status: "paid",
    description: "Paid volume — Chapters 12–13: Plot, Publish, Troubleshooting & Quality Control.",
  },
  { number: "05", title: "Autodesk Revit Power User Guide", status: "coming-soon" },
  { number: "06", title: "Navisworks Manage User Reference Guide", status: "coming-soon" },
  { number: "07", title: "YQArch AutoCAD Plugin User Reference Guide", status: "coming-soon" },
  { number: "08", title: "BIM Modeller Handbook", status: "coming-soon" },
  { number: "09", title: "What and Why BIM?", status: "coming-soon" },
  { number: "10", title: "100 BIM Problems: How to Solve Them — Vol. 1 & 2", status: "coming-soon" },
  { number: "11", title: "Co-Working With Multi-AI", status: "coming-soon" },
  { number: "12", title: "Multi-AI Edge", status: "coming-soon" },
  { number: "13", title: "Getting Started with Tekla Structures", status: "coming-soon" },
  { number: "14", title: "Tekla Structures Steel Detailing Guide for Advanced Users", status: "coming-soon" },
];

export const process: {
  number: string;
  title: string;
  description: string;
}[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Define the brief, understand the site and identify the decisions that matter.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Explore options and develop a considered engineering direction around the project requirements.",
  },
  {
    number: "03",
    title: "Coordination",
    description:
      "Align disciplines, resolve interfaces and keep assumptions and responsibilities visible.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Bring the agreed design into clear documentation, with a defined route for technical questions.",
  },
];
