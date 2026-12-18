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
        href: "/free-tutorials",
        actionLabel: "Explore free tutorials",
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
  },
};
