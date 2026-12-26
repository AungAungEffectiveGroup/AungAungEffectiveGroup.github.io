export type ResourceCard = {
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  href?: string;
  actionLabel?: string;
  status: string;
};

export type BimLearningSource = {
  title: string;
  category: string;
  description: string;
  href: string;
  actionLabel: string;
};

export type BimYoutubeChannel = {
  name: string;
  focus: string;
  level: string;
  channelUrl: string;
  playlistId: string;
};

export type FreeResourceLink = {
  title: string;
  description: string;
  href?: string;
  status: string;
  notes: string[];
};

export type FreeResourceCategory = {
  id: string;
  title: string;
  description: string;
  resources: FreeResourceLink[];
};

export type ResourcePageContent = {
  path: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  accent: string;
  description: string;
  intro: string;
  cards: ResourceCard[];
  bimSoftware?: string[];
  bimSources?: BimLearningSource[];
  bimYoutubeChannels?: BimYoutubeChannel[];
  freeCategories?: FreeResourceCategory[];
};

export const resourcePages: Record<string, ResourcePageContent> = {
  free: {
    path: "/free-resources",
    title: "Free resources.",
    metaTitle: "Free Resources — Effective Engineering Group",
    metaDescription:
      "Explore free engineering, CAD and BIM resources including Custom Hatch Patterns, Static Block Library, Dynamic Block Library and free eBooks.",
    eyebrow: "OPEN RESOURCE LIBRARY",
    accent: "Ready to use.",
    description:
      "Practical starter resources for CAD, BIM and engineering workflows, prepared for learning, testing and everyday reference.",
    intro:
      "The library is being assembled in stages. Download links and resource packages will be added as each item is prepared and checked.",
    cards: [
      {
        title: "Custom Hatch Patterns",
        category: "CAD RESOURCE",
        description:
          "A future collection of custom hatch patterns for clearer material, finish and construction drawing representation.",
        details: ["Pattern files", "Installation notes", "Usage examples"],
        image: "/images/resource-placeholder-hatch.svg",
        imageAlt: "Temporary abstract placeholder for a CAD hatch-pattern resource",
        status: "COMING SOON",
      },
      {
        title: "Static Block Library",
        category: "CAD RESOURCE",
        description:
          "A curated starter library of reusable static blocks for annotations, equipment, furniture and common drawing layouts.",
        details: ["Reusable blocks", "Layer guidance", "Organised categories"],
        image: "/images/resource-placeholder-block.svg",
        imageAlt: "Temporary abstract placeholder for a static CAD block library",
        status: "COMING SOON",
      },
      {
        title: "Dynamic Block Library",
        category: "CAD RESOURCE",
        description:
          "A planned collection of adjustable dynamic blocks that reduce repetitive drafting and support consistent documentation.",
        details: ["Adjustable geometry", "Visibility states", "Workflow notes"],
        image: "/images/resource-placeholder-dynamic.svg",
        imageAlt: "Temporary abstract placeholder for a dynamic CAD block library",
        status: "COMING SOON",
      },
      {
        title: "Free eBook from Other Resources",
        category: "ENGINEERING READING",
        description:
          "Free technical eBooks and reference material from selected external and partner resources, gathered for continued learning.",
        details: ["Curated references", "Technical reading", "Source attribution"],
        image: "/images/resource-placeholder-ebook.svg",
        imageAlt: "Temporary abstract placeholder for a free engineering eBook resource",
        href: "/books",
        actionLabel: "Explore our eBooks",
        status: "CURATING",
      },
    ],
    freeCategories: [
      {
        id: "lisp",
        title: "AutoLISP & Automation",
        description:
          "Free AutoLISP, Visual LISP and AutoCAD automation references for reducing repetitive drafting work. Review each routine before loading it with APPLOAD.",
        resources: [
          {
            title: "Lee Mac Programming",
            description:
              "A well-known AutoLISP and Visual LISP library with free programs, subfunctions, tutorials and programming references.",
            href: "https://lee-mac.com",
            status: "VERIFIED SOURCE",
            notes: ["Free programs and tutorials are stated on the site", "Check individual usage and redistribution terms"],
          },
          {
            title: "AfraLISP",
            description:
              "AutoLISP, Visual LISP, DCL and VBA tutorials for beginner through advanced AutoCAD customization learning.",
            href: "https://www.afralisp.net",
            status: "VERIFIED SOURCE",
            notes: ["Useful for learning and routine discovery", "Review third-party forum links separately"],
          },
          {
            title: "Kimprojects",
            description:
              "Engineering-focused AutoCAD productivity tools and free LISP routines, including LSP, FAS and VLX resources.",
            href: "https://kimprojects.com",
            status: "VERIFIED SOURCE",
            notes: ["Free LISP collection is stated on the site", "Paid products also exist; check each download"],
          },
          {
            title: "CAD Forum",
            description:
              "Previously known for CAD utilities, AutoLISP and block resources, but the supplied portal is temporarily unavailable during review.",
            status: "TEMPORARILY UNAVAILABLE",
            notes: ["Keep as a placeholder", "Do not publish a download link until the portal is available again"],
          },
        ],
      },
      {
        id: "blocks",
        title: "AutoCAD Blocks & DWG",
        description:
          "External libraries for architectural, engineering, furniture, people, vehicles and other DWG/CAD drawing assets.",
        resources: [
          {
            title: "CAD Blocks Free",
            description:
              "Free and Pro CAD downloads covering architectural, structural, CAD and Revit-related models and blocks.",
            href: "https://cadblocksfree.com",
            status: "VERIFIED SOURCE",
            notes: ["Free and paid content are mixed", "Check each asset’s terms before commercial reuse"],
          },
          {
            title: "DWG Models",
            description:
              "Free and paid CAD drawings and 2D/3D models for furniture, vehicles, people, architectural elements and symbols.",
            href: "https://dwgmodels.com",
            status: "VERIFIED SOURCE",
            notes: ["Free and premium items are mixed", "No general redistribution licence was inferred"],
          },
          {
            title: "Pimp My Drawing",
            description:
              "Architectural people, silhouettes, trees, cars and related vector/DWG assets for presentation drawings.",
            href: "https://pimpmydrawing.com",
            status: "VERIFIED SOURCE",
            notes: ["No registration is stated for basic access", "Terms restrict copying and redistribution; read them first"],
          },
          {
            title: "CAD-Blocks.net",
            description:
              "A large free DWG block library arranged by furniture, vehicles, vegetation, people, doors, lighting and technical symbols.",
            href: "https://cad-blocks.net/",
            status: "VERIFIED SOURCE",
            notes: ["The site states no registration is required", "Asset-level permissions still need checking"],
          },
          {
            title: "Archweb CAD Archive",
            description:
              "Architecture and CAD archive with DWG blocks, project drawings, details, furniture and landscape resources.",
            href: "https://www.archweb.com",
            status: "VERIFIED SOURCE",
            notes: ["Free, registered, subscription and paid downloads are mixed", "Download limits and access terms vary by resource"],
          },
        ],
      },
      {
        id: "families",
        title: "Families & BIM Components",
        description:
          "Free-access sources for Revit families, manufacturer content and BIM components. Registration, download conditions and object-level licence terms can vary by source and product.",
        resources: [
          {
            title: "BIMobject",
            description: "A manufacturer BIM object marketplace with Revit families and other BIM/CAD product content.",
            href: "https://www.bimobject.com/en",
            status: "VERIFIED SOURCE",
            notes: ["Free sign-up/basic access is advertised", "Check each manufacturer object’s terms; paid services also exist"],
          },
          {
            title: "BIMsmith Market",
            description: "A free Revit families and BIM content marketplace with Revit, AutoCAD and other product-file filters.",
            href: "https://market.bimsmith.com/",
            status: "VERIFIED SOURCE",
            notes: ["Free account required for downloads", "Do not redistribute manufacturer content without permission"],
          },
          {
            title: "ARCAT BIM Objects",
            description: "Free manufacturer BIM objects including RFA/RVT families and DWG/SKP/IFC alternatives for construction documentation.",
            href: "https://www.arcat.com/",
            status: "VERIFIED SOURCE",
            notes: ["No registration is stated for downloads", "ARCAT terms restrict redistribution and publication"],
          },
          {
            title: "BIMstore",
            description: "A construction-product library offering free Revit families and manufacturer BIM objects.",
            href: "https://www.bimstore.co.uk/",
            status: "VERIFIED SOURCE",
            notes: ["Some features may require registration", "Use is subject to BIMstore and manufacturer conditions"],
          },
          {
            title: "NBS National BIM Library",
            description: "The NBS BIM Library provides generic and manufacturer BIM objects, including Revit families, free to download for project use.",
            href: "https://www.nationalbimlibrary.com/",
            status: "VERIFIED SOURCE",
            notes: ["The library is now integrated with NBS Source", "Sign-in may be required and object terms still apply"],
          },
          {
            title: "Verified Revit Family Library",
            description: "A curated family source is not selected yet. This placeholder will be replaced after testing file quality, version compatibility and licence terms.",
            status: "PLACEHOLDER",
            notes: ["No download link published yet", "Check RFA version, parameters and manufacturer permissions"],
          },
          {
            title: "MEP / Manufacturer BIM Content",
            description: "Official manufacturer family links will be added here after verifying that the source is stable and suitable for project use.",
            status: "PLACEHOLDER",
            notes: ["No download link published yet", "Prefer official manufacturer portals"],
          },
        ],
      },
      {
        id: "hatch",
        title: "Hatch Patterns & PAT",
        description:
          "Free-access hatch and fill-pattern references, plus placeholders for a tested Effective Engineering Group collection. Read each source’s usage rules before sharing pattern files.",
        resources: [
          {
            title: "DotSoft Hatch Pattern Information",
            description: "Free AutoCAD-compatible .PAT hatch patterns for materials such as tile, stone, asphalt, brick, paving and roofing.",
            href: "https://www.dotsoft.com/acadhatch.htm",
            status: "VERIFIED SOURCE",
            notes: ["The supplied old URL was 404; this is the verified related page", "Patterns may be used in drawings but must not be redistributed as PAT files"],
          },
          {
            title: "HatchKit Trial",
            description: "A free trial of a Windows hatch/fill pattern editor with AutoCAD and Revit support; it is a tool trial, not a free pattern catalogue.",
            href: "https://www.hatchkit.com.au/",
            status: "TRIAL / DISCONTINUED",
            notes: ["Trial output is watermarked and the full product is paid", "The vendor states the product is no longer supported; check version compatibility"],
          },
          {
            title: "ARCAT Roof Hatches",
            description: "Free manufacturer roof-hatch BIM objects with Revit and DWG downloads; these are product objects, not generic .PAT fill patterns.",
            href: "https://www.arcat.com/",
            status: "VERIFIED SOURCE",
            notes: ["Use the Roof Hatches category inside ARCAT", "Follow ARCAT and manufacturer terms for use and redistribution"],
          },
          {
            title: "Custom Hatch Pattern Library",
            description: "Effective Engineering Group’s own hatch pattern collection is still being prepared and tested across supported AutoCAD versions.",
            status: "COMING SOON",
            notes: ["Placeholder only", "Installation notes and usage examples will be added with the files"],
          },
          {
            title: "External PAT Sources",
            description: "External hatch pattern links will be added after checking file provenance, compatibility and permission for project use.",
            status: "PLACEHOLDER",
            notes: ["No external download link published yet", "Do not treat free access as permission to redistribute"],
          },
        ],
      },
    ],
  },
  web: {
    path: "/recommended-web-resources",
    title: "Recommended web resources.",
    metaTitle: "Recommended Web Resources — Effective Engineering Group",
    metaDescription:
      "Browse recommended web resources for YouTube engineering tutorials, training playlists, premium courses and subscription learning platforms.",
    eyebrow: "LEARNING BEYOND THE LIBRARY",
    accent: "Keep learning.",
    description:
      "A practical directory of useful learning platforms, tutorial playlists and subscription course websites for engineering and project teams.",
    intro:
      "Links are being reviewed and will be added progressively with clear source names, topic coverage and access notes.",
    cards: [
      {
        title: "YouTube Free Tutorial and Training Video Playlist Collection",
        category: "FREE VIDEO LEARNING",
        description:
          "A planned collection of useful free YouTube playlists for CAD, BIM, engineering software, project control and technical practice.",
        details: ["Playlist links", "Topic categories", "Beginner to advanced paths"],
        image: "/images/resource-placeholder-youtube.svg",
        imageAlt: "Temporary abstract placeholder for a YouTube tutorial playlist collection",
        status: "CURATING",
      },
      {
        title: "Premium & Subscription Courses Web Sites",
        category: "PAID LEARNING",
        description:
          "A future reference list of trusted premium course websites for deeper software training, professional development and structured learning paths.",
        details: ["Platform overview", "Course focus", "Subscription notes"],
        image: "/images/resource-placeholder-courses.svg",
        imageAlt: "Temporary abstract placeholder for premium and subscription course websites",
        status: "CURATING",
      },
    ],
    bimSoftware: [
      "Autodesk Revit — Architecture, Structure and MEP modelling",
      "Autodesk Navisworks — clash detection and 4D/5D review workflows",
      "Dynamo — visual programming and Revit automation",
      "AutoCAD / Civil 3D — drawings, site and infrastructure coordination",
    ],
    bimSources: [
      {
        title: "Autodesk Learn",
        category: "OFFICIAL LEARNING",
        description:
          "Autodesk’s official on-demand learning catalogue for Revit, Navisworks, AutoCAD, Civil 3D and certification preparation.",
        href: "https://www.autodesk.com/learn",
        actionLabel: "Open Autodesk Learn",
      },
      {
        title: "The Dynamo Primer",
        category: "OFFICIAL OPEN GUIDE",
        description:
          "A free, open-source guide to Dynamo visual programming, computational BIM, data, lists, custom nodes and packages.",
        href: "https://primer.dynamobim.org/",
        actionLabel: "Read the Dynamo Primer",
      },
      {
        title: "BIM Corner",
        category: "BIM KNOWLEDGE BASE",
        description:
          "Practical BIM articles covering BIM basics, coordination, openBIM, data, CDE and model-based project workflows.",
        href: "https://bimcorner.com/",
        actionLabel: "Visit BIM Corner",
      },
    ],
    bimYoutubeChannels: [
      {
        name: "Balkan Architect",
        focus: "Revit Architecture, modelling tips and workflow speed",
        level: "Beginner to Intermediate",
        channelUrl: "https://www.youtube.com/@balkanarchitect",
        playlistId: "PL1n-0H6b0FkV4L2vgcydcLMjWdxohTJtw",
      },
      {
        name: "Aussie BIM Guru",
        focus: "Dynamo, Python and Revit automation workflows",
        level: "Intermediate to Advanced",
        channelUrl: "https://www.youtube.com/aussiebimguru",
        playlistId: "PLBKwx9iS-Lun4z5igR9dCzTG3-GdNayq7",
      },
      {
        name: "BIM Pure",
        focus: "Revit families, standards, clean modelling and documentation",
        level: "Beginner to Advanced",
        channelUrl: "https://www.youtube.com/@BIMPure",
        playlistId: "PLfskuxO2qb-lpqmAdJRtUIQxhRBMyNIyA",
      },
      {
        name: "BIM Manager Pro",
        focus: "Navisworks coordination, clash detection and MEP modelling",
        level: "Intermediate",
        channelUrl: "https://www.youtube.com/@BimManagerPro",
        playlistId: "PLtfWNjcPqhBeAgeqKmW0KGMf1XIadWGuD",
      },
    ],
  },
};
