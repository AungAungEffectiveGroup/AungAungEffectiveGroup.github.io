# Effective Engineering Group
## Stage 1 Review and Stage 2 Architecture Proposal

**Prepared for owner review only**  
**Implementation status:** Proposal only — no Stage 4 implementation, production build, commit, or deployment authorized by this document.

---

## Executive recommendation

Effective Engineering Group should evolve from a small premium engineering-services pilot into a clear corporate platform for an **Integrated Engineering Group connecting EPC, AEC, BIM, Training and Digital Engineering**.

The current pilot is not a failed foundation and should not be replaced. Its strongest characteristics should be preserved:

- Charcoal-and-copper premium visual direction
- Responsive React/TypeScript/Vite foundation
- Clear typography, spacing, cards, modal and CTA patterns
- Accessible mobile navigation and keyboard-oriented interaction patterns
- Static prerendering suitable for GitHub Pages
- Existing project showcase, Books/resources area, and inquiry-brief download
- Existing custom-domain and GitHub Pages deployment structure
- Preserved tagline: **Engineering Excellence Since 2012**

The principal change should be strategic and architectural: replace the narrow mental model of `Services + Projects + Books` with a connected corporate structure in which clients, BIM prospects, learners, professionals and resource readers can each find a clear path.

The recommended top-level structure is:

```text
Home
About Us
Capabilities
BIM & Digital
Training
Projects
Knowledge Hub
Contact
```

The architecture below is designed to be implemented in phases after owner approval. It deliberately marks missing evidence and does not convert proposed service categories, illustrative imagery, or draft claims into confirmed company facts.

---

# Stage 1 — Existing pilot review

## 1.1 Current technical foundation

The current project is a React/TypeScript/Vite static-prerendered site with Wouter routing, Tailwind/CSS styling, Lucide icons, Radix UI dependencies, and GitHub Pages as the deployment target.

Relevant existing areas include:

```text
client/src/App.tsx                         Route registration
client/src/components/site/Layout.tsx     Shared shell, navigation, footer, metadata
client/src/pages/Home.tsx                  Premium homepage
client/src/pages/Services.tsx              Current services and process page
client/src/pages/Projects.tsx              Project showcase and filters
client/src/pages/Books.tsx                 Books and sample resources
client/src/pages/Contact.tsx               Inquiry brief workflow
client/src/data/content.ts                 Current services, projects, books and process
scripts/prerender.tsx                     Static route generation
```

The source project is the canonical place for future changes. Generated GitHub Pages output should continue to be produced from source rather than edited independently.

## 1.2 Existing navigation and route audit

The original pilot route model is:

```text
/
/services
/projects
/books
/contact
```

Compatibility routes also exist for `.html` paths. These should be preserved or redirected during migration so existing links do not break.

A preliminary architecture scaffold is present in the current working tree from the preceding exchange, including expanded route and component files. It should be treated as **unapproved working material**, not as the final Stage 4 implementation. This Stage 1/2 document does not approve its publication or deployment.

## 1.3 What should be retained

### Visual system

Retain the current visual direction:

- Dark charcoal foundation
- Copper accent color
- Editorial typography and generous spacing
- Fine-line diagrams, grids and technical visual language
- Strong image-led hero treatment
- Restrained motion and purposeful hover states
- Responsive behavior and mobile menu

There is no current strategic reason to replace the visual identity. The updated information architecture should use the existing design system rather than introduce an unrelated redesign.

### Shared components

Retain and expand:

- `Layout`
- `Brand`
- Desktop and mobile navigation behavior
- `PageMeta`
- `PageHeading`
- `ProjectCTA`
- Modal component
- Buttons and text links
- Service rows and project cards
- Existing form controls and local download pattern

### Existing page concepts

Retain as foundations:

- Home page hero and positioning style
- Services page expandable rows
- Four-step process pattern
- Projects page filtering and modal detail pattern
- Books page resource-card pattern
- Contact page inquiry brief generation

## 1.4 What should be improved

### Navigation

The current navigation does not yet communicate the complete organization. It should change from:

```text
Home / Services / Projects / Books / Contact
```

to:

