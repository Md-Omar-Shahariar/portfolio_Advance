"use client";

import { useParams } from "next/navigation";
import Navbar from "../../../components/Navbar";
import { useGetBlogPostQuery } from "../../../lib/api";

export default function BlogDetail() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : params.slug?.[0];
  const { data: post } = useGetBlogPostQuery(slug || "", { skip: !slug });

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-10">
        {!post && <p className="text-slate-300">Loading...</p>}
        {post && (
          <article className="space-y-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Blog</p>
            <h1 className="text-4xl font-bold text-white">{post.title}</h1>
            <p className="text-slate-300">{post.excerpt}</p>
            <div className="prose prose-invert max-w-none">
              {post.content.split("\n").map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
