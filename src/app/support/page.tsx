import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import { HelpCircle, Search, MessageSquare, Bell, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export const metadata = { title: "고객센터 | 무비플라워" };

const menus = [
  { href: "/support/faq", icon: HelpCircle, title: "자주 묻는 질문", desc: "주문·배송·결제 관련 FAQ" },
  { href: "/delivery", icon: Search, title: "주문·배송 조회", desc: "실시간 배송 상태 확인" },
  { href: "/support/inquiry", icon: MessageSquare, title: "1:1 문의", desc: "궁금한 점을 남겨주세요" },
  { href: "/support/notice", icon: Bell, title: "공지사항", desc: "무비플라워 소식 및 안내" },
  { href: "/support/reviews", icon: MessageSquare, title: "고객 후기", desc: "실제 이용 고객의 생생한 후기" },
];

export default function SupportPage() {
  return (
    <>
      <Header />
      <div className="pt-20" />
      <section className="py-16 px-6 lg:px-12 bg-cream min-h-[70vh]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[3px] text-rose uppercase mb-4">
              Customer Center
            </p>
            <h1 className="text-3xl lg:text-[44px] font-extrabold text-charcoal tracking-tight mb-4">
              고객센터
            </h1>
            <p className="text-warm-gray">무엇을 도와드릴까요?</p>
          </div>

          {/* Phone CTA */}
          <div className="bg-charcoal text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-rose flex items-center justify-center">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-lg font-bold">{SITE.phone}</p>
                <p className="text-sm text-white/60">운영시간 {SITE.csHours}</p>
              </div>
            </div>
            <a
              href={`tel:${SITE.phone}`}
              className="px-8 py-3 bg-white text-charcoal rounded-full font-semibold text-sm hover:bg-rose hover:text-white transition-all"
            >
              전화 상담하기
            </a>
          </div>

          {/* Menu grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menus.map((menu) => {
              const Icon = menu.icon;
              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className="bg-white p-6 rounded-2xl hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all group"
                >
                  <Icon size={28} className="text-rose mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-base font-bold text-charcoal mb-1">{menu.title}</h3>
                  <p className="text-sm text-warm-gray">{menu.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
      <FloatingButtons />
    </>
  );
}
