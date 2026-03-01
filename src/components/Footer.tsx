import Link from "next/link";
import { SITE } from "@/lib/constants";

const categories = [
  { label: "근조화환", href: "/products/condolence" },
  { label: "축하화환", href: "/products/celebration" },
  { label: "승진화환", href: "/products/promotion" },
  { label: "개업화환", href: "/products/opening" },
  { label: "동·서양란", href: "/products/orchid" },
];

const support = [
  { label: "자주 묻는 질문", href: "/support/faq" },
  { label: "주문·배송 조회", href: "/delivery" },
  { label: "1:1 문의", href: "/support/inquiry" },
  { label: "공지사항", href: "/support/notice" },
];

const info = [
  { label: "회사 소개", href: "/about" },
  { label: "이용약관", href: "/terms" },
  { label: "개인정보처리방침", href: "/privacy" },
  { label: "체인점 모집", href: "/franchise" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/60 px-6 lg:px-12 pt-20 pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 lg:gap-16 pb-16 border-b border-white/[0.08]">
        {/* Company */}
        <div>
          <div className="text-2xl font-bold text-white mb-5">
            무비<span className="text-rose-light">플라워</span>
          </div>
          <div className="text-[13px] leading-8">
            대표 : {SITE.ceo}
            <br />
            사업자등록번호 : {SITE.bizNo}
            <br />
            통신판매업신고번호 : {SITE.mailOrderNo}
            <br />
            주소 : {SITE.address}
            <br />
            고객센터 : {SITE.phone}
            <br />
            이메일 : {SITE.email}
          </div>
        </div>

        {/* Columns */}
        {[
          { title: "카테고리", links: categories },
          { title: "고객센터", links: support },
          { title: "이용안내", links: info },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-white mb-6 tracking-wider">{col.title}</h4>
            <ul className="flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-white/50 hover:text-rose-light hover:pl-1 transition-all"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs">
        <span>&copy; 2026 {SITE.name} (대표: {SITE.ceo}). All rights reserved.</span>
        <span>고객센터 운영 {SITE.csHours}</span>
      </div>
    </footer>
  );
}
