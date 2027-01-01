import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function TrainingKnowledgeCTA({
  className = "",
}: {
  className?: string;
}) {
  const { language } = useLanguage();
  const isMyanmar = language === "my";

  return (
    <section
      className={`shell training-knowledge-cta ${className}`.trim()}
      aria-labelledby="training-knowledge-cta-title"
    >
      <div className="training-knowledge-cta-copy">
        <span className="overline">
          <BookOpen size={15} />
          {isMyanmar ? "TRAINING / KNOWLEDGE SHARING" : "TRAINING / KNOWLEDGE SHARING"}
        </span>
        <h2 id="training-knowledge-cta-title">
          {isMyanmar ? (
            <>
              Tekla Structures အခမဲ့သင်ခန်းစာများ
              <br />
              <em>ယခု စတင်လေ့လာပါ။</em>
            </>
          ) : (
            <>
              Free Tekla Structures Lessons
              <br />
              <em>Start Learning.</em>
            </>
          )}
        </h2>
        <p>
          {isMyanmar
            ? "အခမဲ့ Tekla Structures video သင်ခန်းစာများကို အစဉ်လိုက်လေ့လာပြီး သင်တန်းအစီအစဉ်များနှင့် လေ့လာရေးအရင်းအမြစ်များကို ဆက်လက်ကြည့်ရှုပါ။"
            : "Follow the free Tekla Structures video lessons, then explore related programmes and learning resources."}
        </p>
      </div>
      <div className="training-knowledge-cta-actions">
        <Link href="/training/tekla-structures-2020-course" className="button button-copper">
          {isMyanmar ? "Tekla သင်ခန်းစာများ စတင်ရန်" : "Free Tekla Structures Lessons — Start Learning"}
          <ArrowRight size={17} />
        </Link>
        <Link href="/training" className="training-knowledge-cta-all">
          {isMyanmar ? "Training အားလုံးကို ကြည့်ရန်" : "Explore all Training"}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
