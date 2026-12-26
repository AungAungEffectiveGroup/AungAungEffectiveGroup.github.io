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
