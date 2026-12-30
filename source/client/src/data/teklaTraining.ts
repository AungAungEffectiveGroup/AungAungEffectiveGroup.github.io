export type TeklaLesson = {
  slug: string;
  number: string;
  title: string;
  videoId: string;
  duration: string;
  summaryMm: string;
};

export const teklaSeriesPath =
  "/training/tekla-structures-free-knowledge-sharing";
export const teklaPlaylistId = "PLHDpM0cGn6xKlgEWi7nFdWS8aTVJ9ka5y";
export const teklaPlaylistUrl = `https://www.youtube.com/playlist?list=${teklaPlaylistId}`;
export const teklaChannelUrl = "https://www.youtube.com/@aungmyatkyawlesson";
export const telegramUrl = "https://t.me/uaungmyatkyaw";

export const teklaLessons: TeklaLesson[] = [
  {
    slug: "lesson-01",
    number: "01",
    title: "Tekla 2016 Installation Guide",
    videoId: "qlFvQxtU7fk",
    duration: "18:13",
    summaryMm:
      "Tekla Structures 2016 ကို စတင်တပ်ဆင်အသုံးပြုနိုင်ရန် လိုအပ်သော installation အဆင့်များနှင့် အခြေခံပြင်ဆင်မှုများကို လေ့လာပါ။",
  },
  {
    slug: "lesson-02",
    number: "02",
    title: "Why Do We Use Tekla Structures? — Part 1",
    videoId: "eqaMpORMLAQ",
    duration: "14:27",
    summaryMm:
      "Structural modelling နှင့် detailing လုပ်ငန်းများတွင် Tekla Structures ကို ဘာကြောင့်အသုံးပြုကြောင်းနှင့် ၎င်း၏ လက်တွေ့အသုံးဝင်မှုကို မိတ်ဆက်ထားသည်။",
  },
  {
    slug: "lesson-03",
    number: "03",
    title: "Why Do We Use Tekla Structures? — Part 2",
    videoId: "3PT_7KGgTXQ",
    duration: "12:33",
    summaryMm:
      "ပထမပိုင်းကို ဆက်လက်ပြီး Tekla Structures ကို structural project များတွင် အသုံးချရသည့် အကြောင်းရင်းများကို ဆက်လက်ရှင်းပြထားသည်။",
  },
  {
    slug: "lesson-04",
    number: "04",
    title: "The First Three Steps",
    videoId: "yRNIsILvqc0",
    duration: "25:15",
    summaryMm:
      "Model တစ်ခုကို စတင်တည်ဆောက်ရာတွင် အစပြုရမည့် အခြေခံအဆင့်သုံးဆင့်ကို လိုက်နာရလွယ်ကူအောင် တစ်ဆင့်ချင်း လေ့လာပါ။",
  },
  {
    slug: "lesson-05",
    number: "05",
    title: "Basic Rules for Modeling — Part 1",
    videoId: "uG9SLK4iMHI",
    duration: "17:36",
    summaryMm:
      "Tekla Structures ထဲတွင် model တည်ဆောက်သည့်အခါ တိကျပြီး စနစ်ကျစေရန် လိုက်နာသင့်သော modelling အခြေခံစည်းမျဉ်းများကို စတင်မိတ်ဆက်ထားသည်။",
  },
  {
    slug: "lesson-06",
    number: "06",
    title: "Basic Rules for Modeling — Part 2",
    videoId: "NlfM9vtE6kY",
    duration: "22:14",
    summaryMm:
      "Modelling အခြေခံစည်းမျဉ်းများကို ဒုတိယပိုင်းအဖြစ် ဆက်လက်လေ့လာပြီး model ကို တစ်သမတ်တည်း ထိန်းသိမ်းနိုင်ရန် အာရုံစိုက်ပါ။",
  },
  {
    slug: "lesson-07",
    number: "07",
    title: "Basic Rules for Modeling — Part 3",
    videoId: "JkwyAm6-bHw",
    duration: "21:47",
    summaryMm:
      "Modelling အခြေခံစည်းမျဉ်းများ၏ နောက်ဆုံးပိုင်းကို လေ့လာပြီး ယခင်သင်ခန်းစာများနှင့် ချိတ်ဆက်ကာ ပိုမိုစနစ်ကျသော workflow တစ်ခု တည်ဆောက်ပါ။",
  },
];

export const teklaBookLinks = [
  {
    label: "Getting Started with Tekla Structures",
    href: "/books#catalogue-book-07",
    note: "Coming soon in the eBook catalogue",
  },
  {
    label: "Tekla Structures Steel Detailing Guide for Advanced User",
    href: "/books#catalogue-book-08",
    note: "Coming soon in the eBook catalogue",
  },
];
