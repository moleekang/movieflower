import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { NOTICES } from "@/lib/constants";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "공지사항 | 무비플라워" };

export default function NoticePage() {
  return (
    <>
      <Header />
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-4xl mx-auto">
          <Link href="/support" className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors">
            <ArrowLeft size={16} /> 고객센터
          </Link>
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">Notice</p>
            <h1 className="text-3xl lg:text-[40px] font-extrabold text-charcoal tracking-tight">공지사항</h1>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden divide-y divide-light-gray">
            {NOTICES.map((notice, i) => (
              <div key={i} className="p-6 hover:bg-light-gray/50 transition-colors cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    {notice.tag && (
                      <span className={`mt-0.5 px-2.5 py-1 rounded-md text-[11px] font-semibold text-white whitespace-nowrap ${notice.tagColor}`}>
                        {notice.tag}
                      </span>
                    )}
                    <div>
                      <h3 className="text-[15px] font-semibold text-charcoal mb-2">{notice.title}</h3>
                      <p className="text-sm text-warm-gray leading-relaxed">{notice.content}</p>
                    </div>
                  </div>
                  <span className="text-xs text-warm-gray whitespace-nowrap mt-1">{notice.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
