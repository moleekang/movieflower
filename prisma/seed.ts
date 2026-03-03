import { PrismaClient } from '../src/generated/prisma/client.js'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import bcrypt from 'bcryptjs'

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./prisma/dev.db',
})
const prisma = new PrismaClient({ adapter })

async function main() {
  // Admin 유저 생성
  const hashedPassword = await bcrypt.hash('admin1234!', 12)
  const admin = await prisma.user.upsert({
    where: { loginId: 'admin' },
    update: { password: hashedPassword },
    create: {
      loginId: 'admin',
      email: 'admin@admin.movieflower.kr',
      name: '관리자',
      role: 'admin',
      password: hashedPassword,
    },
  })
  console.log('Admin user created:', admin.loginId)

  // 5개 카테고리 생성
  const categoriesData = [
    { name: '근조화환', slug: 'condolence', description: '24시간 전국 당일 배송 · 격조 있는 근조화환', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80' },
    { name: '축하화환', slug: 'celebration', description: '결혼 · 행사 · 수상 축하에 어울리는 화환', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=800&q=80' },
    { name: '승진화환', slug: 'promotion', description: '취임 · 승진 · 영전을 축하하는 품격 있는 화환', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=800&q=80' },
    { name: '개업화환', slug: 'opening', description: '개업 · 이전 · 확장을 축하하는 화환', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800&q=80' },
    { name: '동·서양란', slug: 'orchid', description: '프리미엄 화원에서 선별한 고급 란', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80' },
  ]

  const categories: Record<string, string> = {}
  for (const cat of categoriesData) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, description: cat.description, image: cat.image },
      create: cat,
    })
    categories[cat.slug] = category.id
    console.log('Category:', category.name)
  }

  // 상품 데이터 생성
  const productsData = [
    // 근조화환
    { name: '프리미엄 근조화환', description: '격조 있는 생화로 고인의 마지막 길을 함께합니다', price: 89000, badge: 'BEST', badgeColor: 'bg-rose', categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&q=80' },
    { name: '근조 3단 화환', description: '품격 있는 대형 3단 근조화환', price: 120000, categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80' },
    { name: '근조 2단 화환', description: '가장 많이 찾는 기본 근조화환', price: 70000, categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80' },
    { name: '근조 바구니', description: '빈소에 놓기 좋은 아담한 근조바구니', price: 50000, categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80' },
    { name: '근조 특대 화환', description: '장례식장 입구용 대형 근조화환', price: 150000, badge: 'HOT', badgeColor: 'bg-gold', categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80' },
    { name: '근조 화분', description: '빈소에 어울리는 근조용 화분', price: 45000, categorySlug: 'condolence', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80' },

    // 축하화환
    { name: '화사한 축하화환', description: '특별한 날을 더욱 화사하게 빛내드립니다', price: 65000, badge: 'BEST', badgeColor: 'bg-rose', categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80' },
    { name: '축하 3단 화환', description: '결혼·개업·행사에 품격을 더하는 대형 화환', price: 110000, categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80' },
    { name: '축하 꽃바구니', description: '마음을 전하는 아름다운 꽃바구니', price: 45000, categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80' },
    { name: '웨딩 축하화환', description: '결혼식을 더욱 빛내줄 웨딩 화환', price: 80000, badge: 'NEW', badgeColor: 'bg-green', categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80' },
    { name: '수상 축하화환', description: '수상의 영광을 축하하는 화환', price: 75000, categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80' },
    { name: '공연 축하 꽃다발', description: '공연·콘서트 축하 대형 꽃다발', price: 55000, categorySlug: 'celebration', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80' },

    // 승진화환
    { name: '승진·취임 축하화환', description: '새로운 출발을 축하하는 품격 있는 화환', price: 95000, badge: 'BEST', badgeColor: 'bg-rose', categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1469259943454-aa100abba749?w=600&q=80' },
    { name: '승진 3단 대형화환', description: '임원 승진·취임에 어울리는 대형 화환', price: 130000, categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80' },
    { name: '취임 축하 꽃바구니', description: '격식 있는 취임 축하 꽃바구니', price: 60000, categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80' },
    { name: '영전 축하화환', description: '영전을 축하하는 고급 화환', price: 85000, categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80' },
    { name: '승진 축하 란', description: '품격 있는 호접란으로 승진을 축하합니다', price: 100000, badge: 'HOT', badgeColor: 'bg-gold', categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80' },
    { name: '승진 2단 화환', description: '심플하고 깔끔한 승진 축하 화환', price: 70000, categorySlug: 'promotion', image: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80' },

    // 개업화환
    { name: '개업 축하 3단화환', description: '화려한 개업 축하 대형 화환', price: 100000, badge: 'BEST', badgeColor: 'bg-rose', categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80' },
    { name: '개업 축하 꽃바구니', description: '새 출발을 축하하는 꽃바구니', price: 55000, categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80' },
    { name: '이전 축하화환', description: '사무실 이전을 축하하는 화환', price: 80000, categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80' },
    { name: '개업 스탠드 화환', description: '매장 앞에 세우는 대형 스탠드 화환', price: 120000, badge: 'HOT', badgeColor: 'bg-gold', categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=600&q=80' },
    { name: '개업 축하 화분', description: '오래 두고 볼 수 있는 개업 축하 화분', price: 65000, badge: 'NEW', badgeColor: 'bg-green', categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80' },
    { name: '확장 축하화환', description: '확장 이전을 축하하는 화환', price: 90000, categorySlug: 'opening', image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80' },

    // 동·서양란
    { name: '대형 호접란 (3대)', description: '우아함이 돋보이는 프리미엄 호접란', price: 120000, badge: 'BEST', badgeColor: 'bg-rose', categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1534710961216-75c88202f43e?w=600&q=80' },
    { name: '미니 호접란', description: '작지만 고급스러운 미니 호접란', price: 45000, categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80' },
    { name: '서양란 5대', description: '화려한 5대 서양란 세트', price: 180000, badge: 'HOT', badgeColor: 'bg-gold', categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=600&q=80' },
    { name: '동양란', description: '은은한 향이 일품인 동양란', price: 80000, categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=600&q=80' },
    { name: '호접란 (1대)', description: '감사의 마음을 전하는 호접란 1대', price: 55000, badge: 'NEW', badgeColor: 'bg-green', categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1534710961216-75c88202f43e?w=600&q=80' },
    { name: '프리미엄 서양란 세트', description: '고급 도자기 화분의 프리미엄 란', price: 200000, categorySlug: 'orchid', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80' },
  ]

  // Clear existing products and images
  await prisma.productImage.deleteMany()
  await prisma.product.deleteMany()

  for (const p of productsData) {
    const product = await prisma.product.create({
      data: {
        name: p.name,
        description: p.description,
        price: p.price,
        badge: p.badge ?? null,
        badgeColor: p.badgeColor ?? null,
        categoryId: categories[p.categorySlug],
        images: {
          create: [{ url: p.image, order: 0 }],
        },
      },
    })
    console.log('Product:', product.name)
  }

  // 공지사항 생성
  await prisma.notice.deleteMany()
  const noticesData = [
    { title: '봄 시즌 특가 이벤트 안내', content: '2026년 봄을 맞아 무비플라워에서 특별한 할인 이벤트를 진행합니다. 축하화환, 개업화환 전 상품 15% 할인! 기간: 3월 1일 ~ 3월 31일', tag: '공지', tagColor: 'bg-charcoal' },
    { title: '3월 첫 주문 10% 할인 쿠폰 증정', content: '3월 한 달간 첫 주문 고객님께 10% 할인 쿠폰을 드립니다. 회원가입 후 자동 지급됩니다.', tag: '이벤트', tagColor: 'bg-rose' },
    { title: '배송 가능 지역 확대 안내', content: '도서산간 지역까지 배송 가능 지역이 확대되었습니다. 자세한 내용은 배송 안내를 확인해주세요.', tag: null, tagColor: null },
    { title: '명절 연휴 주문·배송 안내', content: '설 연휴(1/27~1/30) 기간 중 주문 및 배송이 일부 제한될 수 있습니다. 연휴 전 미리 주문해주세요.', tag: null, tagColor: null },
    { title: '고객 리뷰 작성 포인트 적립 안내', content: '리뷰 작성 시 500포인트, 사진 리뷰 작성 시 1,000포인트를 적립해드립니다.', tag: null, tagColor: null },
  ]
  for (const n of noticesData) {
    await prisma.notice.create({ data: n })
  }
  console.log('Notices created:', noticesData.length)

  // 이벤트 생성
  await prisma.event.deleteMany()
  const eventsData = [
    { title: '봄 시즌 전 상품 15% 할인', desc: '축하화환·개업화환 봄맞이 특가!', period: '2026.03.01 ~ 2026.03.31', badge: '진행중', image: 'https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80', detail: '2026년 봄을 맞아 축하화환, 개업화환 전 상품을 15% 할인된 가격으로 만나보세요. 온라인 주문 시 자동 적용됩니다.' },
    { title: '첫 주문 10% 할인 쿠폰', desc: '신규 회원 가입 시 즉시 지급', period: '2026.03.01 ~ 2026.03.31', badge: '진행중', image: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80', detail: '무비플라워에 처음 가입하시는 고객님께 10% 할인 쿠폰을 즉시 드립니다. 모든 상품에 사용 가능합니다.' },
    { title: '리뷰 작성 포인트 2배 적립', desc: '3월 한정 리뷰 이벤트', period: '2026.03.01 ~ 2026.03.31', badge: '진행중', image: 'https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=600&q=80', detail: '3월 한 달간 상품 리뷰 작성 시 포인트를 2배로 적립해드립니다. 텍스트 리뷰 1,000P, 사진 리뷰 2,000P!' },
    { title: '발렌타인데이 특별 구성', desc: '꽃다발 + 초콜릿 세트 20% 할인', period: '2026.02.01 ~ 2026.02.14', badge: '종료', image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80', detail: '발렌타인데이를 맞아 꽃다발과 초콜릿 세트를 특별 할인 가격에 만나보세요.' },
  ]
  for (const e of eventsData) {
    await prisma.event.create({ data: e })
  }
  console.log('Events created:', eventsData.length)

  // 리뷰 생성
  await prisma.review.deleteMany()
  const reviewsData = [
    { stars: 5, text: '급하게 주문했는데 2시간 만에 배송 완료! 사진도 바로 보내줘서 너무 감사했습니다.', author: '김*영', productName: '근조화환' },
    { stars: 5, text: '개업식 당일 이른 아침에도 정확히 배달해주셨어요. 화환이 너무 예뻤습니다!', author: '이*준', productName: '개업화환' },
    { stars: 4, text: '승진 축하로 주문했는데 상대방이 너무 좋아했어요. 구성이 정말 화려해요.', author: '박*현', productName: '승진화환' },
    { stars: 5, text: '란을 선물했는데 품질이 정말 좋았습니다. 다음에도 꼭 이용할게요.', author: '최*미', productName: '서양란' },
    { stars: 5, text: '결혼식 축하화환으로 주문했는데 정말 고급스럽고 예뻤습니다. 추천합니다!', author: '정*수', productName: '축하화환' },
    { stars: 5, text: '전화 상담도 친절하고 배송도 정확해서 매번 이용합니다.', author: '한*아', productName: '근조화환' },
    { stars: 4, text: '가격 대비 구성이 좋아요. 사진과 실물이 거의 같아서 만족합니다.', author: '윤*호', productName: '개업화환' },
    { stars: 5, text: '호접란 3대 선물했는데 받으신 분이 정말 좋아하셨어요!', author: '송*진', productName: '서양란' },
  ]
  for (const r of reviewsData) {
    await prisma.review.create({ data: r })
  }
  console.log('Reviews created:', reviewsData.length)

  console.log('Seed completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
