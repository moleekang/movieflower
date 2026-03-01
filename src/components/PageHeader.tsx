import Image from "next/image";

interface PageHeaderProps {
  label: string;
  title: string;
  desc?: string;
  image: string;
}

export default function PageHeader({ label, title, desc, image }: PageHeaderProps) {
  return (
    <div className="relative h-[300px] lg:h-[360px] flex items-end overflow-hidden">
      <Image src={image} alt={title} fill className="object-cover" priority sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 px-6 lg:px-12 pb-12 text-white">
        <p className="text-xs font-semibold tracking-[3px] uppercase mb-3 text-rose-light">
          {label}
        </p>
        <h1 className="text-3xl lg:text-[44px] font-extrabold tracking-tight mb-2">{title}</h1>
        {desc && <p className="text-sm text-white/70 font-light">{desc}</p>}
      </div>
    </div>
  );
}
