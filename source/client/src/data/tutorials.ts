export type TutorialResource = {
  label: string;
  href: string;
  kind: "ebook" | "pdf" | "catalogue";
  note?: string;
};

export type TutorialCourse = {
  slug: string;
  number: string;
  category: string;
  title: string;
  shortTitle: string;
  description: string;
  level: string;
  lessons: number;
  accent: string;
  outcomes: string[];
  lessonsList: string[];
  resources: TutorialResource[];
};

export const tutorials: TutorialCourse[] = [
  {
    slug: "autocad-express-tools",
    number: "01",
    category: "AUTOCAD / PRODUCTIVITY",
    title: "AutoCAD Express Tools",
    shortTitle: "Express Tools",
    description:
      "A practical starting point for discovering the ready-made tools that can make everyday AutoCAD work faster and more consistent.",
    level: "Foundation",
    lessons: 5,
    accent: "Reference first. Practice next.",
    outcomes: [
      "Recognise the most useful Express Tools categories",
      "Choose the right tool for common editing and drawing tasks",
      "Build a repeatable reference habit around commands",
    ],
    lessonsList: [
      "Course introduction and how to use this reference",
      "Block, text and layout productivity tools",
      "Selection, modify and dimension workflows",
      "Drawing, hatch and file-management tools",
      "Command reference and practical next steps",
    ],
    resources: [
      {
        label: "AutoCAD Express Tools User Reference Guide",
        href: "/books/01-autocad-express-tools-user-reference-guide.pdf",
        kind: "ebook",
        note: "Free eBook",
      },
      {
        label: "Sample chapter — Blocks",
        href: "/books/01-autocad-express-tools-sample-chapter-block.pdf",
        kind: "pdf",
      },
      { label: "View the complete Books catalogue", href: "/books", kind: "catalogue" },
    ],
  },
  {
    slug: "cad-manager",
    number: "02",
    category: "CAD MANAGEMENT",
    title: "CAD Manager Foundations",
    shortTitle: "CAD Manager",
    description:
      "A guided introduction to the systems, standards and team habits that help a design office keep CAD work clear, consistent and recoverable.",
    level: "Professional",
    lessons: 5,
    accent: "Better systems. Better drawings.",
    outcomes: [
      "Frame a CAD Manager role around workflow and quality",
      "Identify standards, templates and file-management priorities",
      "Create a practical path for training and review",
    ],
    lessonsList: [
      "The CAD Manager role, responsibilities and KPIs",
      "CAD standards, layers, styles and title blocks",
      "Templates, content libraries and project setup",
      "Version control, backup and data security",
      "Quality control, training and team development",
    ],
    resources: [
      {
        label: "CAD Manager Handbook",
        href: "/books#book-02",
        kind: "ebook",
        note: "Paid edition",
      },
      {
        label: "CAD Manager Handbook sample chapters",
        href: "/books/cad-manager-handbook-sample-chapters.pdf",
        kind: "pdf",
      },
      { label: "Contact about the handbook", href: "/payment", kind: "catalogue" },
    ],
  },
  {
    slug: "autocad-power-user",
    number: "03",
    category: "AUTOCAD / WORKFLOW",
    title: "AutoCAD Power User",
    shortTitle: "Power User",
    description:
      "Move beyond isolated commands and connect objects, properties, standards, output and quality control into a stronger CAD workflow.",
    level: "Intermediate",
    lessons: 5,
    accent: "From commands to workflow.",
    outcomes: [
      "Think about AutoCAD objects as structured information",
      "Use properties, layers and selection as a connected system",
      "Prepare for advanced standards, automation and publishing work",
    ],
    lessonsList: [
      "Understanding AutoCAD objects and information",
      "Layers, properties and object management",
      "Selection, filtering and drawing organisation",
      "Standards, reusable content and automation direction",
      "Plot, publish and quality-control mindset",
    ],
    resources: [
      {
        label: "Power User Guide — Volume 1",
        href: "/books/03-autocad-power-user-guide-volume-1.pdf",
        kind: "ebook",
        note: "Free PDF",
      },
      {
        label: "Power User Guide — Volumes 2–5",
        href: "/books#book-03-volumes",
        kind: "catalogue",
        note: "Paid editions",
      },
      { label: "View the Books catalogue", href: "/books", kind: "catalogue" },
    ],
  },
  {
    slug: "revit-mep",
    number: "04",
    category: "REVIT / MEP",
    title: "Revit MEP Coordination",
    shortTitle: "Revit MEP",
    description:
      "A planned course space for understanding MEP coordination, space reservation and the conversations that prevent downstream clashes.",
    level: "Coming soon",
    lessons: 5,
    accent: "Systems that work together.",
    outcomes: [
      "Understand the coordination questions behind an MEP model",
      "Think about risers, plant rooms and space reservation early",
      "Connect model review with real project decisions",
    ],
    lessonsList: [
      "MEP coordination basis and project information",
      "Space reservation, risers and plant rooms",
      "Interfaces between structure, architecture and services",
      "Review gates, issues and coordination records",
      "Site feedback and coordinated handover",
    ],
    resources: [
      {
        label: "Coordinating Building Systems",
        href: "/resources/coordinating-building-systems.pdf",
        kind: "pdf",
        note: "Free engineering note",
      },
      { label: "View all Books & Resources", href: "/books", kind: "catalogue" },
    ],
  },
  {
    slug: "bim-fundamentals",
    number: "05",
    category: "BIM / COORDINATION",
    title: "BIM Fundamentals",
    shortTitle: "BIM Fundamentals",
    description:
      "Build a clear foundation for BIM thinking: information, coordination, responsibility and better decisions across the project lifecycle.",
    level: "Coming soon",
    lessons: 5,
    accent: "Information with intent.",
    outcomes: [
      "Distinguish a model from a coordinated information workflow",
      "Describe interfaces, responsibilities and review gates",
      "Connect BIM habits to practical engineering delivery",
    ],
    lessonsList: [
      "What BIM is and why it changes project conversations",
      "Information requirements and model responsibilities",
      "Coordination, clash review and issue management",
      "Design decisions, handover and information quality",
      "A practical BIM learning roadmap",
    ],
    resources: [
      {
        label: "Coordinating Building Systems",
        href: "/resources/coordinating-building-systems.pdf",
        kind: "pdf",
        note: "Free engineering note",
      },
      {
        label: "Project Brief Checklist",
        href: "/resources/project-brief-checklist.pdf",
        kind: "pdf",
      },
      { label: "View all Books & Resources", href: "/books", kind: "catalogue" },
    ],
  },
  {
    slug: "navisworks",
    number: "06",
    category: "BIM / REVIEW",
    title: "Navisworks Coordination",
    shortTitle: "Navisworks",
    description:
      "A future course for turning federated model review into useful coordination conversations, issue records and project decisions.",
    level: "Coming soon",
    lessons: 5,
    accent: "Review beyond the clash.",
    outcomes: [
      "Understand the purpose of federated model review",
      "Separate visible clashes from coordination decisions",
      "Record issues in a way teams can act on",
    ],
    lessonsList: [
      "Federation, review scope and model preparation",
      "Clash types and coordination priorities",
      "Search sets, viewpoints and review evidence",
      "Issue ownership, decisions and follow-up",
      "Coordination summary and project handover",
    ],
    resources: [
      {
        label: "Structural Design Primer",
        href: "/resources/structural-design-primer.pdf",
        kind: "pdf",
        note: "Engineering coordination foundation",
      },
      { label: "View the Books catalogue", href: "/books", kind: "catalogue" },
    ],
  },
  {
    slug: "tekla-structures",
    number: "07",
    category: "STRUCTURAL / DETAILING",
    title: "Tekla Structures",
    shortTitle: "Tekla Structures",
    description:
      "A future learning path for model-based steel detailing, structural information and the disciplined handover from design intent to fabrication.",
    level: "Coming soon",
    lessons: 5,
    accent: "Detail with confidence.",
    outcomes: [
      "Understand the relationship between structural intent and detailing",
      "Recognise the information needed for model-based fabrication workflows",
      "Prepare for a disciplined structural modelling practice",
    ],
    lessonsList: [
      "Structural model purpose and detailing scope",
      "Members, connections and model information",
      "Drawing production and fabrication communication",
      "Review, revision and issue control",
      "Handover, coordination and project learning",
    ],
    resources: [
      {
        label: "Structural Design Primer",
        href: "/resources/structural-design-primer.pdf",
        kind: "pdf",
        note: "Free engineering note",
      },
      { label: "View the Books catalogue", href: "/books", kind: "catalogue" },
    ],
  },
];

export function getTutorial(slug: string) {
  return tutorials.find(course => course.slug === slug);
}
