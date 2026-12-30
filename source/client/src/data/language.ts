import type { Language } from "@/contexts/LanguageContext";

const translations: Record<string, string> = {
  Home: "ပင်မစာမျက်နှာ",
  Projects: "စီမံကိန်းများ",
  Books: "စာအုပ်များ",
  Training: "သင်တန်းများ",
  About: "မိတ်ဆက်",
  "About Aung Myat Kyaw": "Aung Myat Kyaw အကြောင်း",
  "Educational Programme": "ပညာရေးအစီအစဉ်",
  "EDUCATIONAL PROGRAMME": "ပညာရေးအစီအစဉ်",
  "Educational Programme.": "ပညာရေးအစီအစဉ်။",
  "Learn by doing.": "လက်တွေ့လေ့ကျင့်ပြီး လေ့လာရန်။",
  "Free Tutorials": "အခမဲ့သင်ခန်းစာများ",
  "Free Resources": "အခမဲ့အရင်းအမြစ်များ",
  "Web Resources": "Web အရင်းအမြစ်များ",
  Contact: "ဆက်သွယ်ရန်",
  "Let’s Talk": "ဆွေးနွေးရန်",
  "Skip to content": "အကြောင်းအရာသို့ ကျော်သွားရန်",
  "Engineering excellence since 2012.":
    "2012 ခုနှစ်မှစတင်၍ Engineering အရည်အသွေးကို အလေးထားဆောင်ရွက်နေပါသည်။",
  "Structural thinking. Practical delivery.":
    "Structural thinking. လက်တွေ့ကျသော ပို့ဆောင်မှု။",
  EXPLORE: "လေ့လာရန်",
  "THE NEXT CHAPTER": "နောက်တစ်ဆင့်",
  "It begins with": "အစပြုရန်",
  "a conversation.": "ဆွေးနွေးမှုတစ်ခု လိုအပ်ပါသည်။",
  "Start your project": "သင့် Project ကို စတင်ရန်",
  "Back to top ↑": "အပေါ်သို့ ပြန်သွားရန် ↑",
  "ENGINEERING WITH PURPOSE": "ရည်ရွယ်ချက်ရှိသော Engineering",
  "EFFECTIVE / EST. 2012": "EFFECTIVE / EST. 2012",
  "Discuss Your Project": "သင့် Project ကို ဆွေးနွေးရန်",
  "FROM BRIEF TO DELIVERY": "Brief မှ Delivery အထိ",
  "Discuss your requirements": "သင့်လိုအပ်ချက်များကို ဆွေးနွေးရန်",
  "OUR CAPABILITIES": "ကျွန်ုပ်တို့၏ စွမ်းဆောင်ရည်များ",
  "OUR EXPERTISE": "ကျွန်ုပ်တို့၏ ကျွမ်းကျင်မှု",
  "AREAS OF FOCUS": "အာရုံစိုက်ဆောင်ရွက်သည့် အပိုင်းများ",
  "LEARN WITH PURPOSE": "ရည်ရွယ်ချက်ရှိရှိ လေ့လာရန်",
  "A GROWING LEARNING LIBRARY": "တိုးတက်လာနေသော Learning Library",
  "CONNECTED RESOURCES": "ချိတ်ဆက်ထားသော အရင်းအမြစ်များ",
  "KEEP EXPLORING": "ဆက်လက်လေ့လာရန်",
  "Explore Books & Resources": "စာအုပ်များနှင့် အရင်းအမြစ်များကို လေ့လာရန်",
  "View Projects": "စီမံကိန်းများကို ကြည့်ရန်",
  "Discuss this discipline": "ဤလုပ်ငန်းအပိုင်းအကြောင်း ဆွေးနွေးရန်",
  "Discover our capabilities": "ကျွန်ုပ်တို့၏ စွမ်းဆောင်ရည်များကို လေ့လာရန်",
  "View the complete catalogue": "စာအုပ်စာရင်းအပြည့်အစုံကို ကြည့်ရန်",
  "Explore the showcase": "Project showcase ကို လေ့လာရန်",
  "Explore book": "စာအုပ်ကို လေ့လာရန်",
  "Previous eBook": "ယခင် eBook",
  "Next eBook": "နောက် eBook",
  "Engineering, CAD & eBooks": "Engineering, CAD နှင့် eBooks",
  "Expertise, connected.": "ကျွမ်းကျင်မှုများကို ချိတ်ဆက်ထားပါသည်။",
  "Possibilities, expanded.": "ဖြစ်နိုင်ခြေများကို တိုးချဲ့ဖော်ဆောင်ပါသည်။",
  "Structural, civil, MEP, project consultancy, and Oil & Gas services that connect technical decisions from brief to delivery.":
    "Brief မှ Delivery အထိ Technical decisions များကို ချိတ်ဆက်ပေးသည့် Structural, Civil, MEP, Project Consultancy နှင့် Oil & Gas ဝန်ဆောင်မှုများ။",
  "THE PROJECT SHOWCASE": "စီမံကိန်းများကို လေ့လာရန်",
  "Ideas take shape.": "အတွေးအခေါ်များသည် ပုံဖော်လာပါသည်။",
  "Purpose becomes place.": "ရည်ရွယ်ချက်သည် လက်တွေ့နေရာတစ်ခု ဖြစ်လာပါသည်။",
  "Illustrative references across commercial, infrastructure, industrial, residential, and Oil & Gas work. Project records are being curated.":
    "Commercial, Infrastructure, Industrial, Residential နှင့် Oil & Gas လုပ်ငန်းများအတွက် လေ့လာနိုင်သော နမူနာများဖြစ်ပါသည်။ Project records များကို စုစည်းနေဆဲဖြစ်ပါသည်။",
  "CONTACT EFFECTIVE ENGINEERING GROUP":
    "Effective Engineering Group သို့ ဆက်သွယ်ရန်",
  "Let’s connect.": "ဆက်သွယ်ကြရအောင်။",
  "Start a conversation.": "ဆွေးနွေးမှုတစ်ခု စတင်ရန်",
  "For book enquiries, engineering services and general enquiries, contact us through social media or email.":
    "စာအုပ်များ၊ Engineering services နှင့် အထွေထွေမေးမြန်းမှုများအတွက် Social Media သို့မဟုတ် Email မှတစ်ဆင့် ဆက်သွယ်နိုင်ပါသည်။",
  "THE KNOWLEDGE LIBRARY": "Knowledge Library",
  "Knowledge, shared.": "မျှဝေထားသော Knowledge။",
  "Better thinking, built in.":
    "ပိုကောင်းသော စဉ်းစားပုံကို ထည့်သွင်းဖော်ဆောင်ထားသည်။",
  "Practical guides for CAD, BIM, design technology and the people who use them every day.":
    "CAD, BIM နှင့် Design technology များကို နေ့စဉ်အသုံးပြုသူများအတွက် လက်တွေ့အသုံးချနိုင်သော လမ်းညွှန်များ။",
  "COMPLETE EBOOK CATALOGUE": "eBOOK စာအုပ်စာရင်း အပြည့်အစုံ",
  "OPEN RESOURCE LIBRARY": "ဖွင့်လှစ်ထားသော Resource Library",
  "Ready to use.": "အသုံးပြုရန် အဆင်သင့်ဖြစ်ပါသည်။",
  "Practical starter resources for CAD, BIM and engineering workflows, prepared for learning, testing and everyday reference.":
    "CAD, BIM နှင့် Engineering workflow များအတွက် လေ့လာခြင်း၊ စမ်းသပ်ခြင်းနှင့် နေ့စဉ် Reference အတွက် ပြင်ဆင်ထားသော လက်တွေ့အသုံးဝင်သည့် အခြေခံအရင်းအမြစ်များ။",
  "LEARNING BEYOND THE LIBRARY": "Library ပြင်ပမှ ဆက်လက်လေ့လာရန်",
  "Keep learning.": "ဆက်လက်လေ့လာပါ။",
  "A practical directory of useful learning platforms, tutorial playlists and subscription course websites for engineering and project teams.":
    "Engineering နှင့် Project team များအတွက် အသုံးဝင်သော Learning platforms, Tutorial playlists နှင့် Subscription course websites များကို စုစည်းထားသော လမ်းညွှန်စာရင်း။",
  "View chapters": "အခန်းများကို ကြည့်ရန်",
  "Download PDF": "PDF Download လုပ်ရန်",
  "Read more": "ဆက်ဖတ်ရန်",
  "TABLE OF CONTENTS": "မာတိကာ",
  "VOLUME SET STRUCTURE": "Volume set ဖွဲ့စည်းပုံ",
  "TABLE OF CONTENTS / VOLUME 1": "မာတိကာ / Volume 1",
};

export function localize(text: string, language: Language): string {
  if (language === "en") return text;
  return translations[text] ?? text;
}

export function localizeMany(texts: string[], language: Language): string[] {
  return texts.map(text => localize(text, language));
}
