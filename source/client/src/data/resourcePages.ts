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

export type BimYoutubeResource = {
  software: string;
  name: string;
  focus: string;
  level?: string;
  resourceUrl: string;
  playlistId?: string;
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

export type ResourceDownload = {
  title: string;
  category: string;
  description: string;
  fileLabel: string;
  href: string;
  status: string;
};

export type HatchGuideStep = {
  number: string;
  title: string;
  summary: string;
  details: string[];
  command?: string;
};

export type HatchTroubleshootItem = {
  issue: string;
  cause: string;
  fixes: string[];
};

export type HatchGuideContent = {
  intro: string;
  prerequisites: string[];
  steps: HatchGuideStep[];
  troubleshooting: HatchTroubleshootItem[];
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
  bimYoutubeResources?: BimYoutubeResource[];
  freeCategories?: FreeResourceCategory[];
  libraryDownloads?: ResourceDownload[];
  hatchGuide?: HatchGuideContent;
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
        href: "/resources/custom-hatch-patterns.zip",
        actionLabel: "Download ZIP",
        status: "FREE DOWNLOAD",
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
    libraryDownloads: [
      {
        title: "CAD Blocks Collection",
        category: "AUTOCAD BLOCKS",
        description: "A large sectioned ZIP archive for general CAD block workflows and reusable drawing content.",
        fileLabel: "CAD_BLOCKs.zip · 400 MB",
        href: "https://github.com/AungAungEffectiveGroup/AungAungEffectiveGroup.github.io/releases/download/cad-library-v1/CAD_BLOCKs.zip",
        status: "FREE ZIP",
      },
      {
        title: "Draftsperson CAD Blocks",
        category: "AUTOCAD BLOCKS",
        description: "A separate Draftsperson.net CAD block collection for adding practical library content to drawing production.",
        fileLabel: "DRAFTSPERSON.NET CAD BLOCK.zip · 128 MB",
        href: "https://github.com/AungAungEffectiveGroup/AungAungEffectiveGroup.github.io/releases/download/cad-library-v1/DRAFTSPERSON.NET.CAD.BLOCK.zip",
        status: "FREE ZIP",
      },
      {
        title: "Draftsperson Revit Families",
        category: "REVIT FAMILIES",
        description: "A dedicated Revit Family archive for model content exploration and BIM practice workflows.",
        fileLabel: "DRAFTSPERSON.NET REVIT FAMILIES.zip · 40 MB",
        href: "https://github.com/AungAungEffectiveGroup/AungAungEffectiveGroup.github.io/releases/download/cad-library-v1/DRAFTSPERSON.NET.REVIT.FAMILIES.zip",
        status: "FREE ZIP",
      },
      {
        title: "Additional Block Library",
        category: "AUTOCAD BLOCKS",
        description: "An additional block package kept separate so users can choose a smaller focused download when needed.",
        fileLabel: "BLOCK NEW.zip · 91 MB",
        href: "https://github.com/AungAungEffectiveGroup/AungAungEffectiveGroup.github.io/releases/download/cad-library-v1/BLOCK.NEW.zip",
        status: "FREE ZIP",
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
    hatchGuide: {
      intro:
        "Custom Hatch Pattern အသစ်များကို AutoCAD ထဲသို့ ထည့်ရာတွင် .PAT ဖိုင်များကို acad.pat ထဲသို့ တိုက်ရိုက်ကူးထည့်မည့်အစား သီးခြား folder တစ်ခုထားပြီး Support File Search Path မှ ချိတ်ဆက်သုံးခြင်းက စီမံရလွယ်ပြီး troubleshooting လုပ်ရလွယ်ပါသည်။",
      prerequisites: [
        ".PAT ဖိုင် သို့မဟုတ် .ZIP pattern package တစ်ခု",
        "Extract လုပ်ထားသော folder ၏ အပြည့်အစုံ path",
        "AutoCAD project တစ်ခုကို ဖွင့်ထားသော session",
        "Folder ကို read လုပ်နိုင်သော Windows user permission",
      ],
      steps: [
        {
          number: "01",
          title: "Pattern package ကို စနစ်တကျ ပြင်ဆင်ပါ",
          summary: "ZIP/RAR package ဖြစ်ပါက extract လုပ်ပြီး .PAT ဖိုင်များသာရှိသော folder တစ်ခုထားပါ။",
          details: [
            "Pattern folder ကို project များ၊ resource library များနှင့် သီးခြားနေရာတွင် သိမ်းထားပါ။",
            "File extension သည် .pat ဖြစ်ကြောင်း စစ်ပါ။ Windows က extension မပြပါက File Explorer ၏ View > File name extensions ကို ဖွင့်ပါ။",
            "Pattern file များကို ပြင်ဆင်မည်ဆိုပါက မူရင်း copy ကို backup ထားပြီးမှ ပြင်ပါ။",
          ],
        },
        {
          number: "02",
          title: "AutoCAD Options ကို ဖွင့်ပါ",
          summary: "Command Line တွင် OP ဟု ရိုက်ပြီး Options dialog box ကို ဖွင့်ပါ။",
          command: "OP",
          details: [
            "Options dialog box ထဲတွင် Files tab ကို ရွေးပါ။",
            "Windows version သို့မဟုတ် AutoCAD release အလိုက် dialog box ၏ tab အနေအထား အနည်းငယ်ကွာနိုင်ပါသည်။",
          ],
        },
        {
          number: "03",
          title: "Support File Search Path ထဲသို့ folder ထည့်ပါ",
          summary: "Files > Support File Search Path > Add... > Browse... အတိုင်း folder path ကို ထည့်ပါ။",
          details: [
            "Support File Search Path ကို select လုပ်ပြီး Add... ကို နှိပ်ပါ။",
            "Browse... ကို နှိပ်ကာ .PAT ဖိုင်များ တိုက်ရိုက်ရှိသော folder ကို ရွေးပါ။ Parent folder တစ်ဆင့်ပိုမရွေးပါနှင့်။",
            "OK ကို နှိပ်ပြီး Options dialog box မှ ထွက်ပါ။ Path ပြောင်းပြီးနောက် AutoCAD ကို restart လုပ်ခြင်းက version အချို့တွင် အထောက်အကူပြုပါသည်။",
          ],
        },
        {
          number: "04",
          title: "Hatch command ဖြင့် pattern ကို စစ်ပါ",
          summary: "H command ဖြင့် Hatch and Gradient dialog ကို ဖွင့်ပြီး pattern list ထဲတွင် ရှာပါ။",
          command: "H",
          details: [
            "Pattern list သို့မဟုတ် Hatch Pattern Palette ထဲမှ Custom pattern ကို ရွေးပါ။",
            "Pattern ပေါ်လာပါက closed boundary တစ်ခုတွင် preview စမ်းကြည့်ပါ။",
            "Pattern အမည်မတွေ့ပါက AutoCAD restart လုပ်ပြီး Search Path ကို ပြန်စစ်ပါ။",
          ],
        },
        {
          number: "05",
          title: "Scale နှင့် angle ကို project အလိုက် ချိန်ပါ",
          summary: "Pattern ရွေးပြီးနောက် Scale, Angle နှင့် Origin ကို drawing scale အလိုက် ချိန်ပါ။",
          details: [
            "Pattern မှန်သော်လည်း အလွန်သိပ်သည်း သို့မဟုတ် အလွန်ကျဲနေပါက Scale ကို အရင်ဆုံး ပြောင်းစမ်းပါ။",
            "Boundary မပေါ်ပါက object သည် closed ဖြစ်/မဖြစ်၊ gap ရှိ/မရှိနှင့် island detection ကို စစ်ပါ။",
            "Final drawing မထုတ်မီ plot preview သို့မဟုတ် test copy တွင် စမ်းပြီးမှ production file တွင် အသုံးပြုပါ။",
          ],
        },
      ],
      troubleshooting: [
        {
          issue: "Pattern list ထဲတွင် အသစ်ထည့်ထားသော .PAT မပေါ်ပါ",
          cause: "Support File Search Path သည် folder မှားနေခြင်း၊ path မသိမ်းရသေးခြင်း သို့မဟုတ် AutoCAD က path အသစ်ကို မဖတ်ရသေးခြင်း ဖြစ်နိုင်ပါသည်။",
          fixes: [
            "Files tab ထဲတွင် Support File Search Path ကို ပြန်ဖွင့်ပြီး .PAT ဖိုင်ရှိသော folder ကို တိုက်ရိုက်ရွေးထားကြောင်း စစ်ပါ။",
            "Path ကို အပေါ်ဘက်သို့ Move Up လုပ်ပြီး OK နှိပ်ပါ။",
            "AutoCAD ကိုပိတ်ပြီး ပြန်ဖွင့်ကာ H command ဖြင့် ထပ်စစ်ပါ။",
          ],
        },
        {
          issue: "Invalid or bad pattern definition error ပေါ်ပါ",
          cause: ".PAT ဖိုင်အတွင်း syntax မမှန်ခြင်း၊ line break ပျက်ခြင်း၊ file encoding မကိုက်ခြင်း သို့မဟုတ် pattern definition ပျက်စီးခြင်း ဖြစ်နိုင်ပါသည်။",
          fixes: [
            "မူရင်း .PAT ဖိုင်ကို backup ထားပါ။ ပြင်ဆင်ထားသော file ကို တိုက်ရိုက်မသိမ်းဘဲ copy တစ်ခုတွင်သာ စမ်းပါ။",
            "ပထမဆုံး line တွင် pattern name နှင့် description ပုံစံမှန်/မမှန် စစ်ပါ။",
            "အခြား verified .PAT file တစ်ခုဖြင့် folder path ကို အရင်စမ်းပြီး path ပြဿနာနှင့် file ပြဿနာကို ခွဲခြားပါ။",
          ],
        },
        {
          issue: "Pattern ရွေးလို့ရသော်လည်း drawing ထဲတွင် မမြင်ရပါ",
          cause: "Scale အလွန်ကြီး/သေးခြင်း၊ boundary မပိတ်ခြင်း၊ layer visibility သို့မဟုတ် display setting ကြောင့် ဖြစ်နိုင်ပါသည်။",
          fixes: [
            "Hatch Scale ကို 0.1, 1, 10 စသည့်တန်ဖိုးများဖြင့် စမ်းပါ။ Drawing unit နှင့် model scale ကို ထည့်သွင်းစဉ်းစားပါ။",
            "Boundary ကို zoom in လုပ်ပြီး gap, overlapping line, self-intersection ရှိ/မရှိ စစ်ပါ။",
            "Hatch layer သည် Off, Frozen သို့မဟုတ် color/background နှင့်တူနေခြင်း ရှိ/မရှိ စစ်ပါ။",
          ],
        },
        {
          issue: "Hatch ပြုလုပ်ရာတွင် AutoCAD နှေးသွားပါသည်",
          cause: ".PAT ဖိုင်များ ရာနှင့်ချီကို acad.pat ထဲသို့ ပေါင်းထည့်ထားခြင်း သို့မဟုတ် boundary ကြီး/ရှုပ်ထွေးခြင်းကြောင့် ဖြစ်နိုင်ပါသည်။",
          fixes: [
            "Pattern များကို acad.pat ထဲသို့ copy & paste မလုပ်ဘဲ သီးခြား folder နှင့် Support File Search Path ကို အသုံးပြုပါ။",
            "လက်ရှိ project အတွက်လိုအပ်သော pattern များကိုသာ folder တစ်ခုတွင် ခွဲထားပါ။",
            "အလွန်ရှုပ်ထွေးသော boundary ကို ရိုးရှင်းသော test rectangle ဖြင့် အရင်စမ်းပါ။",
          ],
        },
        {
          issue: "အခြား computer တွင် pattern မပေါ်ပါ",
          cause: ".PAT files သည် drawing file ထဲတွင် အမြဲ embed မဖြစ်ဘဲ computer တစ်ခုချင်းစီ၏ Search Path configuration ပေါ် မူတည်နိုင်ပါသည်။",
          fixes: [
            "Project handover တွင် custom pattern folder ကို drawing package နှင့်အတူ ပေးပါ။",
            "Team member တစ်ဦးချင်းစီ၏ AutoCAD Options > Files > Support File Search Path တွင် folder ထည့်ပါ။",
            "Commercial project များတွင် pattern file ၏ licence နှင့် redistribution permission ကို အရင်စစ်ပါ။",
          ],
        },
      ],
    },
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
          "Free YouTube playlists and channels for CAD, BIM and engineering software, grouped alphabetically by software.",
        details: ["Playlists and channels", "Grouped by software", "Open video practice"],
        image: "/images/resource-placeholder-youtube.svg",
        imageAlt: "Temporary abstract placeholder for a YouTube tutorial playlist collection",
        status: "CURATED LINKS",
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
    bimYoutubeResources: [
      {
        software: "AutoCAD",
        name: "AutoLISP.To.Learn",
        focus: "Browse AutoLISP lessons that introduce routines and show how to automate repetitive AutoCAD drafting tasks.",
        resourceUrl: "https://youtube.com/playlist?list=PLHDpM0cGn6xJ34_5Eldfbs80IfVmTbioG&si=1mKST0VStHULqcKN",
        playlistId: "PLHDpM0cGn6xJ34_5Eldfbs80IfVmTbioG",
      },
      {
        software: "Dynamo",
        name: "Aussie BIM Guru",
        focus: "Dynamo, Python and Revit automation workflows",
        level: "Intermediate to Advanced",
        resourceUrl: "https://www.youtube.com/aussiebimguru",
        playlistId: "PLBKwx9iS-Lun4z5igR9dCzTG3-GdNayq7",
      },
      {
        software: "Dynamo",
        name: "DynamoBIM",
        focus: "Explore Dynamo visual-programming concepts and examples for BIM workflows through the DynamoBIM channel.",
        resourceUrl: "https://youtube.com/@dynamobim7900?si=8o2eOFbXdPcjJ_VN",
      },
      {
        software: "MicroStation",
        name: "MicroStation Training",
        focus: "Follow a dedicated MicroStation training playlist for guided practice with the software.",
        resourceUrl: "https://youtube.com/playlist?list=PL2A8A1C3167E4A4E6&si=GAixBeQKUGGJZNPj",
        playlistId: "PL2A8A1C3167E4A4E6",
      },
      {
        software: "Navisworks",
        name: "BIM Manager Pro",
        focus: "Navisworks coordination, clash detection and MEP modelling",
        level: "Intermediate",
        resourceUrl: "https://www.youtube.com/@BimManagerPro",
        playlistId: "PLtfWNjcPqhBeAgeqKmW0KGMf1XIadWGuD",
      },
      {
        software: "Revit Architecture",
        name: "Autodesk Revit Full Courses",
        focus: "Browse long-form Autodesk Revit courses for structured, end-to-end practice with the software.",
        resourceUrl: "https://youtube.com/playlist?list=PLldoOFXblkpoKUXyXhIYEm3xSO_Rb4PZi&si=f0R-ZPytyUrq2krI",
        playlistId: "PLldoOFXblkpoKUXyXhIYEm3xSO_Rb4PZi",
      },
      {
        software: "Revit Architecture",
        name: "Balkan Architect",
        focus: "Revit Architecture, modelling tips and workflow speed",
        level: "Beginner to Intermediate",
        resourceUrl: "https://www.youtube.com/@balkanarchitect",
        playlistId: "PL1n-0H6b0FkV4L2vgcydcLMjWdxohTJtw",
      },
      {
        software: "Revit Architecture",
        name: "BIM Pure",
        focus: "Revit families, standards, clean modelling and documentation",
        level: "Beginner to Advanced",
        resourceUrl: "https://www.youtube.com/@BIMPure",
        playlistId: "PLfskuxO2qb-lpqmAdJRtUIQxhRBMyNIyA",
      },
      {
        software: "Revit Architecture",
        name: "REVIT by Sayar U Aung Myat Kyaw",
        focus: "Study Revit through lessons from Sayar U Aung Myat Kyaw, with guided demonstrations from the playlist.",
        resourceUrl: "https://youtube.com/playlist?list=PLPZ7MYHL1rDNah6wijbktLykiKcQJbpsZ&si=akeEU1CetZueknXA",
        playlistId: "PLPZ7MYHL1rDNah6wijbktLykiKcQJbpsZ",
      },
      {
        software: "Revit Architecture",
        name: "Revit Tutorial Lesson",
        focus: "Use step-by-step Revit lessons for guided practice with core modelling workflows.",
        resourceUrl: "https://youtube.com/playlist?list=PLKSJSl-HsRA0sYak6pZiUz6IOGN72vG3c&si=2oHDYHo1b27FTxk3",
        playlistId: "PLKSJSl-HsRA0sYak6pZiUz6IOGN72vG3c",
      },
      {
        software: "Revit MEP",
        name: "Basic Revit Modeling for ACMV",
        focus: "Explore foundational Revit modelling for ACMV and building-services workflows through this focused playlist.",
        resourceUrl: "https://youtube.com/playlist?list=PLviTUmF7Xg97OCWnzjZEOiHPLnQj6MgOa&si=rLr5mWIx3mocy9gB",
        playlistId: "PLviTUmF7Xg97OCWnzjZEOiHPLnQj6MgOa",
      },
      {
        software: "Revit MEP",
        name: "Basic Revit MEP Tutorial for Beginners",
        focus: "Build a beginner foundation in Revit MEP, with lessons for mechanical, electrical and plumbing modelling.",
        resourceUrl: "https://youtube.com/playlist?list=PLM7hlfS3Tn5iAiE2CCsh1v0goeuxzo5Ep&si=qGEtUIguFpApT1Lr",
        playlistId: "PLM7hlfS3Tn5iAiE2CCsh1v0goeuxzo5Ep",
      },
      {
        software: "Revit MEP",
        name: "Revit MEP Full Tutorial",
        focus: "Follow a full Revit MEP tutorial covering model-based mechanical, electrical and plumbing workflows.",
        resourceUrl: "https://youtube.com/playlist?list=PLCpgueQDWMF5fmGPOAyGoQbLfEkeNThLm&si=cwmy1M2K09XfT2w5",
        playlistId: "PLCpgueQDWMF5fmGPOAyGoQbLfEkeNThLm",
      },
      {
        software: "Revit Structure",
        name: "Autodesk Revit Structure Tutorials for Beginners",
        focus: "Start structural BIM modelling in Revit with beginner-oriented lessons on structural tools and workflows.",
        resourceUrl: "https://youtube.com/playlist?list=PLTscI_CLWNfAVpcjPEMlkxJhwsL0mjDU2&si=3GjesB94hRUgyvTx",
        playlistId: "PLTscI_CLWNfAVpcjPEMlkxJhwsL0mjDU2",
      },
      {
        software: "Tekla Structures",
        name: "Maurice Dimba",
        focus: "Follow BIM professional Maurice Dimba’s practical design and steel-detailing videos, including Tekla Structures topics.",
        resourceUrl: "https://youtube.com/@mauricedimba?si=mQiM26gVfY6fKYlp",
      },
      {
        software: "Tekla Structures",
        name: "TEKLA Structures Basic Training Tutorials",
        focus: "Get started with Tekla Structures through basic training videos focused on the core modelling workflow.",
        resourceUrl: "https://youtube.com/playlist?list=PL9D25F37A6DFFA4C5&si=B7r_GGad-qiRQwrX",
        playlistId: "PL9D25F37A6DFFA4C5",
      },
      {
        software: "V-Ray for SketchUp",
        name: "V-Ray for SketchUp Tutorials",
        focus: "Learn to use V-Ray with SketchUp for rendering and presenting 3D models.",
        resourceUrl: "https://youtube.com/playlist?list=PLE2F8B612F375E98E&si=QdibZy3GfiPBIAEf",
        playlistId: "PLE2F8B612F375E98E",
      },
    ],
  },
};
