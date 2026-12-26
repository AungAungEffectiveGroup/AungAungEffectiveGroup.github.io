export type CaseStudy = {
  id: string;
  title: string;
  category: "Commercial" | "Infrastructure" | "Industrial" | "Residential" | "Oil & Gas";
  location: string | null;
  year: string | null;
  client: string | null;
  disciplines: string[];
  standardsAndTools: string[];
  coverImage: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  status: "illustrative-draft" | "pending-confirmation";
};

// These are illustrative reference archetypes, not records of completed company projects.
// Replace null fields and draft descriptions only after project information is collected and approved.
export const caseStudies: CaseStudy[] = [
  {
    id: "commercial-spaces",
    title: "Commercial spaces",
    category: "Commercial",
    location: null,
    year: null,
    client: null,
    disciplines: ["Structural Engineering", "MEP Engineering", "Project Consultancy"],
    standardsAndTools: ["Project brief review", "Design coordination", "Information review"],
    coverImage: "/images/project-commercial.webp",
    imageAlt: "Modern glass commercial building with layered office floors and an illuminated entrance",
    summary:
      "Illustrative commercial reference focused on adaptable workplaces, coordinated structure, and practical building systems.",
    challenge:
      "Draft challenge: confirm the actual brief, site constraints, occupancy requirements, and coordination issues when a real reference is selected.",
    solution:
      "Draft solution: test structural grids, service zones, access requirements, and future flexibility together before design decisions are fixed.",
    deliverables: [
      "Flexible structural layouts",
      "Integrated building services",
      "Access and maintenance planning",
    ],
    outcome:
      "Draft outcome: a coordinated basis for future design development, subject to verified project information.",
    status: "illustrative-draft",
  },
  {
    id: "connected-infrastructure",
    title: "Connected infrastructure",
    category: "Infrastructure",
    location: null,
    year: null,
    client: null,
    disciplines: ["Civil & Infrastructure", "Project Consultancy"],
    standardsAndTools: ["Site constraints review", "Levels and drainage review", "Utility coordination"],
    coverImage: "/images/project-infrastructure.webp",
    imageAlt: "Concrete elevated infrastructure deck supported by a large central column",
    summary:
      "Illustrative infrastructure reference focused on movement, water management, site levels, and utility interfaces.",
    challenge:
      "Draft challenge: confirm the actual terrain, access, drainage, utility, and construction constraints for a documented reference.",
    solution:
      "Draft solution: establish the site context first, then test movement, water management, existing assets, and future use as one civil design problem.",
    deliverables: [
      "Site constraints and levels",
      "Drainage and utility interfaces",
      "Access and construction sequencing",
    ],
    outcome:
      "Draft outcome: a practical site coordination basis, subject to verified drawings, surveys, and approvals.",
    status: "illustrative-draft",
  },
  {
    id: "industrial-environments",
    title: "Industrial environments",
    category: "Industrial",
    location: null,
    year: null,
    client: null,
    disciplines: ["Structural Engineering", "MEP Engineering", "Project Consultancy"],
    standardsAndTools: ["Operational brief review", "Equipment interface review", "Buildability review"],
    coverImage: "/images/project-industrial.webp",
    imageAlt: "Industrial refinery complex with processing towers and smokestacks beside a waterfront",
    summary:
      "Illustrative industrial reference focused on operational requirements, robust structure, coordinated services, and maintenance access.",
    challenge:
      "Draft challenge: confirm the equipment loads, production requirements, service demands, expansion needs, and access constraints for a real project.",
    solution:
      "Draft solution: map operational requirements before developing coordinated structural and building-services options.",
    deliverables: [
      "Equipment and operational requirements",
      "Structural and services interfaces",
      "Maintenance and expansion allowances",
    ],
    outcome:
      "Draft outcome: an engineering basis that can support later coordination and delivery planning once project records are confirmed.",
    status: "illustrative-draft",
  },
  {
    id: "residential-settings",
    title: "Residential settings",
    category: "Residential",
    location: null,
    year: null,
    client: null,
    disciplines: ["Structural Engineering", "Civil & Infrastructure", "MEP Engineering"],
    standardsAndTools: ["Site response review", "Building-systems coordination", "Buildability review"],
    coverImage: "/images/project-residential.webp",
    imageAlt: "Contemporary timber and concrete home set among trees, rocks, and a landscaped path",
    summary:
      "Illustrative residential reference focused on site response, structure, water management, and coordinated building services.",
    challenge:
      "Draft challenge: confirm the actual site, residential brief, structural constraints, drainage requirements, and services strategy.",
    solution:
      "Draft solution: align the brief with site information and coordinated engineering concepts, keeping construction and long-term maintenance in view.",
    deliverables: [
      "Structural concept and site response",
      "Water and building-services coordination",
      "Buildability and maintenance review",
    ],
    outcome:
      "Draft outcome: a coordinated concept basis for a future residential project reference, pending verified information.",
    status: "illustrative-draft",
  },
  {
    id: "oil-gas-facilities",
    title: "Oil & Gas facilities",
    category: "Oil & Gas",
    location: null,
    year: null,
    client: null,
    disciplines: ["Structural Engineering", "MEP Engineering", "Project Consultancy"],
    standardsAndTools: ["Plant interface review", "Equipment coordination", "Constructability review"],
    coverImage: "/images/project-oil-gas.webp",
    imageAlt: "Oil pipeline pumping station with storage tanks, separators, pipes, and vertical stacks",
    summary:
      "Illustrative Oil & Gas reference focused on plant interfaces, equipment support, utilities, access, and maintainability.",
    challenge:
      "Draft challenge: confirm the actual facility type, process requirements, equipment data, operating constraints, and applicable project standards for a documented reference.",
    solution:
      "Draft solution: coordinate structures, equipment, utilities, access, and maintenance requirements around the plant and delivery sequence.",
    deliverables: [
      "Plant and equipment interface reviews",
      "Structural and utility coordination",
      "Access, maintenance, and constructability reviews",
    ],
    outcome:
      "Draft outcome: a coordinated engineering basis for future development, subject to verified project information and applicable standards.",
    status: "illustrative-draft",
  },
];
