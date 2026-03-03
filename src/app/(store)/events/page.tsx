import Image from "next/image";
import FloatingButtons from "@/components/FloatingButtons";
import PageHeader from "@/components/PageHeader";
import { getEvents } from "@/app/actions/event";

export const metadata = { title: "이벤트 | 무비플라워" };

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <PageHeader
        label="Events"
        title="이벤트"
        desc="무비플라워의 특별한 혜택을 만나보세요"
        image="https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=1920&q=80"
      />
      <section className="py-16 px-6 lg:px-12 bg-cream">
        {events.length === 0 ? (
          <p className="text-center text-warm-gray py-20">진행 중인 이벤트가 없습니다.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all group"
              >
                {event.image && (
                  <div className="relative h-[220px] overflow-hidden">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {event.badge && (
                      <span
                        className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white ${
                          event.badge === "진행중" ? "bg-rose" : "bg-warm-gray"
                        }`}
                      >
                        {event.badge}
                      </span>
                    )}
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-charcoal mb-2">{event.title}</h3>
                  <p className="text-sm text-warm-gray mb-3">{event.desc}</p>
                  <p className="text-xs text-warm-gray mb-4">{event.period}</p>
                  <p className="text-sm text-charcoal leading-relaxed">{event.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
      <FloatingButtons />
    </>
  );
}
