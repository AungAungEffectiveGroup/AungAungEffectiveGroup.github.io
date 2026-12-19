import type { Language } from "@/contexts/LanguageContext";

const bookTranslations: Record<string, string> = {
  "Project Brief Checklist": "Project Brief Checklist",
  "A practical starting point for your next project.": "သင့်နောက်ထပ် Project အတွက် လက်တွေ့အသုံးချနိုင်သော အစပြုလမ်းညွှန်။",
  "Project planning": "Project Planning",
  "Structural Design Primer": "Structural Design Primer",
  "Understand the questions behind a structural concept.": "Structural concept တစ်ခုနောက်ကွယ်ရှိ မေးခွန်းများကို နားလည်ရန်။",
  "Engineering fundamentals": "Engineering အခြေခံများ",
  "Coordinating Building Systems": "Building Systems များကို Coordinate လုပ်ခြင်း",
  "Bring structure, space and services into one conversation.": "Structure၊ Space နှင့် Services များကို ဆွေးနွေးမှုတစ်ခုထဲတွင် ပေါင်းစည်းရန်။",
  "Design coordination": "Design Coordination",
  "AutoCAD Express Tools User Reference Guide": "AutoCAD Express Tools User Reference Guide",
  "A practical reference guide to AutoCAD Express Tools, organised by category with command-focused explanations for everyday CAD workflows.": "နေ့စဉ် CAD workflow များအတွက် အသုံးများသော Command များကို Category အလိုက် စုစည်းရှင်းပြထားသည့် AutoCAD Express Tools လက်တွေ့ Reference Guide ဖြစ်ပါသည်။",
  "CAD Manager Handbook": "CAD Manager Handbook",
  "A practical professional CAD management guide for Design Office standards, workflow, project setup, quality control and team development.": "Design Office standards၊ workflow၊ project setup၊ quality control နှင့် team development များအတွက် လက်တွေ့ကျသော Professional CAD Management Guide ဖြစ်ပါသည်။",
  "Mastering AutoCAD Power User Guide — Volume 1: AutoCAD Objects, Properties & Layers": "Mastering AutoCAD Power User Guide — Volume 1: AutoCAD Objects, Properties နှင့် Layers",
  "A practical, workflow-oriented guide to AutoCAD Objects, Properties and Layers for experienced Modellers and Drafters progressing toward Power User level.": "Power User level သို့ တိုးတက်လိုသော အတွေ့အကြုံရှိ Modeller နှင့် Drafter များအတွက် AutoCAD Objects၊ Properties နှင့် Layers ကို Workflow အခြေပြု ရှင်းပြထားသော Guide ဖြစ်ပါသည်။",
  "Mastering AutoCAD Power User Guide — Volume 2: Text, Blocks & Dimensions": "Mastering AutoCAD Power User Guide — Volume 2: Text၊ Blocks နှင့် Dimensions",
  "Mastering AutoCAD Power User Guide — Volume 3: Xrefs, Fields & Dynamic Information": "Mastering AutoCAD Power User Guide — Volume 3: Xrefs၊ Fields နှင့် Dynamic Information",
  "Mastering AutoCAD Power User Guide — Volume 4: Professional CAD Standards & Automation": "Mastering AutoCAD Power User Guide — Volume 4: Professional CAD Standards နှင့် Automation",
  "Mastering AutoCAD Power User Guide — Volume 5: Plot, Publish, Troubleshooting & Quality Control": "Mastering AutoCAD Power User Guide — Volume 5: Plot၊ Publish၊ Troubleshooting နှင့် Quality Control",
  "Paid volume — Chapters 04–06: Text, Blocks & Dimensions.": "Paid Volume — အခန်း 04–06: Text၊ Blocks နှင့် Dimensions။",
  "Paid volume — Chapters 07–08: Xrefs, Fields & Dynamic Information.": "Paid Volume — အခန်း 07–08: Xrefs၊ Fields နှင့် Dynamic Information။",
  "Paid volume — Chapters 09–11: Professional CAD Standards & Automation.": "Paid Volume — အခန်း 09–11: Professional CAD Standards နှင့် Automation။",
  "Paid volume — Chapters 12–13: Plot, Publish, Troubleshooting & Quality Control.": "Paid Volume — အခန်း 12–13: Plot၊ Publish၊ Troubleshooting နှင့် Quality Control။",
  "Autodesk Revit Power User Guide": "Autodesk Revit Power User Guide",
  "A comprehensive blueprint for moving from Revit Modeller to Power User through model control, data relationships, documentation, model health, teamwork, and troubleshooting.": "Revit Modeller မှ Power User အဆင့်သို့ တိုးတက်နိုင်ရန် Model control၊ Data relationships၊ Documentation၊ Model health၊ Teamwork နှင့် Troubleshooting များကို စနစ်တကျ ရှင်းပြထားသော Comprehensive Guide ဖြစ်ပါသည်။",
  "Autodesk Revit MEP User Reference Guide — Volume 1": "Autodesk Revit MEP User Reference Guide — Volume 1",
  "Autodesk Revit MEP User Reference Guide — Volume 2": "Autodesk Revit MEP User Reference Guide — Volume 2",
  "Navisworks Manage User Reference Guide": "Navisworks Manage User Reference Guide",
  "Getting Started with Tekla Structures": "Tekla Structures ဖြင့် စတင်လေ့လာခြင်း",
  "Tekla Structures Steel Detailing Guide for Advanced User": "Advanced User များအတွက် Tekla Structures Steel Detailing Guide",
  "YQArch AutoCAD Plugin User Reference Guide": "YQArch AutoCAD Plugin User Reference Guide",
  "Building A Four-Storey Building Using YQArch": "YQArch အသုံးပြု၍ လေးထပ်အဆောက်အအုံ တည်ဆောက်ခြင်း",
  "What and Why BIM?": "BIM ဆိုတာ ဘာလဲ၊ ဘာကြောင့်လိုအပ်သလဲ?",
  "BIM Modeller Handbook": "BIM Modeller Handbook",
  "Microsoft Excel Formula and Function Quick Reference Guide": "Microsoft Excel Formula နှင့် Function Quick Reference Guide",
  "Co-Working With Multi-AI": "Multi-AI နှင့် ပူးပေါင်းလုပ်ဆောင်ခြင်း",
  "Multi-AI Edge": "Multi-AI Edge",
  "This is not a beginner guide. It is written for AutoCAD users with hands-on experience who want to progress toward Power User level by connecting Objects, Information, Standards, Workflow, Output and Quality Control. English AutoCAD technical terms are preserved with Myanmar explanations, and Volume 1 can be studied on its own or as part of the complete Mastering AutoCAD Power User Guide set.": "ဤစာအုပ်သည် Beginner Guide မဟုတ်ပါ။ လက်တွေ့ AutoCAD အတွေ့အကြုံရှိပြီး Objects၊ Information၊ Standards၊ Workflow၊ Output နှင့် Quality Control တို့ကို ချိတ်ဆက်အသုံးပြုကာ Power User level သို့ တိုးတက်လိုသူများအတွက် ရေးသားထားပါသည်။ English AutoCAD technical terms များကို Myanmar explanation များနှင့်အတူ ထားရှိထားပြီး Volume 1 ကို သီးခြားလေ့လာနိုင်သလို Mastering AutoCAD Power User Guide set ၏ အစိတ်အပိုင်းတစ်ခုအဖြစ်လည်း လေ့လာနိုင်ပါသည်။",
  "Written by Aung Myat Kyaw and published by Effective Engineering Group, this first-edition 2026 handbook addresses the everyday systems problems that affect Design Offices: inconsistent layer names, missing or inconsistent files, different templates, and project close-out issues. It presents a structured path from CAD Manager roles and standards through templates, file management, backup, software deployment, automation, quality control and team training. The sample edition is for educational use and may require Pyidaungsu Font for accurate Myanmar text rendering.": "Aung Myat Kyaw ရေးသားပြီး Effective Engineering Group မှ ထုတ်ဝေသည့် 2026 First Edition ဖြစ်ပါသည်။ Design Office များတွင် တွေ့ရလေ့ရှိသော မတူညီသည့် Layer names၊ ပျောက်ဆုံးခြင်း သို့မဟုတ် မညီညွတ်သည့် Files၊ မတူညီသည့် Templates နှင့် Project close-out ပြဿနာများကို အဓိကထားရှင်းပြထားပါသည်။ CAD Manager roles နှင့် standards မှစ၍ Templates၊ File management၊ Backup၊ Software deployment၊ Automation၊ Quality control နှင့် Team training အထိ စနစ်တကျ လေ့လာနိုင်မည့် လမ်းကြောင်းကို ပေးထားပါသည်။ Sample edition သည် Educational use အတွက်ဖြစ်ပြီး Myanmar စာသားကို မှန်ကန်စွာဖော်ပြရန် Pyidaungsu Font လိုအပ်နိုင်ပါသည်။",
  "Written by Aung Myat Kyaw and published by Effective Engineering Group, this first-edition 2026 guide treats Revit as an information system rather than only a drawing tool. It develops a practical Power User mindset across five parts: foundations, view and model control, data-driven workflows, project standards and documentation, and model health with integrated teamwork. The sample chapters are provided for review; Revit remains an Autodesk trademark and this guide is independent of Autodesk.": "Aung Myat Kyaw ရေးသားပြီး Effective Engineering Group မှ ထုတ်ဝေသည့် 2026 First Edition ဖြစ်ပါသည်။ ဤ Guide တွင် Revit ကို Drawing tool တစ်ခုတည်းအဖြစ်မဟုတ်ဘဲ Information system တစ်ခုအဖြစ် နားလည်စေပါသည်။ Foundations၊ View and model control၊ Data-driven workflows၊ Project standards and documentation နှင့် Model health with integrated teamwork ဟူသော အပိုင်း ၅ ပိုင်းဖြင့် လက်တွေ့အသုံးချနိုင်သည့် Power User mindset ကို တည်ဆောက်ပေးပါသည်။ Sample chapters များကို Review အတွက် ပေးထားခြင်းဖြစ်ပြီး Revit သည် Autodesk ၏ Trademark ဖြစ်ကာ ဤ Guide သည် Autodesk နှင့် သီးခြားလွတ်လပ်စွာ ထုတ်ဝေထားခြင်းဖြစ်ပါသည်။",
};

const chapterWords: Record<string, string> = {
  "Part ": "အပိုင်း ",
  "Chapter ": "အခန်း ",
  "Appendix ": "နောက်ဆက်တွဲ ",
  "Volume ": "အတွဲ ",
};

export function localizeBookText(text: string | undefined, language: Language): string | undefined {
  if (text === undefined || language === "en") return text;
  if (bookTranslations[text]) return bookTranslations[text];

  let translated = text;
  for (const [from, to] of Object.entries(chapterWords)) {
    translated = translated.replace(from, to);
  }
  return translated;
}

export function localizeBookList(list: string[] | undefined, language: Language): string[] | undefined {
  return list?.map(item => localizeBookText(item, language) ?? item);
}
