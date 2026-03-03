import Link from "next/link";
import FloatingButtons from "@/components/FloatingButtons";
import { getNotices } from "@/app/actions/notice";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "공지사항 | 무비플라워" };

function formatDate(date: Date): string {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

export default async function NoticePage() {
  const notices = await getNotices();

  return (
    <>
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

          {notices.length === 0 ? (
            <p className="text-center text-warm-gray py-20">등록된 공지사항이 없습니다.</p>
          ) : (
            <div className="bg-white rounded-2xl overflow-hidden divide-y divide-light-gray">
              {notices.map((notice) => (
                <Link key={notice.id} href={`/support/notice/${notice.id}`} className="block p-6 hover:bg-light-gray/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      {notice.tag && (
                        <span className={`mt-0.5 px-2.5 py-1 rounded-md text-[11px] font-semibold text-white whitespace-nowrap ${notice.tagColor}`}>
                          {notice.tag}
                        </span>
                      )}
                      <div>
                        <h3 className="text-[15px] font-semibold text-charcoal mb-1">{notice.title}</h3>
                        <p className="text-sm text-warm-gray leading-relaxed line-clamp-2">{notice.content}</p>
                      </div>
                    </div>
                    <span className="text-xs text-warm-gray whitespace-nowrap mt-1">{formatDate(notice.createdAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <FloatingButtons />
    </>
  );
}
