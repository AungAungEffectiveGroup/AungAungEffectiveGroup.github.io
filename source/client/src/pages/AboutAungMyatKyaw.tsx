import { ArrowRight, ArrowUpRight, BookOpen, Send, Youtube } from "lucide-react";
import { Link } from "wouter";
import { PageHeading, PageMeta } from "@/components/site/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { teklaChannelUrl, telegramUrl } from "@/data/teklaTraining";
import { tekla2020SeriesPath } from "@/data/tekla2020Training";

export default function AboutAungMyatKyaw() {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <>
      <PageMeta
        title="About Aung Myat Kyaw — Effective Engineering Group"
        description="Learn about Aung Myat Kyaw's engineering-software teaching journey, from Tekla Structures training in 2010 to practical learning resources and video lessons."
      />
      <PageHeading
        eyebrow={isMyanmar ? "သင်ကြားသူအကြောင်း" : "ABOUT THE EDUCATOR"}
        title={isMyanmar ? "Aung Myat Kyaw" : "Aung Myat Kyaw"}
        accent={isMyanmar ? "အသိပညာကို လက်တွေ့မျှဝေခြင်း။" : "Practical knowledge, shared."}
        description={isMyanmar
          ? "Engineering software နှင့် design technology များကို လက်တွေ့သင်ယူနိုင်ရန် သင်တန်းများ၊ video lessons များနှင့် eBooks များမှတစ်ဆင့် အသိပညာမျှဝေသူ။"
          : "An engineering-software educator sharing practical knowledge through training programmes, video lessons, and eBooks."}
      />

      <section className="shell educator-story">
        <div className="educator-story-lead">
          <span className="overline">{isMyanmar ? "သင်ကြားရေးခရီးစဉ်" : "A TEACHING JOURNEY"}</span>
          <h2>
            {isMyanmar ? "Software ကို သိရုံသာမက" : "Not just learning the software."}
            <br />
            <em>{isMyanmar ? "လက်တွေ့အသုံးချတတ်ရန်။" : "Learning to use it in practice."}</em>
          </h2>
          <p>
            {isMyanmar
              ? "Aung Myat Kyaw သည် Tekla Structures ကို ၂၀၁၀ ခုနှစ်မှစ၍ သင်ကြားခဲ့သည်။ အစောပိုင်း သင်ခန်းစာများတွင် Tekla Structures v14 နှင့် Pipe Rack model ကို အသုံးပြုခဲ့ပြီး နောက်ပိုင်းတွင် Tekla Structures 2016၊ 2016i နှင့် 2017 SR1 အတွက် recorded lessons များ မျှဝေခဲ့သည်။"
              : "Aung Myat Kyaw began teaching Tekla Structures in 2010. His early training used Tekla Structures v14 and a Pipe Rack model; later recordings shared lessons using versions 2016, 2016i, and 2017 SR1."}
          </p>
          <p>
            {isMyanmar
              ? "ထိုသင်ကြားရေးအတွေ့အကြုံမှ အခြေခံအဆင့်အတွက် Local Warehouse model များနှင့် အဆင့်မြင့်အတွက် Multi-storey Building model များကို အသုံးပြုသည့် သင်ခန်းစာများအထိ တိုးချဲ့ခဲ့သည်။ ရည်ရွယ်ချက်မှာ software ကို အဆင့်လိုက်နားလည်ပြီး ကိုယ်တိုင် ဆက်လက်လေ့လာနိုင်စေရန် ဖြစ်သည်။"
              : "The learning examples grew from foundational Local Warehouse models to advanced multi-storey building models. The aim is to help learners understand the software step by step and continue practising independently."}
          </p>
          <p>
            {isMyanmar
              ? "ယနေ့တွင် Effective Engineering Group မှတစ်ဆင့် CAD, BIM နှင့် engineering technology ဆိုင်ရာ training များ၊ free learning materials များနှင့် eBooks များကို ဆက်လက်မျှဝေလျက်ရှိသည်။"
              : "Today, Effective Engineering Group continues that knowledge-sharing through CAD, BIM, and engineering-technology training, free learning materials, and eBooks."}
          </p>
        </div>
        <aside className="educator-story-aside">
          <span className="educator-story-mark">AMK</span>
          <span className="overline">{isMyanmar ? "အဓိကမှတ်တိုင်များ" : "MILESTONES"}</span>
          <ol className="educator-timeline">
            <li><strong>2010</strong><span>{isMyanmar ? "Tekla Structures စတင်သင်ကြားခဲ့သည်။" : "Started teaching Tekla Structures."}</span></li>
            <li><strong>v14</strong><span>{isMyanmar ? "Pipe Rack model ကို အခြေခံသော အစောပိုင်းသင်ခန်းစာများ။" : "Early lessons built around a Pipe Rack model."}</span></li>
            <li><strong>2016–17</strong><span>{isMyanmar ? "Tekla Structure version အသစ်များအတွက် recorded lessons များ။" : "Recorded lessons for later Tekla Structure versions."}</span></li>
          </ol>
        </aside>
      </section>

      <section className="shell educator-learning-links">
        <div>
          <span className="overline">{isMyanmar ? "အတူလေ့လာရန်" : "LEARN WITH AUNG MYAT KYAW"}</span>
          <h2>{isMyanmar ? "လေ့လာမှုကို ဆက်လက်ပါ။" : "Continue the learning."}</h2>
          <p>{isMyanmar ? "Tekla Structures video အစီအစဉ်ကို ကြည့်ရှုပါ၊ eBooks များကို လေ့လာပါ၊ သို့မဟုတ် Telegram မှတစ်ဆင့် ဆက်သွယ်ပါ။" : "Explore the Tekla Structures series, browse the eBooks, or connect through Telegram."}</p>
        </div>
        <div className="educator-link-list">
          <Link href={tekla2020SeriesPath} className="educator-link"><BookOpen size={17} /><span>{isMyanmar ? "Tekla Structures 2020 သင်တန်း" : "Tekla Structures 2020 course"}</span><ArrowRight size={16} /></Link>
          <Link href="/books" className="educator-link"><BookOpen size={17} /><span>{isMyanmar ? "eBook စာအုပ်စာရင်း" : "eBook catalogue"}</span><ArrowRight size={16} /></Link>
          <a href={teklaChannelUrl} target="_blank" rel="noreferrer" className="educator-link"><Youtube size={17} /><span>YouTube <small>@aungmyatkyawlesson</small></span><ArrowUpRight size={16} /></a>
          <a href={telegramUrl} target="_blank" rel="noreferrer" className="educator-link"><Send size={17} /><span>Telegram <small>@uaungmyatkyaw</small></span><ArrowUpRight size={16} /></a>
        </div>
      </section>
    </>
  );
}
