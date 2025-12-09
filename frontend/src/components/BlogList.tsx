import Link from "next/link";
import { BlogPost } from "../types/content";

interface BlogListProps {
  posts: BlogPost[];
}

export default function BlogList({ posts }: BlogListProps) {
  const items =
    posts.length > 0
      ? posts
      : [
          {
            _id: "1",
            title: "Why I visualize algorithms",
            slug: "why-visualize",
            excerpt: "Turning complex topics into playful experiences.",
            content: "",
            published: true,
          },
          {
            _id: "2",
            title: "Building editable portfolios",
            slug: "editable-portfolio",
            excerpt: "How I let clients tweak their copy and images safely.",
            content: "",
            published: true,
          },
        ];

  return (
    <section className="glass rounded-3xl p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Writing</p>
          <h2 className="text-2xl font-semibold text-white">Latest thoughts</h2>
        </div>
        <Link href="/blog" className="text-sm text-slate-200 underline-offset-4 hover:underline">
          View all
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slug}`}
            className="group rounded-2xl border border-white/10 bg-white/5 p-5 text-slate-100 shadow-lg transition hover:-translate-y-1 hover:border-white/30"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold group-hover:text-white">{post.title}</h3>
              <span className="text-xs text-slate-300">blog</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{post.excerpt || post.content.slice(0, 120)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
