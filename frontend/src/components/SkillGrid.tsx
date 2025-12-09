import { Skill } from "../types/content";

interface SkillGridProps {
  skills: Skill[];
}

export default function SkillGrid({ skills }: SkillGridProps) {
  const items = skills.length
    ? skills
    : [
        { _id: "1", name: "Next.js", level: "Expert", description: "App Router, dynamic data fetching" },
        { _id: "2", name: "Express", level: "Advanced", description: "REST APIs, auth, websockets" },
        { _id: "3", name: "Mongo + Mongoose", level: "Advanced", description: "Schema design, aggregations" },
      ];

  return (
    <section className="glass rounded-3xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Capabilities</p>
          <h2 className="text-2xl font-semibold text-white">Skills that ship products</h2>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((skill) => (
          <div key={skill._id} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-100 shadow-lg transition hover:-translate-y-1 hover:border-white/30">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{skill.name}</h3>
              <span className="text-xs text-slate-300">{skill.level || "Pro"}</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{skill.description || "Description coming soon."}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
