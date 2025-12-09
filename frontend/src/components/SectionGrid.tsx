import { Section } from "../types/content";

interface SectionGridProps {
  sections: Section[];
}

export default function SectionGrid({ sections }: SectionGridProps) {
  const items =
    sections.length > 0
      ? sections
      : [
          { _id: "1", title: "Freelance API work", slug: "api", content: "Shipped secure APIs and dashboards." },
          { _id: "2", title: "Design systems", slug: "design", content: "Built component kits with accessibility baked in." },
          { _id: "3", title: "Data stories", slug: "data", content: "Visual narratives with charts and simulations." },
        ];

  return (
    <section className="glass rounded-3xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Highlights</p>
          <h2 className="text-2xl font-semibold text-white">Recent sections</h2>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div key={item._id} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 text-slate-100 shadow-lg transition hover:-translate-y-1 hover:border-white/30">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <span className="text-[11px] uppercase tracking-[0.2em] text-slate-300">{item.slug}</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{item.content || "Details coming soon."}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