```text
Home / About Us / Capabilities / BIM & Digital / Training / Projects / Knowledge Hub / Contact
```

### Homepage positioning

The current homepage communicates engineering quality well, but its primary language is still broad and service-led. It should more explicitly explain:

- Effective Engineering Group is an integrated engineering organization
- EPC and AEC are part of the delivery offer
- BIM and Digital Engineering connect information and workflows
- Training is professional education connected to practice
- Knowledge Hub supports books and free learning resources

### Services model

The current service data includes Structural Engineering, Civil & Infrastructure, MEP Engineering and Project Consultancy. These should not be deleted. They should be repositioned inside a broader Capabilities model.

### Projects accuracy

The current project entries are clearly labelled as illustrative in the source and interface. This is good practice and must remain until verified company project information is supplied.

The current entries should not be described as completed Effective Engineering Group projects, client work, awards, or performance evidence.

### Contact workflow

The current page prepares a Markdown inquiry brief locally and explicitly states that the form does not send a message. This is transparent and should be preserved until an approved delivery endpoint exists.

The enquiry selector should eventually include:

```text
General Business Enquiries
Engineering Services
BIM Project Enquiries
Training Enquiries
Partnership Opportunities
```

### Metadata and SEO

The current metadata approach updates title and selected meta tags through `PageMeta` and static prerendering. The next architecture phase should add:

- Page-specific titles and descriptions
- Canonical URLs
- `og:url`
- Route-specific Open Graph images where available
- Twitter card metadata
- Organization JSON-LD using only verified facts
- `robots.txt`
- `sitemap.xml`
- Page-specific internal linking

## 1.5 Current content accuracy assessment

The current source contains useful safeguards:

- Draft service content is described as requiring company confirmation.
- Project entries are described as illustrative archetypes.
- Resource entries are described as original samples rather than verified company publications.
- The Projects interface states that it is an illustrative showcase.
- The Contact page states that the form does not send a message.

These safeguards should become a formal content-governance model rather than remaining only in comments and disclaimer copy.

Recommended content statuses:

```text
verified       Approved for public company representation
illustrative   Reference concept, not company project evidence
proposed       Suggested category or capability awaiting confirmation
draft          Not ready for publication
archived       Previously published but no longer current
```

---

# Stage 2 — Recommended website architecture

## 2.1 Positioning hierarchy

Use the following messaging hierarchy consistently:

### Brand

```text
Effective Engineering Group
```

### Main tagline

```text
Engineering Excellence Since 2012
```

### Supporting message

```text
Integrated Engineering Solutions
```

### Positioning statement

```text
Engineering, BIM, Digital Technology and Professional Education — Connected through one integrated approach.
```

### Corporate interpretation

The site should establish the company as:

```text
An integrated engineering organization,
not simply a training center,
not simply a BIM service provider,
and not only a general engineering consultancy.
```

## 2.2 Complete sitemap

```text
/
├── /about/
│   ├── /about/company-profile/
│   ├── /about/history/
│   ├── /about/vision-mission/
│   ├── /about/approach/
│   ├── /about/expertise-capabilities/
│   └── /about/leadership/
│
├── /capabilities/
│   ├── /capabilities/epc/
│   ├── /capabilities/aec/
│   ├── /capabilities/engineering-design-consultancy/
│   ├── /capabilities/architectural-design/
│   ├── /capabilities/structural-engineering/
│   ├── /capabilities/mep-engineering/
│   ├── /capabilities/interior-design/
│   └── /capabilities/project-coordination/
│
├── /bim-digital/
│   ├── /bim-digital/bim-services/
│   ├── /bim-digital/architectural-bim/
│   ├── /bim-digital/structural-bim/
│   ├── /bim-digital/mep-bim/
│   ├── /bim-digital/bim-coordination/
│   ├── /bim-digital/bim-documentation/
│   ├── /bim-digital/bim-qa-qc/
│   ├── /bim-digital/digital-engineering/
│   └── /bim-digital/engineering-automation-digital-workflows/
│
├── /training/
│   ├── /training/bim-training/
│   ├── /training/revit-architecture/
│   ├── /training/revit-structure/
│   ├── /training/revit-mep/
│   ├── /training/cad-drafting/
│   ├── /training/engineering-design-modelling/
│   ├── /training/professional-development/
│   └── /training/classroom-online-learning/
│
├── /projects/
│   ├── /projects/high-rise-buildings/
│   ├── /projects/commercial-buildings-shopping-centers/
│   ├── /projects/residential-buildings/
│   ├── /projects/home-hotel-interior/
│   ├── /projects/oil-gas-process-piping/
│   ├── /projects/warehouse-steel-structures/
│   └── /projects/[project-slug]/
│
├── /knowledge-hub/
│   ├── /knowledge-hub/engineering-books/
│   ├── /knowledge-hub/bim-books/
│   ├── /knowledge-hub/revit-resources/
│   ├── /knowledge-hub/technical-articles/
│   ├── /knowledge-hub/free-downloads/
│   ├── /knowledge-hub/learning-resources/
│   └── /knowledge-hub/[resource-slug]/
│
└── /contact/
    ├── /contact/general-business-enquiries/
    ├── /contact/engineering-services/
    ├── /contact/bim-project-enquiries/
    ├── /contact/training-enquiries/
    └── /contact/partnership-opportunities/
```

