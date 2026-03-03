import Link from "next/link";
import { notFound } from "next/navigation";
import FloatingButtons from "@/components/FloatingButtons";
import { getNotice } from "@/app/actions/notice";
import { ArrowLeft } from "lucide-react";

function formatDate(date: Date): string {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}.${m}.${day}`;
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const notice = await getNotice(id);

  if (!notice) {
    notFound();
  }

  return (
    <>
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/support/notice"
            className="inline-flex items-center gap-2 text-sm text-warm-gray hover:text-rose mb-8 transition-colors"
          >
            <ArrowLeft size={16} /> 공지사항 목록
          </Link>

          <article className="bg-white rounded-2xl p-8 lg:p-10">
            {/* Header */}
            <div className="border-b border-light-gray pb-6 mb-6">
              <div className="flex items-center gap-3 mb-3">
                {notice.tag && (
                  <span
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold text-white ${notice.tagColor}`}
                  >
                    {notice.tag}
                  </span>
                )}
                <span className="text-sm text-warm-gray">
                  {formatDate(notice.createdAt)}
                </span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-charcoal">
                {notice.title}
              </h1>
            </div>

            {/* Content */}
            <div className="text-[15px] text-charcoal leading-relaxed whitespace-pre-wrap">
              {notice.content}
            </div>
          </article>
        </div>
      </section>
      <FloatingButtons />
    </>
  );
}
