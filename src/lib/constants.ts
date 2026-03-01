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

export const CATEGORIES = [
  {
    id: "condolence",
    name: "근조화환",
    desc: "24시간 빠른 주문",
    count: "01 / 05",
    price: "30,000원~",
    image: IMAGES.condolence,
  },
  {
    id: "celebration",
    name: "축하화환",
    desc: "결혼·행사·수상",
    count: "02 / 05",
    price: "50,000원~",
    image: IMAGES.celebration,
  },
  {
    id: "promotion",
    name: "승진화환",
    desc: "취임·임직원 전달",
    count: "03 / 05",
    price: "80,000원~",
    image: IMAGES.promotion,
  },
  {
    id: "opening",
    name: "개업화환",
    desc: "개업·이전·확장",
    count: "04 / 05",
    price: "60,000원~",
    image: IMAGES.opening,
  },
  {
    id: "orchid",
    name: "동·서양란",
    desc: "고급 란 배달",
    count: "05 / 05",
    price: "70,000원~",
    image: IMAGES.orchid,
  },
] as const;

// ===== 카테고리별 상품 목데이터 =====
export interface Product {
  id: number;
  category: string;
  name: string;
  desc: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeColor?: string;
  image: string;
}

export const ALL_PRODUCTS: Product[] = [
  // 근조화환
  { id: 101, category: "condolence", name: "프리미엄 근조화환", desc: "격조 있는 생화로 고인의 마지막 길을 함께합니다", price: 89000, badge: "BEST", badgeColor: "bg-rose", image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&q=80" },
  { id: 102, category: "condolence", name: "근조 3단 화환", desc: "품격 있는 대형 3단 근조화환", price: 120000, image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80" },
  { id: 103, category: "condolence", name: "근조 2단 화환", desc: "가장 많이 찾는 기본 근조화환", price: 70000, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80" },
  { id: 104, category: "condolence", name: "근조 바구니", desc: "빈소에 놓기 좋은 아담한 근조바구니", price: 50000, image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80" },
  { id: 105, category: "condolence", name: "근조 특대 화환", desc: "장례식장 입구용 대형 근조화환", price: 150000, badge: "HOT", badgeColor: "bg-gold", image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80" },
  { id: 106, category: "condolence", name: "근조 화분", desc: "빈소에 어울리는 근조용 화분", price: 45000, image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80" },

  // 축하화환
  { id: 201, category: "celebration", name: "화사한 축하화환", desc: "특별한 날을 더욱 화사하게 빛내드립니다", price: 65000, badge: "BEST", badgeColor: "bg-rose", image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80" },
  { id: 202, category: "celebration", name: "축하 3단 화환", desc: "결혼·개업·행사에 품격을 더하는 대형 화환", price: 110000, image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80" },
  { id: 203, category: "celebration", name: "축하 꽃바구니", desc: "마음을 전하는 아름다운 꽃바구니", price: 45000, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80" },
  { id: 204, category: "celebration", name: "웨딩 축하화환", desc: "결혼식을 더욱 빛내줄 웨딩 화환", price: 80000, badge: "NEW", badgeColor: "bg-green", image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80" },
  { id: 205, category: "celebration", name: "수상 축하화환", desc: "수상의 영광을 축하하는 화환", price: 75000, image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80" },
  { id: 206, category: "celebration", name: "공연 축하 꽃다발", desc: "공연·콘서트 축하 대형 꽃다발", price: 55000, image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80" },

  // 승진화환
  { id: 301, category: "promotion", name: "승진·취임 축하화환", desc: "새로운 출발을 축하하는 품격 있는 화환", price: 95000, badge: "BEST", badgeColor: "bg-rose", image: "https://images.unsplash.com/photo-1469259943454-aa100abba749?w=600&q=80" },
  { id: 302, category: "promotion", name: "승진 3단 대형화환", desc: "임원 승진·취임에 어울리는 대형 화환", price: 130000, image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80" },
  { id: 303, category: "promotion", name: "취임 축하 꽃바구니", desc: "격식 있는 취임 축하 꽃바구니", price: 60000, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80" },
  { id: 304, category: "promotion", name: "영전 축하화환", desc: "영전을 축하하는 고급 화환", price: 85000, image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80" },
  { id: 305, category: "promotion", name: "승진 축하 란", desc: "품격 있는 호접란으로 승진을 축하합니다", price: 100000, badge: "HOT", badgeColor: "bg-gold", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80" },
  { id: 306, category: "promotion", name: "승진 2단 화환", desc: "심플하고 깔끔한 승진 축하 화환", price: 70000, image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80" },

  // 개업화환
  { id: 401, category: "opening", name: "개업 축하 3단화환", desc: "화려한 개업 축하 대형 화환", price: 100000, badge: "BEST", badgeColor: "bg-rose", image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80" },
  { id: 402, category: "opening", name: "개업 축하 꽃바구니", desc: "새 출발을 축하하는 꽃바구니", price: 55000, image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80" },
  { id: 403, category: "opening", name: "이전 축하화환", desc: "사무실 이전을 축하하는 화환", price: 80000, image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80" },
  { id: 404, category: "opening", name: "개업 스탠드 화환", desc: "매장 앞에 세우는 대형 스탠드 화환", price: 120000, badge: "HOT", badgeColor: "bg-gold", image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80" },
  { id: 405, category: "opening", name: "개업 축하 화분", desc: "오래 두고 볼 수 있는 개업 축하 화분", price: 65000, badge: "NEW", badgeColor: "bg-green", image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80" },
  { id: 406, category: "opening", name: "확장 축하화환", desc: "확장 이전을 축하하는 화환", price: 90000, image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80" },

  // 동·서양란
  { id: 501, category: "orchid", name: "대형 호접란 (3대)", desc: "우아함이 돋보이는 프리미엄 호접란", price: 120000, badge: "BEST", badgeColor: "bg-rose", image: "https://images.unsplash.com/photo-1534710961216-75c88202f43e?w=600&q=80" },
  { id: 502, category: "orchid", name: "미니 호접란", desc: "작지만 고급스러운 미니 호접란", price: 45000, image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80" },
  { id: 503, category: "orchid", name: "서양란 5대", desc: "화려한 5대 서양란 세트", price: 180000, badge: "HOT", badgeColor: "bg-gold", image: "https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=600&q=80" },
  { id: 504, category: "orchid", name: "동양란", desc: "은은한 향이 일품인 동양란", price: 80000, image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80" },
  { id: 505, category: "orchid", name: "호접란 (1대)", desc: "감사의 마음을 전하는 호접란 1대", price: 55000, badge: "NEW", badgeColor: "bg-green", image: "https://images.unsplash.com/photo-1534710961216-75c88202f43e?w=600&q=80" },
  { id: 506, category: "orchid", name: "프리미엄 서양란 세트", desc: "고급 도자기 화분의 프리미엄 란", price: 200000, image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80" },
];

export const BEST_PRODUCTS = ALL_PRODUCTS.filter(
  (p) => [101, 201, 301, 501].includes(p.id)
);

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

export const NOTICES = [
  { tag: "공지", tagColor: "bg-charcoal", title: "봄 시즌 특가 이벤트 안내", date: "2026.03.01", content: "2026년 봄을 맞아 무비플라워에서 특별한 할인 이벤트를 진행합니다. 축하화환, 개업화환 전 상품 15% 할인! 기간: 3월 1일 ~ 3월 31일" },
  { tag: "이벤트", tagColor: "bg-rose", title: "3월 첫 주문 10% 할인 쿠폰 증정", date: "2026.02.28", content: "3월 한 달간 첫 주문 고객님께 10% 할인 쿠폰을 드립니다. 회원가입 후 자동 지급됩니다." },
  { tag: null, tagColor: null, title: "배송 가능 지역 확대 안내", date: "2026.02.20", content: "도서산간 지역까지 배송 가능 지역이 확대되었습니다. 자세한 내용은 배송 안내를 확인해주세요." },
  { tag: null, tagColor: null, title: "명절 연휴 주문·배송 안내", date: "2026.01.15", content: "설 연휴(1/27~1/30) 기간 중 주문 및 배송이 일부 제한될 수 있습니다. 연휴 전 미리 주문해주세요." },
  { tag: null, tagColor: null, title: "고객 리뷰 작성 포인트 적립 안내", date: "2025.12.30", content: "리뷰 작성 시 500포인트, 사진 리뷰 작성 시 1,000포인트를 적립해드립니다." },
] as const;

export const REVIEWS = [
  { stars: 5, text: "급하게 주문했는데 2시간 만에 배송 완료! 사진도 바로 보내줘서 너무 감사했습니다.", author: "김*영", product: "근조화환" },
  { stars: 5, text: "개업식 당일 이른 아침에도 정확히 배달해주셨어요. 화환이 너무 예뻤습니다!", author: "이*준", product: "개업화환" },
  { stars: 4, text: "승진 축하로 주문했는데 상대방이 너무 좋아했어요. 구성이 정말 화려해요.", author: "박*현", product: "승진화환" },
  { stars: 5, text: "란을 선물했는데 품질이 정말 좋았습니다. 다음에도 꼭 이용할게요.", author: "최*미", product: "서양란" },
  { stars: 5, text: "결혼식 축하화환으로 주문했는데 정말 고급스럽고 예뻤습니다. 추천합니다!", author: "정*수", product: "축하화환" },
  { stars: 5, text: "전화 상담도 친절하고 배송도 정확해서 매번 이용합니다.", author: "한*아", product: "근조화환" },
  { stars: 4, text: "가격 대비 구성이 좋아요. 사진과 실물이 거의 같아서 만족합니다.", author: "윤*호", product: "개업화환" },
  { stars: 5, text: "호접란 3대 선물했는데 받으신 분이 정말 좋아하셨어요!", author: "송*진", product: "서양란" },
] as const;

// ===== 이벤트 목데이터 =====
export interface EventItem {
  id: number;
  title: string;
  desc: string;
  period: string;
  badge?: string;
  image: string;
  detail: string;
}

export const EVENTS: EventItem[] = [
  { id: 1, title: "봄 시즌 전 상품 15% 할인", desc: "축하화환·개업화환 봄맞이 특가!", period: "2026.03.01 ~ 2026.03.31", badge: "진행중", image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80", detail: "2026년 봄을 맞아 축하화환, 개업화환 전 상품을 15% 할인된 가격으로 만나보세요. 온라인 주문 시 자동 적용됩니다." },
  { id: 2, title: "첫 주문 10% 할인 쿠폰", desc: "신규 회원 가입 시 즉시 지급", period: "2026.03.01 ~ 2026.03.31", badge: "진행중", image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80", detail: "무비플라워에 처음 가입하시는 고객님께 10% 할인 쿠폰을 즉시 드립니다. 모든 상품에 사용 가능합니다." },
  { id: 3, title: "리뷰 작성 포인트 2배 적립", desc: "3월 한정 리뷰 이벤트", period: "2026.03.01 ~ 2026.03.31", badge: "진행중", image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80", detail: "3월 한 달간 상품 리뷰 작성 시 포인트를 2배로 적립해드립니다. 텍스트 리뷰 1,000P, 사진 리뷰 2,000P!" },
  { id: 4, title: "발렌타인데이 특별 구성", desc: "꽃다발 + 초콜릿 세트 20% 할인", period: "2026.02.01 ~ 2026.02.14", badge: "종료", image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80", detail: "발렌타인데이를 맞아 꽃다발과 초콜릿 세트를 특별 할인 가격에 만나보세요." },
];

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