The full sitemap is the target architecture. Pages should be published progressively and should not be exposed in navigation before they have approved content.

## 2.3 Main navigation and submenu structure

### Home

Direct link to `/`.

### About Us

```text
About Us
├── Company Profile
├── Our History
├── Vision & Mission
├── Our Approach
├── Expertise & Capabilities
└── Leadership
```

Purpose: establish identity, history, values, operating approach and corporate trust.

### Capabilities

```text
Capabilities
├── EPC
├── AEC
├── Engineering Design & Consultancy
├── Architectural Design
├── Structural Engineering
├── MEP Engineering
├── Interior Design
└── Project Coordination
```

Purpose: explain delivery and design capability without making unsupported operational claims.

### BIM & Digital

```text
BIM & Digital
├── BIM Services
│   ├── Architectural BIM
│   ├── Structural BIM
│   ├── MEP BIM
│   ├── BIM Coordination
│   ├── BIM Documentation
│   └── BIM QA/QC
└── Digital Engineering
    └── Engineering Automation & Digital Workflows
```

Purpose: communicate BIM and digital engineering as a core corporate capability.

### Training

```text
Training
├── BIM Training
│   ├── Revit Architecture
│   ├── Revit Structure
│   └── Revit MEP
├── CAD & Drafting
├── Engineering Design & Modelling
├── Professional Development
└── Classroom & Online Learning
```

Purpose: position education as practical professional development connected to engineering practice.

### Projects

```text
Projects
├── High-Rise Buildings
├── Commercial Buildings & Shopping Centers
├── Residential Buildings
├── Home & Hotel Interior
├── Oil & Gas Process Piping
└── Warehouse & Steel Structures
```

Purpose: provide evidence of work, but only publish project claims after verification.

### Knowledge Hub

```text
Knowledge Hub
├── Engineering Books
├── BIM Books
├── Revit Resources
├── Technical Articles
├── Free Downloads
└── Learning Resources
```

Purpose: support both published books and free educational material without making the company appear to be only a publishing or training business.

### Contact

```text
Contact
├── General Business Enquiries
├── Engineering Services
├── BIM Project Enquiries
├── Training Enquiries
└── Partnership Opportunities
```

Purpose: route visitors according to intent and reduce vague or low-quality enquiries.

## 2.4 URL migration and compatibility

Preserve the current URLs while introducing the new structure:

```text
/services/  → preferred /capabilities/
/books/     → preferred /knowledge-hub/engineering-books/
/projects/  → retained /projects/
/contact/   → retained /contact/
```

Recommended behavior:

- Keep `/services/` as a compatibility route or permanent redirect.
- Keep `/books/` as a compatibility route or permanent redirect.
- Keep `.html` compatibility routes during the GitHub Pages transition.
- Do not remove current project and contact functionality.
- Update internal links gradually to preferred routes.
- Add the preferred canonical URL to each migrated page.

---

# B — Homepage wireframe plan

