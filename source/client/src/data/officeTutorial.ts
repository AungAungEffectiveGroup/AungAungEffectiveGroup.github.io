export type OfficeLesson = {
  id: string;
  title: string;
  duration: string;
  videoId?: string;
};

export type OfficeTrack = {
  id: "word" | "excel" | "powerpoint";
  label: string;
  accent: "blue" | "green" | "orange";
  playlistId: string;
  summary: string;
  lessons: OfficeLesson[];
};

const makeLessons = (titles: string[]): OfficeLesson[] =>
  titles.map((title, index) => ({
    id: `L${String(index + 1).padStart(2, "0")}`,
    title,
    duration: "--:--",
  }));

export const officeTracks: OfficeTrack[] = [
  {
    id: "word",
    label: "with Word",
    accent: "blue",
    // Replace with the public YouTube playlist ID for the Word track.
    playlistId: "REPLACE_WORD_PLAYLIST_ID",
    summary: "Use Word to turn a project brief into a controlled, reviewable and handover-ready document set.",
    lessons: makeLessons([
      "Project control: what Word is responsible for",
      "Set up a repeatable project document structure",
      "Create a clear project brief from raw information",
      "Use styles to control headings and document hierarchy",
      "Build a professional cover page and document identity",
      "Create and maintain an automatic table of contents",
      "Use headers, footers and document metadata",
      "Control page breaks, sections and orientation",
      "Write requirements that can be checked later",
      "Turn meeting notes into structured minutes",
      "Create an action register inside Word",
      "Use tables for responsibilities and deliverables",
      "Insert controlled figures, images and captions",
      "Cross-reference sections, tables and figures",
      "Track changes without losing document control",
      "Review comments and close out decisions",
      "Compare document versions safely",
      "Build reusable templates for project teams",
      "Create a report from approved project information",
      "Manage appendices and supporting evidence",
      "Use bookmarks and hyperlinks for navigation",
      "Prepare a transmittal and issue record",
      "Export a controlled PDF from Word",
      "Check accessibility and document readability",
      "Protect, restrict and share the right version",
      "Create a handover index and document list",
      "Build a change narrative for project decisions",
      "Run a final document quality check",
      "Word project-control workflow review",
      "Final exercise: brief to controlled handover",
    ]),
  },
  {
    id: "excel",
    label: "with Excel",
    accent: "green",
    // Replace with the public YouTube playlist ID for the Excel track.
    playlistId: "REPLACE_EXCEL_PLAYLIST_ID",
    summary: "Use Excel to build live registers, dashboards and review rhythms that make project information visible.",
    lessons: makeLessons([
      "Project control: what Excel is responsible for",
      "Plan a workbook before entering project data",
      "Build a clean project control register",
      "Tables, structured references and data entry rules",
      "Use dates, status fields and owner fields consistently",
      "Sort, filter and group project information",
      "Create a risk and opportunity register",
      "Build an action and decision tracker",
      "Use formulas for due dates and ageing",
      "Create a change register with traceable references",
      "Use conditional formatting for attention points",
      "Validate inputs and reduce data-entry errors",
      "Calculate progress and completion percentages",
      "Summarise information with PivotTables",
      "Create a project-control dashboard layout",
      "Use charts that support decisions",
      "Build a weekly reporting view",
      "Track planned versus actual dates",
      "Create a simple cost and commitment view",
      "Use lookups to connect project registers",
      "Control blank values and formula errors",
      "Protect formulas without blocking collaboration",
      "Prepare an issue log for team reviews",
      "Use filters and views for different stakeholders",
      "Create a reporting pack from one source workbook",
      "Check workbook quality and formula dependencies",
      "Manage versions and source data safely",
      "Export a clean PDF report from Excel",
      "Excel project-control workflow review",
      "Final exercise: register to weekly dashboard",
    ]),
  },
  {
    id: "powerpoint",
    label: "with PowerPoint",
    accent: "orange",
    // Replace with the public YouTube playlist ID for the PowerPoint track.
    playlistId: "REPLACE_POWERPOINT_PLAYLIST_ID",
    summary: "Use PowerPoint to turn project information into clear decisions, reviews and stakeholder communication.",
    lessons: makeLessons([
      "Project control: what PowerPoint is responsible for",
      "Start with the decision the presentation must support",
      "Plan a project review story before designing slides",
      "Use layouts, grids and alignment consistently",
      "Create a project status cover and agenda",
      "Present scope, objectives and key constraints",
      "Show progress without creating visual noise",
      "Turn an Excel register into a review slide",
      "Build a risk and opportunity summary",
      "Present actions, owners and due dates",
      "Explain decisions with evidence and context",
      "Create a change-control decision slide",
      "Use diagrams for roles and responsibilities",
      "Build a programme and milestone view",
      "Use tables without overcrowding the slide",
      "Create simple charts for project reviews",
      "Use speaker notes for presenter control",
      "Prepare a technical coordination review",
      "Create a client-facing progress update",
      "Use consistent project terminology",
      "Add references, sources and issue dates",
      "Manage slide versions and approvals",
      "Create a decision log presentation",
      "Build a handover presentation structure",
      "Use animation only when it improves sequence",
      "Check accessibility and contrast",
      "Prepare a meeting-ready PDF export",
      "Run a final presentation quality check",
      "PowerPoint project-control workflow review",
      "Final exercise: data to decision presentation",
    ]),
  },
];

export const officeTrackById = Object.fromEntries(officeTracks.map((track) => [track.id, track])) as Record<OfficeTrack["id"], OfficeTrack>;
