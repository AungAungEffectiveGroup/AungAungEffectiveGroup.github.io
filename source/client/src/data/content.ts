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
    pages: "21 pages",
    description:
      "Project ၏ ရည်ရွယ်ချက်၊ scope၊ constraints နှင့် decision များကို စနစ်တကျ သတ်မှတ်နိုင်ရန် ရေးသားထားသော Myanmar technical guide ဖြစ်ပါသည်။ Technical terms များကို English အတိုင်း ထားရှိထားပါသည်။",
    file: "/resources/project-brief-checklist.pdf",
    chapters: [
      "Project Brief နှင့် Outcome ကို သတ်မှတ်ခြင်း",
      "Stakeholder နှင့် Site Information",
      "Scope၊ Exclusions နှင့် Requirements",
      "Roles၊ Risk နှင့် Communication",
      "Review Gate နှင့် Decision Log",
    ],
  },
  {
    id: "structural-design-primer",
    title: "Structural Design Primer",
    subtitle: "Understand the questions behind a structural concept.",
    category: "Engineering fundamentals",
    pages: "21 pages",
    description:
      "Load Path၊ material behaviour၊ stability၊ foundation နှင့် structural coordination တို့ကို အခြေခံမှစ၍ ရှင်းလင်းပေးထားသော Myanmar technical guide ဖြစ်ပါသည်။",
    file: "/resources/structural-design-primer.pdf",
    chapters: [
      "Load Path နှင့် Structural Thinking",
      "Actions၊ Effects နှင့် Material Behaviour",
      "Stability၊ Foundation နှင့် Serviceability",
      "Connections၊ Buildability နှင့် Coordination",
      "Engineering Judgement နှင့် Quality Review",
    ],
  },
  {
    id: "coordinating-building-systems",
    title: "Coordinating Building Systems",
    subtitle: "Bring structure, space and services into one conversation.",
    category: "Design coordination",
    pages: "21 pages",
    description:
      "Structure၊ Architecture နှင့် MEP systems များကို space၊ interface၊ sequence နှင့် issue management အခြေခံဖြင့် coordinate လုပ်နိုင်ရန် ရေးသားထားသော Myanmar technical guide ဖြစ်ပါသည်။",
    file: "/resources/coordinating-building-systems.pdf",
    chapters: [
      "Coordination Basis နှင့် Interface များ",
      "Space Reservation၊ Riser နှင့် Plant Room",
      "Clash Types နှင့် Beyond Clash Detection",
      "Sequence၊ Issue Management နှင့် Review Gates",
      "Site Feedback နှင့် Coordination Summary",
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
    number: "03.1",
    title: "Mastering AutoCAD Power User Guide — Volume 1: AutoCAD Objects, Properties & Layers",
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
    cover: "/books/autocad-power-user-guide-volume-2-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 04–06: Text, Blocks & Dimensions.",
  },
  {
    number: "03.3",
    title: "Mastering AutoCAD Power User Guide — Volume 3: Xrefs, Fields & Dynamic Information",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-3-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 07–08: Xrefs, Fields & Dynamic Information.",
  },
  {
    number: "03.4",
    title: "Mastering AutoCAD Power User Guide — Volume 4: Professional CAD Standards & Automation",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-4-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 09–11: Professional CAD Standards & Automation.",
  },
  {
    number: "03.5",
    title: "Mastering AutoCAD Power User Guide — Volume 5: Plot, Publish, Troubleshooting & Quality Control",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-5-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 12–13: Plot, Publish, Troubleshooting & Quality Control.",
  },
  { number: "04", title: "Autodesk Revit Power User Guide", status: "coming-soon" },
  { number: "05.1", title: "Autodesk Revit MEP User Reference Guide — Volume 1", status: "coming-soon" },
  { number: "05.2", title: "Autodesk Revit MEP User Reference Guide — Volume 2", status: "coming-soon" },
  { number: "06", title: "Navisworks Manage User Reference Guide", status: "coming-soon" },
  { number: "07", title: "Getting Started with Tekla Structures", status: "coming-soon" },
  { number: "08", title: "Tekla Structures Steel Detailing Guide for Advanced User", status: "coming-soon" },
  { number: "09", title: "YQArch AutoCAD Plugin User Reference Guide", status: "coming-soon" },
  { number: "10", title: "Building A Four-Storey Building Using YQArch", status: "coming-soon" },
  { number: "11", title: "What and Why BIM?", status: "coming-soon" },
  { number: "12", title: "BIM Modeller Handbook", status: "coming-soon" },
  { number: "13.1", title: "100 BIM Problems: How to Solve Them — Volume 1", status: "coming-soon" },
  { number: "13.2", title: "100 BIM Problems: How to Solve Them — Volume 2", status: "coming-soon" },
  { number: "14", title: "Microsoft Excel Formula and Function Quick Reference Guide", status: "coming-soon" },
  { number: "15", title: "Co-Working With Multi-AI", status: "coming-soon" },
  { number: "16", title: "Multi-AI Edge", status: "coming-soon" },
];