## Recommended content hierarchy

The homepage should follow a clear persuasion sequence:

```text
Identity → Credibility → Capability → Evidence → Education → Knowledge → Action
```

The user should understand what the organization is before being asked to explore detailed services.

## Section 1 — Hero: company identity and positioning

**Goal:** Answer “Who are you?” and “Why does this matter?” immediately.

Recommended content:

```text
EFFECTIVE ENGINEERING GROUP
Engineering Excellence Since 2012

Integrated engineering solutions for the built environment,
connected through engineering, BIM, digital technology and professional education.
```

Primary CTA:

```text
Explore Our Capabilities
```

Secondary CTA:

```text
Start a Conversation
```

Recommended visual treatment:

- Retain the existing dark hero image and technical overlay.
- Add a subtle five-pillar integration motif.
- Avoid imagery that implies a company-delivered project unless verified.
- If the existing hero image is stock or illustrative, label it as a conceptual visual in content governance rather than presenting it as project evidence.

## Section 2 — About Effective Engineering Group

**Goal:** Explain the organization in corporate language.

Content structure:

```text
Who we are
What “integrated” means
How engineering, BIM, digital and education connect
```

Suggested headline:

```text
One integrated approach.
Many ways to create value.
```

CTA:

```text
About Effective Engineering Group
```

Do not add founding details, locations, staff counts, client names or achievements until confirmed.

## Section 3 — Five pillars / core capabilities

**Goal:** Make the organization’s complete scope scannable.

Use five cards or a connected diagram:

```text
EPC
AEC
BIM & Digital Engineering
Training & Professional Education
Knowledge Hub
```

Each card should include:

- One-sentence explanation
- One clear destination
- Optional status label where content is still proposed

The visual relationship should make clear that Projects and Contact are cross-cutting proof and conversion layers, not separate business pillars.

## Section 4 — EPC & AEC services

**Goal:** Establish delivery credibility before leading with education.

Suggested content:

```text
From engineering intent to coordinated delivery.
```

Show:

- EPC overview
- AEC overview
- Engineering Design & Consultancy
- Architectural Design
- Structural Engineering
- MEP Engineering
- Interior Design
- Project Coordination

Important: if the company does not currently provide full EPC delivery, use an accurate label such as `EPC coordination`, `EPC support`, or `EPC capability under confirmation`. Owner approval is required before choosing the final wording.

CTA:

```text
View Capabilities
```

## Section 5 — BIM & Digital Engineering

**Goal:** Show digital capability as an integrated enabler, not the company’s entire identity.

Show the relationship:

```text
BIM Services → Coordination → Documentation → QA/QC → Digital Workflows
```

Include:

- Architectural BIM
- Structural BIM
- MEP BIM
- BIM Coordination
- BIM Documentation
- BIM QA/QC
- Digital Engineering
- Engineering Automation & Digital Workflows

CTA:

```text
Explore BIM & Digital
```

## Section 6 — Projects & Portfolio

**Goal:** Build credibility through evidence.

Preferred order:

1. Verified case studies, when available
2. Selected experience with approved evidence
3. Clearly labelled illustrative reference showcases

The current pilot’s illustrative showcase can remain as a clearly marked temporary state. It must not be described as completed company work.

Recommended categories:

```text
High-Rise Buildings
Commercial Buildings & Shopping Centers
Residential Buildings
Home & Hotel Interior
Oil & Gas Process Piping
Warehouse & Steel Structures
```

CTA:

```text
View Projects
```

## Section 7 — Training & Professional Education

**Goal:** Show that education is connected to practical engineering capability.

Suggested headline:

```text
Build stronger teams.
Deliver better work.
```

Feature:

- BIM Training
- Revit Architecture
- Revit Structure
- Revit MEP
- CAD & Drafting
- Engineering Design & Modelling
- Professional Development
- Classroom & Online Learning

CTA:

```text
Explore Training
```

## Section 8 — Knowledge Hub

**Goal:** Give books and free resources a clear, scalable home.

Show two distinct paths:

```text
Published Books
Free Learning Resources
```

Content types:

