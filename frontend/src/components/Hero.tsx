import Image from "next/image";
import { Profile } from "../types/content";

interface HeroProps {
  profile?: Profile;
}

export default function Hero({ profile }: HeroProps) {
  return (
    <section className="grid gap-10 rounded-3xl p-10 glass md:grid-cols-2">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Available for collaborations</p>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          {profile?.headline || "Full-stack engineer crafting bold experiences."}
        </h1>
        <p className="text-lg text-slate-200">
          {profile?.bio ||
            "I blend expressive interfaces with scalable APIs. I love teaching through visualizations and writing about what I learn."}
        </p>
        <div className="flex flex-wrap gap-3">
          {(profile?.tags || ["Next.js", "Express", "Mongoose", "RTK Query"]).map((tag) => (
            <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a
            href={profile?.resumeUrl || "#"}
            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-slate-100"
          >
            Download Resume
          </a>
          {profile?.location && <span className="text-slate-400">📍 {profile.location}</span>}
        </div>
      </div>
      <div className="relative">
        <div className="absolute -left-6 -top-8 h-20 w-20 rounded-full bg-gradient-to-br from-purple-500/40 to-cyan-400/40 blur-3xl" />
        <div className="absolute -right-4 -bottom-8 h-28 w-28 rounded-full bg-gradient-to-br from-cyan-400/30 to-purple-500/30 blur-3xl" />
          <div className="relative grid h-full place-items-center rounded-3xl border border-white/10 bg-black/40 p-8 shadow-2xl">
            <div className="aspect-square w-48 overflow-hidden rounded-2xl border border-white/10 shadow-xl">
            <div className="relative h-full w-full">
              <Image
                src={
                  profile?.avatarUrl ||
                  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80"
                }
                alt="Portrait"
                fill
                sizes="200px"
                className="rounded-2xl object-cover"
                priority
              />
            </div>
          </div>
          <div className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            <p>Currently exploring better ways to teach algorithms with visuals and sound.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
