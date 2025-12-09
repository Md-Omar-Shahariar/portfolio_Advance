"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import { useGetBlogPostsQuery } from "../../lib/api";

export default function BlogPage() {
  const { data: posts = [] } = useGetBlogPostsQuery();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Writing</p>
          <h1 className="text-4xl font-bold text-white">Blog</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <Link
              key={post._id}
              href={`/blog/${post.slug}`}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-100 transition hover:-translate-y-1 hover:border-white/30"
            >
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{post.excerpt || post.content.slice(0, 140)}...</p>
            </Link>
          ))}
          {posts.length === 0 && <p className="text-slate-300">No posts yet. Create one in the admin panel.</p>}
        </div>
      </main>
    </div>
  );
}