- Engineering Books
- BIM Books
- Revit Resources
- Technical Articles
- Free Downloads
- Learning Resources

CTA options:

```text
Explore the Knowledge Hub
Browse Books
```

Paid books must use secure checkout and private delivery. Full paid files should not be placed in the public GitHub Pages repository.

## Section 9 — Contact / call to action

**Goal:** Convert visitors according to intent.

Recommended headline:

```text
Let’s connect the right expertise to your next step.
```

Use five enquiry cards:

```text
General Business Enquiries
Engineering Services
BIM Project Enquiries
Training Enquiries
Partnership Opportunities
```

Primary CTA:

```text
Start an Enquiry
```

Secondary CTA:

```text
Download an Inquiry Brief
```

The current local download can remain as a fallback until an owner-approved submission endpoint is configured.

---

# C — User journeys

## Potential engineering clients

```text
Home
→ About / Capabilities
→ EPC, AEC or Engineering Design
→ Relevant project evidence
→ Contact: Engineering Services
→ Project enquiry brief
```

Primary questions answered:

- Can this organization understand my project?
- What parts of delivery can it support?
- Is there evidence of relevant experience?
- How do I begin a qualified conversation?

## BIM service clients

```text
Home
→ BIM & Digital
→ BIM Services or Digital Engineering
→ BIM Coordination / QA-QC / Documentation
→ Relevant case study or method explanation
→ Contact: BIM Project Enquiries
```

Primary questions answered:

- Can the team support my discipline or workflow?
- Does the offer go beyond software operation?
- How will coordination and information quality improve?

## Training students

```text
Home
→ Training
→ BIM Training / Revit / CAD / Professional Development
→ Course detail
→ Learning outcomes, duration and format
→ Training Enquiry or Registration
```

Primary questions answered:

- Is this course suitable for my level?
- What will I learn?
- Is it online or classroom-based?
- When is it available and how do I register?

## Engineering professionals

```text
Search or Knowledge Hub article
→ Technical article or free resource
→ Related book or learning resource
→ Training / Professional Development
→ Training Enquiry
```

Primary questions answered:

- Is the content practical and trustworthy?
- Can I deepen this topic through a book or course?
- Is the organization active in professional capability building?

## Visitors looking for books and resources

```text
Home
→ Knowledge Hub
→ Engineering Books / BIM Books / Free Downloads
→ Resource or book detail
→ Sample chapter or preview
→ Purchase, download or contact
```

Primary questions answered:

- What is available?
- Is this paid or free?
- What level and topic does it cover?
- How will I receive the material?

## Partners and collaborators

```text
About Us or Contact
→ Partnership Opportunities
→ Company profile and collaboration focus
→ Partnership enquiry
```

This journey should be separate from project sales so partnership requests are not forced into a construction-project form.

---

# D — Content requirements from the owner

The following information must be supplied or explicitly confirmed before publication.

## Company identity

- Official legal or public-facing company name
- Approved one-sentence company description
- Confirmed founding year and whether “Since 2012” is approved for public use
- Approved tagline and supporting message
- Approved company logo files and usage rules
- Official public email addresses
- Official phone number, if intended for publication
- Office address, only if intended for publication
- Service regions or operating locations, only if verified
- Social media and professional profile URLs, only if real and approved

## About Us

- Company profile text
- Confirmed history milestones
- Vision statement
- Mission statement
- Values or operating principles
- Explanation of the integrated approach
- Company registration or credential information, if publishable
- Leadership names, titles, biographies and approved photographs
- Permissions for all staff photography and biographies

## Capabilities

For each proposed category, confirm:

- Is it an active operational capability?
- Is it delivered directly, through partners, or as coordination/advisory support?
- Which deliverables are actually offered?
- Which sectors are served?
- Which geographies are served?
- What evidence can be published?
- Who owns the page content and when should it be reviewed?

Specific confirmation is required for:

- EPC
- AEC
- Engineering Design & Consultancy
- Architectural Design
- Structural Engineering
- MEP Engineering
- Interior Design
- Project Coordination
- BIM Services
- Digital Engineering
- Engineering Automation & Digital Workflows

## BIM and technical capability

