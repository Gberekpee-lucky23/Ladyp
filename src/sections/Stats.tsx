import { useCountUp, useScrollReveal } from "@/hooks/useScrollReveal";

const stats = [
  { value: 500, suffix: "+", label: "Deliveries Completed" },
  { value: 20, suffix: "+", label: "Materials Available" },
  { value: 24, suffix: "hrs", label: "Average Delivery Time" },
  { value: 100, suffix: "%", label: "Quality Guaranteed" },
];

export default function Stats() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-deep-orange py-12 lg:py-16">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const countRef = useCountUp(value, suffix, 2);

  return (
    <div className="text-center relative" data-reveal>
      <div className="text-white font-bold text-[2.5rem] leading-none">
        <span ref={countRef}>0{suffix}</span>
      </div>
      <div className="text-white/80 text-sm font-medium uppercase tracking-[0.05em] mt-2">
        {label}
      </div>
    </div>
  );
}