export const powerUserVolumes: {
  number: string;
  title: string;
  status: "paid";
  cover: string;
  price: string;
  description: string;
  chapters: string[];
}[] = [
  {
    number: "03.2",
    title: "Mastering AutoCAD Power User Guide — Volume 2: Text, Blocks & Dimensions",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-2-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 04–06: Text, Blocks & Dimensions.",
    chapters: [
      "Chapter 04 — Text & Information Management",
      "04.1 Text as an Information Object",
      "04.2 Text Types and Their Appropriate Uses",
      "04.3 Text Style",
      "04.4 ByLayer, ByBlock & Object Override",
      "04.5 Text Properties & Control Relationship",
      "04.6 Text Creation and Placement Workflow",
      "04.7 Multiline Text (MTEXT) Formatting & Layout",
      "04.8 Text Fonts, Display & Portability",
      "04.9 Text Editing, Revision & Content Integrity",
      "04.10 Text Search, Replace & Content Management",
      "04.11 Text Standards, Readability & Consistency",
      "04.12 Text Quality Control & Practical Review",
      "04.13 Chapter Summary & Practical Review",
      "Chapter 05 — Blocks & Attributes",
      "05.1 Understanding Blocks as Reusable Objects",
      "05.2 Block Components & Base Point",
      "05.3 Creating Block Definitions",
      "05.4 Inserting & Placing Blocks",
      "05.5 Block Reference Properties & Layer Interaction",
      "05.6 Editing Block Definitions",
      "05.7 Redefining, Updating & Managing Blocks",
      "05.8 External Block Files & Reusable Block Libraries",
      "05.9 Understanding Block Attributes",
      "05.10 Creating Attribute Definitions",
      "05.11 Inserting & Editing Attribute Values",
      "05.12 Attribute Synchronization, Extraction & Management",
      "05.13 Block & Attribute Standards",
      "05.14 Practical Applications & Quality Control",
      "05.15 Chapter Summary & Practical Review",
      "Chapter 06 — Dimensions & Measurement",
      "06.1 Understanding Dimensions as Drawing Information",
      "06.2 Dimension Types and Their Applications",
      "06.3 Understanding Dimension Styles",
      "06.4 Dimension Style Components",
      "06.5 Dimension Text and Display Control",
      "06.6 Creating Dimensions",
      "06.7 Editing and Managing Dimensions",
      "06.8 Associativity and Dimension Integrity",
      "06.9 Dimension Scale and Annotation Behavior",
      "06.10 Dimension Overrides and System Variables",
      "06.11 Tolerances and Technical Dimensioning",
      "06.12 Dimension Standards and Consistency",
      "06.13 Dimension Quality Control and Troubleshooting",
      "06.14 Chapter Summary & Practical Review",
    ],
  },
  {
    number: "03.3",
    title: "Mastering AutoCAD Power User Guide — Volume 3: Xrefs, Fields & Dynamic Information",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-3-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 07–08: Xrefs, Fields & Dynamic Information.",
    chapters: [
      "Chapter 07 — External References (Xref)",
      "07.1 Understanding External References",
      "07.2 Xref Types and Reference Behavior",
      "07.3 Attaching and Managing Xrefs",
      "07.4 Xref Paths and File Dependencies",
      "07.5 Xref Display and Layer Control",
      "07.6 Xref Update and Reference Management",
      "07.7 Nested Xrefs and Multi-Drawing Coordination",
      "07.8 Xref Editing and Coordination Techniques",
      "07.9 Binding, Detaching and Reference Conversion",
      "07.10 Xref Standards and Project Organization",
      "07.11 Xref Troubleshooting and Quality Control",
      "07.12 Chapter Summary & Practical Review",
      "Chapter 08 — Fields & Dynamic Information",
      "08.1 Understanding Fields as Dynamic Drawing Information",
      "08.2 Fields vs. Ordinary Text vs. Block Attributes",
      "08.3 Field Categories and Available Data Sources",
      "08.4 Creating and Inserting Fields",
      "08.5 Drawing Properties and Custom Drawing Information",
      "08.6 Object-Based Fields and Property Extraction",
      "08.7 Field Formatting, Precision and Display Control",
      "08.8 Field Evaluation and Automatic Update Behavior",
      "08.9 Manual Field Update and System Variables",
      "08.10 Field Expressions and Nested Field Relationships",
      "08.11 Fields in Drawing Information and Documentation",
      "08.12 Fields in Reusable Drawing Workflows",
      "08.13 Practical Field Applications and Workflow Examples",
      "08.14 Field Limitations, Troubleshooting and Data Integrity",
      "08.15 Field Quality Control and Professional Best Practices",
      "08.16 Chapter Summary & Practical Review",
    ],
  },
  {
    number: "03.4",
    title: "Mastering AutoCAD Power User Guide — Volume 4: Professional CAD Standards & Automation",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-4-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 09–11: Professional CAD Standards & Automation.",
    chapters: [
      "Chapter 09 — Professional Template",
      "09.1 Template — What Is It?",
      "09.2 Professional Template Architecture",
      "09.3 Standards Audit",
      "09.4 Drawing Setup Baseline",
      "09.5 Layer Standards in Template",
      "09.6 Linetype & Lineweight Standards",
      "09.7 Text Standard Integration",
      "09.8 Dimension Standard Integration",
      "09.9 Multileader & Annotation Standards",
      "09.10 Blocks & Attributes in Template",
      "09.11 Layout & Paper Space Baseline",
      "09.12 Page Setup & Plot Configuration",
      "09.13 Title Block System",
      "09.14 Annotation Scale & Viewport Scale Strategy",
      "09.15 Template Naming & Version Control",
      "09.16 Template Creation Workflow",
      "09.17 Template Validation",
      "09.18 Template Maintenance",
      "09.19 Template Governance",
      "09.20 Professional Template Checklist",
      "09.21 Chapter Summary & Practical Review",
      "Chapter 10 — CAD Standards & Standardization Workflow",
      "10.1 CAD Standards — What Is It?",
      "10.2 Standardization Fundamentals",
      "10.3 Naming Convention & Object Naming Standards",
      "10.4 Layer Standards",
      "10.5 Linetype & Lineweight Standards",
      "10.6 Text & Annotation Standards",
      "10.7 Dimension Standards",
      "10.8 Block & Attribute Standards",
      "10.9 Drawing Units & Precision Standards",
      "10.10 Annotation & Display Standards",
      "10.11 CAD Standards File (.DWS)",
      "10.12 Standards Checking & Validation",
      "10.13 Check Standards Workflow",
      "10.14 CAD Standards and Existing Drawings",
      "10.15 Company / Project CAD Standard",
      "10.16 Standardization Workflow",
      "10.17 Team / Multi-user CAD Environment",
      "10.18 Standards Governance & Version Control",
      "10.19 Standardization and Professional Template",
      "10.20 Standardization and Drawing Quality Control",
      "10.21 Practical CAD Standards Workflow",
      "10.22 Common CAD Standards Problems",
      "10.23 Power User Standardization Strategy",
      "10.24 Chapter 10 — Professional Workflow Summary",
      "10.25 Practical Review & Checklist",
      "Chapter 11 — CAD Automation & Productivity Workflow",
      "11.1 CAD Automation — What Is It?",
      "11.2 Workflow Analysis Before Automation",
      "11.3 Command-Line Productivity",
      "11.4 Command Aliases & PGP Customization",
      "11.5 Keyboard Shortcuts & Function Keys",
      "11.6 CUI Customization",
      "11.7 Tool Palettes & Reusable Tools",
      "11.8 Action Recorder",
      "11.9 Script Files (.SCR)",
      "11.10 Batch Processing Concepts",
      "11.11 AutoLISP Fundamentals",
      "11.12 AutoLISP Variables & Data Types",
      "11.13 AutoLISP Functions & Expressions",
      "11.14 User-Defined Commands",
      "11.15 Selection Set Automation",
      "11.16 Entity Data & DXF Group Codes",
      "11.17 AutoLISP for Drawing Modification",
      "11.18 Error Handling & Defensive Programming",
      "11.19 DCL & User Interface Concepts",
      "11.20 Automation with Blocks & Attributes",
      "11.21 Batch Drawing Operations",
      "11.22 Data Extraction & Automated Reporting",
      "11.23 Automation Security & Trusted Environment",
      "11.24 Automation Deployment & Team Workflow",
      "11.25 Power User Automation Strategy",
      "11.26 Chapter 11 — Professional Workflow Summary",
      "11.27 Practical Review & Automation Exercises",
    ],
  },
  {
    number: "03.5",
    title: "Mastering AutoCAD Power User Guide — Volume 5: Plot, Publish, Troubleshooting & Quality Control",
    status: "paid",
    cover: "/books/autocad-power-user-guide-volume-5-cover.png",
    price: "MMK 15,000",
    description: "Paid volume — Chapters 12–13: Plot, Publish, Troubleshooting & Quality Control.",
    chapters: [
      "Chapter 12 — Plot & Publish",
      "12.1 Plotting & Publishing — What Is It?",
      "12.2 Understanding the Plotting Environment",
      "12.3 Printer & Plotter Configuration",
      "12.4 Paper Size & Drawing Output Standards",
      "12.5 Plot Area & Plot Offset",
      "12.6 Plot Scale & Fit to Paper",
      "12.7 Plot Style Fundamentals",
      "12.8 CTB Plot Style Configuration",
      "12.9 STB Plot Style Configuration",
      "12.10 Lineweight & Line Appearance in Output",
      "12.11 Transparency, Screening & Special Plot Effects",
      "12.12 Layout-Based Plotting",
      "12.13 Viewport & Viewport Scale for Plotting",
      "12.14 Page Setup Management",
      "12.15 Model Space vs Layout Plotting Strategy",
      "12.16 Plot Preview & Output Interpretation",
      "12.17 PDF Plotting & PDF Configuration",
      "12.18 Multi-Sheet PDF Publishing",
      "12.19 Batch Plotting & Publish Workflow",
      "12.20 Sheet Set Publishing Concepts",
      "12.21 Plotting from External References & Complex Drawings",
      "12.22 Plot Configuration & Reusable Publishing Standards",
      "12.23 Plotting Performance & Output Optimization",
      "12.24 Professional Plot & Publish Workflow",
      "12.25 Chapter 12 — Plot & Publish Summary",
      "12.26 Practical Review & Plotting Exercises",
      "Chapter 13 — Troubleshooting & Quality Control",
      "13.1 Troubleshooting Fundamentals",
      "13.2 Systematic Problem Identification",
      "13.3 Root Cause Analysis & Diagnostic Workflow",
      "13.4 Understanding Symptoms, Causes & Corrective Actions",
      "13.5 Geometry & Object Troubleshooting",
      "13.6 Missing, Invisible & Unexpected Objects",
      "13.7 Duplicate, Overlapping & Unwanted Objects",
      "13.8 Object Selection & Property-Related Problems",
      "13.9 Layer Visibility & Layer State Problems",
      "13.10 ByLayer, ByBlock & Object Override Issues",
      "13.11 Linetype, Lineweight & Object Display Problems",
      "13.12 Missing or Incorrect Fonts",
      "13.13 Text Style & Text Display Troubleshooting",
      "13.14 Dimension & Annotation Problems",
      "13.15 Annotation Scale-Related Issues",
    ],
  },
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