- Confirmed BIM service scope
- Architectural, structural and MEP disciplines supported
- BIM coordination process
- BIM documentation outputs
- QA/QC process
- Standards, templates or workflows that can be discussed publicly
- Software names and versions, if reference is approved
- Automation examples that are safe to publish
- Team capability statements that do not overclaim certification

## Training

For each course or category:

- Confirmed course title
- Target audience
- Entry level or prerequisites
- Learning outcomes
- Course modules
- Duration
- Delivery mode
- Class size
- Instructor name and biography, if approved
- Schedule
- Fees or enquiry-only status
- Certificate or completion documentation, if any
- Registration and payment method
- Cancellation and refund policy

## Projects and portfolio

For every proposed project:

- Project name
- Project category
- Client permission status
- Location permission status
- Date or project status
- Effective Group role
- Scope of work
- BIM/digital contribution
- Approved project description
- Approved images, drawings or diagrams
- Image credits and usage rights
- Measurable outcomes, only if documented and approved
- Case-study approval owner

No project should be described as a company project unless its relationship to Effective Engineering Group is verified.

## Knowledge Hub and books

For each publication or resource:

- Title and subtitle
- Author or organization
- Category
- Description
- Publication or update date
- Author biography, if applicable
- Cover image and rights
- Sample chapter or preview
- Price and currency for paid books
- Payment provider
- Delivery method
- Refund and support policy
- Copyright and licensing terms
- Free-download permissions
- Related training or capability links

## Photography and visual assets

Required confirmations:

- Which images are owned by Effective Engineering Group?
- Which images are licensed stock or illustrative references?
- Which images may appear as project evidence?
- Which images require photographer or client credit?
- Are there approved photographs of the team, office, training sessions or real projects?
- Are before/after, site, model or construction images publishable?

Until answered, use neutral conceptual imagery and label project references clearly.

---

# Content accuracy and approval rules

## Mandatory rules

1. Do not invent history, clients, projects, awards, certifications, office addresses, locations, staff profiles or performance figures.
2. Do not present illustrative stock photographs as completed company projects.
3. Do not present proposed service categories as confirmed operational capabilities without owner verification.
4. Do not publish staff names, qualifications or biographies without approval.
5. Do not publish client names, project locations or project outcomes without permission.
6. Preserve the tagline **Engineering Excellence Since 2012** unless the owner changes it.
7. Label all temporary or illustrative material visibly.
8. Keep paid eBooks and customer data outside public GitHub Pages files.
9. Maintain a content owner and review date for each published page.
10. Keep disclaimers close to the content they qualify; do not hide accuracy warnings only in source comments.

## Recommended editorial labels

```text
VERIFIED COMPANY CAPABILITY
VERIFIED PROJECT
SELECTED EXPERIENCE
ILLUSTRATIVE REFERENCE
PROPOSED CATEGORY — OWNER CONFIRMATION REQUIRED
FREE ORIGINAL SAMPLE
```

---

# Technical implementation plan after approval

This is a plan only. It is not authorization to execute Stage 4.

## Phase 1 — Foundation and route architecture

- Confirm final top-level navigation.
- Confirm preferred route names and redirects.
- Preserve the existing layout, theme, custom domain and GitHub Pages workflow.
- Add approved content status fields to the content model.
- Create route-level page metadata definitions.
- Add About Us, Capabilities, BIM & Digital, Training and Knowledge Hub page shells.
- Keep `/services/` and `/books/` as compatibility routes during migration.

## Phase 2 — Reusable component system

Create or extend reusable components such as:

```text
SiteNavigation
NavigationGroup / MegaMenu
PageHeading
PillarCard
CapabilityCard
TrainingCard
ProjectCard
ProjectStatusBadge
KnowledgeResourceCard
CourseDetailTemplate
CaseStudyTemplate
EnquiryTypeSelector
PageMeta
OrganizationJsonLd
```

Use data-driven page composition rather than duplicating layouts for every category.

## Phase 3 — Content model

Recommended TypeScript model families:

