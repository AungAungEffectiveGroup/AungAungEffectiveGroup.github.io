export type EducationalProgrammeDetail = {
  label: string;
  value: string;
};

export type EducationalProgrammePayment = {
  method: string;
  accountName: string;
  phone: string;
};

export type EducationalProgrammeSlide = {
  src: string;
  alt: string;
};

export type EducationalProgramme = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  pageDescription: string;
  scheduleLabel: string;
  title: string;
  accent: string;
  intro: string;
  details: EducationalProgrammeDetail[];
  outcomes: string[];
  materialsHeading: string;
  materialsDescription: string;
  registrationPdf?: string;
  registrationTitle: string;
  registrationDescription: string;
  payments: EducationalProgrammePayment[];
  registrationContactDescription: string;
  registrationEmails: string[];
  galleryLabel: string;
  galleryTitle: string;
  galleryAccent: string;
  galleryDescription: string;
  slides: EducationalProgrammeSlide[];
  contactHeading: string;
  telegramUrl: string;
  facebookUrl: string;
  contactPhone: string;
};

export const activeEducationalProgrammeSlug =
  "autocad-foundations-january-2027";

export const educationalProgrammes: Record<string, EducationalProgramme> = {
  [activeEducationalProgrammeSlug]: {
    slug: activeEducationalProgrammeSlug,
    metaTitle: "Educational Programme — Effective Engineering Group",
    metaDescription:
      "Join the AutoCAD Foundations educational programme from Effective Engineering Group. Learn from the first line to a finished drawing through live Zoom training.",
    pageDescription:
      "လက်တွေ့လေ့ကျင့်ပြီး Engineering, CAD နှင့် digital delivery အခြေခံများကို တစ်ဆင့်ချင်း လေ့လာနိုင်မည့် သင်တန်းအစီအစဉ်များ။",
    scheduleLabel: "JANUARY 2027 / AUTOCAD FOUNDATIONS",
    title: "AutoCAD Foundations",
    accent: "From First Line to Finished Drawing",
    intro:
      "AutoCAD ကို အခြေခံမှစတင်လေ့လာပြီး ကိုယ်တိုင်ပုံရေးဆွဲနိုင်သည်အထိ သင်ယူလိုသူများအတွက် ဖွင့်လှစ်မည့် အခြေခံသင်တန်းဖြစ်ပါတယ်။ သင်တန်းမှာ AutoCAD စတင်အသုံးပြုပုံ၊ ပုံရေးဆွဲပုံ၊ ပြင်ဆင်ပုံ၊ အတိုင်းအတာနှင့် မှတ်ချက်များ ထည့်သွင်းပုံ၊ အချိုးအစားမှန်ကန်စွာ PDF ထုတ်ပုံတို့ကို လက်တွေ့လေ့ကျင့်သင်ယူနိုင်မှာပါ။",
    details: [
      { label: "သင်တန်းကာလ", value: "၁ လ" },
      {
        label: "စတင်မည့်ရက်",
        value: "၂၀၂၇ ခုနှစ်၊ ဇန်နဝါရီလ ၉ ရက်၊ စနေနေ့",
      },
      { label: "သင်တန်းချိန်", value: "စနေနှင့် တနင်္ဂနွေ ညပိုင်း" },
      { label: "သင်တန်းပုံစံ", value: "Zoom မှ တိုက်ရိုက်သင်ကြားခြင်း" },
      {
        label: "သင်တန်းအဆင့်",
        value: "စတင်လေ့လာသူများအတွက် အခြေခံသင်တန်း",
      },
      {
        label: "အနည်းဆုံးလိုအပ်ချက်",
        value: "Microsoft Windows ကို အခြေခံအသုံးပြုနိုင်ရပါမယ်",
      },
      { label: "သင်တန်းကြေး", value: "အခမဲ့" },
      { label: "လေ့ကျင့်ရေးပစ္စည်းကြေး", value: "၁၀,၀၀၀ ကျပ်" },
    ],
    outcomes: [
      "AutoCAD ကို စတင်အသုံးပြုပုံနှင့် drawing setup အခြေခံများ",
      "ပုံရေးဆွဲခြင်း၊ ပြင်ဆင်ခြင်းနှင့် drawing workflow",
      "အတိုင်းအတာနှင့် မှတ်ချက်များ ထည့်သွင်းခြင်း",
      "အချိုးအစားမှန်ကန်စွာ PDF ထုတ်ခြင်း",
      "လေ့ကျင့်ခန်းဖိုင်များဖြင့် အခြေခံမှ လက်တွေ့လေ့ကျင့်ခြင်း",
    ],
    materialsHeading: "သင်တန်းကြေး အခမဲ့ဖြစ်ပါတယ်။",
    materialsDescription:
      "လေ့ကျင့်ခန်းဖိုင်များ၊ လေ့လာဖတ်ရှုရန် PDF eBook နှင့် သင်တန်းတင်ဆက်မှု PowerPoint ဖိုင်များအတွက်သာ ၁၀,၀၀၀ ကျပ် ပေးသွင်းရပါမယ်။ သင်တန်းမစမီ ၅ ရက်အတွင်း ပေးသွင်းပြီး ငွေလွှဲအထောက်အထားပုံကို ဆက်သွယ်ပေးပို့နိုင်ပါတယ်။",
    registrationPdf: "/education/student-registration-form.pdf",
    registrationTitle: "Student Registration Form PDF",
    registrationDescription:
      "Student Registration Form PDF ကို download လုပ်ပြီး လိုအပ်သောအချက်အလက်များ ဖြည့်စွက်ကာ သတ်မှတ်ထားသော email သို့ ပေးပို့နိုင်ပါတယ်။",
    payments: [
      {
        method: "KBZPay / AYA Pay",
        accountName: "Aung Myat Kyaw",
        phone: "09421017201",
      },
      {
        method: "Wave Money",
        accountName: "Thin Thin Khaing",
        phone: "09799959841",
      },
    ],
    registrationContactDescription:
      "Form ကို ဖြည့်စွက်ပြီး အောက်ပါ email တစ်ခုခုကို ပေးပို့နိုင်ပါတယ်။ သင်တန်းတက်ရောက်မည့် ဦးရေကို ကန့်သတ်ထားပါတယ်။",
    registrationEmails: [
      "aung.myatkyaw@effectivegroup.org",
      "aungmyatkyaw@gmail.com",
    ],
    galleryLabel: "COURSE PREVIEW",
    galleryTitle: "AutoCAD Foundations",
    galleryAccent: "Swipe to explore.",
    galleryDescription:
      "သင်တန်းအကြောင်းအရာနှင့် အချက်အလက်များကို ပုံများမှတစ်ဆင့် လေ့လာနိုင်ပါတယ်။ Mobile မှာ swipe လုပ်ပြီး Desktop မှာ arrow များဖြင့် ပြောင်းကြည့်နိုင်ပါတယ်။",
    slides: Array.from({ length: 9 }, (_, index) => {
      const number = String(index + 1).padStart(2, "0");
      return {
        src: `/images/education/autocad-foundations/${number}_AutoCAD_Foundations_Carousel.png`,
        alt: `AutoCAD Foundations educational programme slide ${number} of 09`,
      };
    }),
    contactHeading: "သင်တန်းအကြောင်း ဆက်သွယ်မေးမြန်းနိုင်ပါတယ်။",
    telegramUrl: "https://t.me/uaungmyatkyaw",
    facebookUrl: "https://www.facebook.com/Effective.Engineering.Design",
    contactPhone: "09421017201",
  },
};

export const activeEducationalProgramme =
  educationalProgrammes[activeEducationalProgrammeSlug];
