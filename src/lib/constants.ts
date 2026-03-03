export const SITE = {
  name: "무비플라워",
  nameEn: "MOVIE FLOWER",
  slogan: "감동을 배달합니다",
  phone: "000-0000-0000",
  email: "movieflower@email.com",
  ceo: "박영화",
  bizNo: "000-00-00000",
  mailOrderNo: "제 0000-0000-0000 호",
  address: "(주소 기입)",
  csHours: "09:00 ~ 22:00 (연중무휴)",
} as const;

export const NAV_ITEMS = [
  { label: "근조화환", href: "/products/condolence" },
  { label: "축하화환", href: "/products/celebration" },
  { label: "승진화환", href: "/products/promotion" },
  { label: "개업화환", href: "/products/opening" },
  { label: "동·서양란", href: "/products/orchid" },
  { label: "이벤트", href: "/events" },
  { label: "고객센터", href: "/support" },
] as const;

// ===== 이미지 URLs (검증 완료) =====
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1920&q=80",
  condolence: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80",
  celebration: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80",
  promotion: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&q=80",
  opening: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80",
  orchid: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
  orchidBanner: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=1200&q=80",
} as const;

export const PROMISES = [
  {
    title: "전국 당일 배송",
    desc: "주문 후 2~3시간 이내\n전국 어디서나 배송\n24시간 주문 가능",
    icon: "truck",
  },
  {
    title: "배송 완료 사진 전송",
    desc: "배송 완료 시\n실물 사진을 문자로\n즉시 전달해드립니다",
    icon: "camera",
  },
  {
    title: "신선도 보장",
    desc: "당일 입고된 신선한\n생화만을 사용하여\n품격 있게 제작합니다",
    icon: "leaf",
  },
  {
    title: "365일 상담",
    desc: "연중무휴 고객 상담\n빠른 응대로\n불편함을 최소화합니다",
    icon: "phone",
  },
] as const;


// ===== FAQ 목데이터 =====
export const FAQS = [
  { q: "주문 후 배송까지 얼마나 걸리나요?", a: "주문 확인 후 2~3시간 이내에 배송됩니다. 지역 및 시간대에 따라 다소 차이가 있을 수 있습니다. 당일 배송을 원하시면 오후 3시 이전에 주문해주세요." },
  { q: "배송 가능 지역은 어디인가요?", a: "전국 배송 가능합니다. 도서산간 지역도 배송 가능하나, 일부 지역은 배송 시간이 추가될 수 있습니다." },
  { q: "주문 취소 및 환불은 어떻게 하나요?", a: "제작 착수 전 주문 취소가 가능합니다. 고객센터(000-0000-0000)로 연락주시면 빠르게 처리해드립니다. 배송 완료 후에는 상품 특성상 환불이 어렵습니다." },
  { q: "화환에 문구를 넣을 수 있나요?", a: "네, 주문 시 리본 문구를 자유롭게 입력하실 수 있습니다. 보내시는 분, 받으시는 분 성함과 축하/조문 문구를 기재해주세요." },
  { q: "배송 완료 사진을 받을 수 있나요?", a: "네, 배송 완료 시 실물 사진을 주문 시 입력하신 연락처로 문자 전송해드립니다." },
  { q: "결제 수단은 무엇이 있나요?", a: "신용카드, 계좌이체, 무통장입금, 카카오페이, 네이버페이 등 다양한 결제 수단을 지원합니다." },
  { q: "영수증 발행이 가능한가요?", a: "현금영수증, 세금계산서 모두 발행 가능합니다. 주문 시 요청사항에 기재하시거나 고객센터로 문의해주세요." },
  { q: "야간이나 공휴일에도 주문할 수 있나요?", a: "24시간 365일 주문 가능합니다. 야간 주문의 경우 다음 날 아침 배송으로 처리됩니다." },
] as const;