```ts
type ContentStatus =
  | "verified"
  | "illustrative"
  | "proposed"
  | "draft"
  | "archived";

type Capability = {
  id: string;
  group: "epc" | "aec" | "engineering" | "project-coordination";
  title: string;
  summary: string;
  deliverables: string[];
  status: ContentStatus;
  approvedAt?: string;
};

type DigitalOffering = {
  id: string;
  category: "bim" | "digital-engineering" | "automation";
  title: string;
  summary: string;
  outcomes: string[];
  status: ContentStatus;
};

type TrainingOffering = {
  id: string;
  category: "bim" | "revit" | "cad" | "professional-development";
  title: string;
  audience: string;
  outcomes: string[];
  duration?: string;
  deliveryMode?: string;
  availability: "scheduled" | "enquiry" | "draft";
};

type Project = {
  id: string;
  title: string;
  category: string;
  role?: string;
  location?: string;
  year?: string;
  status: "verified" | "illustrative";
  evidence?: string[];
};

type KnowledgeItem = {
  id: string;
  type: "book" | "article" | "resource" | "download";
  title: string;
  summary: string;
  access: "free" | "paid" | "enquiry";
  status: ContentStatus;
  publishedAt?: string;
  updatedAt?: string;
};
```

## Phase 4 — Static generation and SEO

The existing Vite and prerender approach can support the expanded IA.

For every public route:

- Generate meaningful static HTML.
- Add one useful `h1`.
- Add unique title and description.
- Add canonical URL.
- Add Open Graph title, description, URL and approved image.
- Add Twitter card metadata.
- Add internal links to parent and related pages.
- Add only supported structured data.
- Update `robots.txt` and `sitemap.xml` with approved public routes.

Recommended structured data types, only when facts are available:

```text
Organization
WebSite
BreadcrumbList
Article
Book
Course
```

Do not add fake ratings, reviews, client relationships, locations or project facts to structured data.

## Phase 5 — Contact and commerce

The current local inquiry brief should remain until the owner approves:

- Submission destination
- Data storage
- Privacy notice
- Anti-spam mechanism
- Notification recipients
- Retention policy

For eBooks, do not store full paid files in the public repository. Use a secure purchase and fulfillment flow with approved payment, download protection, refund and support policies.

## Phase 6 — Quality checks before release

Before any Stage 4 deployment:

```bash
pnpm check
pnpm build:static
```

Then verify:

- All approved routes return the intended page.
- Old routes still resolve or redirect.
- Unknown routes produce a real 404 or approved fallback behavior.
- Static HTML contains meaningful content.
- Metadata is route-specific.
- Images have accurate alt text.
- Illustrative content is visibly labelled.
- Mobile navigation and keyboard focus still work.
- Existing custom domain, `CNAME`, `.nojekyll` and GitHub Actions files remain intact.
- No unapproved company claims entered the public build.

No commit, push or deployment should occur until the owner explicitly approves the final Stage 4 scope.

---

# Owner review and decisions required

Please approve or revise these points before implementation:

1. Confirm the eight-item main navigation.
2. Confirm whether `EPC` means full EPC delivery, EPC support, coordination, consultancy or a future capability.
3. Confirm whether all listed Capabilities categories are currently operational.
4. Confirm whether BIM and Digital Engineering are active services or planned offerings.
5. Confirm the Training categories and whether courses are currently available.
6. Confirm the six project categories and provide verified project evidence where available.
7. Confirm which existing project images are illustrative and which, if any, are company-owned project evidence.
8. Confirm whether Leadership should be published now or reserved for a later phase.
9. Confirm whether Knowledge Hub books are free, paid, or a mixture.
10. Confirm the future payment and private delivery approach for paid eBooks.
11. Confirm the five Contact enquiry categories.
12. Confirm the public contact email and whether the current email should remain visible.
13. Confirm whether the existing local inquiry download should remain as a temporary workflow.
14. Confirm whether the current working-tree routing scaffold should be discarded, revised, or used as the starting point for Stage 4.
15. Confirm explicit authorization to begin Stage 4 implementation after these decisions are resolved.

## Stage 4 gate

The website source, generated output, GitHub repository and deployment should remain unchanged by this proposal. Stage 4 begins only after the owner explicitly approves the architecture and implementation scope.
