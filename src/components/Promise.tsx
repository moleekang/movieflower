import { Truck, Camera, Leaf, Phone } from "lucide-react";
import { PROMISES } from "@/lib/constants";
import FadeUp from "./FadeUp";

const iconMap = {
  truck: Truck,
  camera: Camera,
  leaf: Leaf,
  phone: Phone,
} as const;

const gradients = [
  "from-rose to-rose-dark",
  "from-gold to-[#96724a]",
  "from-green to-[#365230]",
  "from-teal-600 to-teal-800",
];

export default function Promise() {
  return (
    <section className="py-24 lg:py-30 px-6 lg:px-12 bg-charcoal text-white relative overflow-hidden">
      {/* Deco */}
      <div className="absolute -top-1/2 -right-[10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(196,114,127,0.08)_0%,transparent_70%)] rounded-full" />

      <FadeUp>
        <div className="text-center max-w-[600px] mx-auto mb-16">
          <p className="text-xs font-semibold tracking-[3px] text-rose-light uppercase mb-4">
            Our Promise
          </p>
          <h2 className="text-3xl lg:text-[40px] font-extrabold leading-snug tracking-tight">
            무비플라워의 약속
          </h2>
        </div>
      </FadeUp>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 stagger">
        {PROMISES.map((item, i) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          return (
            <FadeUp key={item.title}>
              <div className="text-center p-8 lg:p-10 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] hover:-translate-y-1.5 transition-all duration-400">
                <div
                  className={`w-[72px] h-[72px] rounded-2xl mx-auto mb-6 flex items-center justify-center bg-gradient-to-br ${gradients[i]}`}
                >
                  <Icon size={32} className="text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold mb-4">{item.title}</h3>
                <p className="text-[13px] leading-[1.8] text-white/60 whitespace-pre-line">
                  {item.desc}
                </p>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </section>
  );
}
