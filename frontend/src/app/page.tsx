"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SkillGrid from "../components/SkillGrid";
import SectionGrid from "../components/SectionGrid";
import BlogList from "../components/BlogList";
import MergeSortVisualizer from "../components/MergeSortVisualizer";
import { useGetBlogPostsQuery, useGetProfileQuery, useGetSectionsQuery, useGetSkillsQuery } from "../lib/api";
import { useAppSelector } from "../lib/hooks";

export default function Home() {
  const { data: profile } = useGetProfileQuery();
  const { data: skills = [] } = useGetSkillsQuery();
  const { data: sections = [] } = useGetSectionsQuery();
  const { data: posts = [] } = useGetBlogPostsQuery();
  const auth = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <Hero profile={profile} />
        <SkillGrid skills={skills} />
        <SectionGrid sections={sections} />
        <BlogList posts={posts.slice(0, 4)} />
        {auth.user ? (
          <MergeSortVisualizer />
        ) : (
          <div className="glass rounded-3xl p-8 text-slate-200">
            <h2 className="text-2xl font-semibold text-white">Algorithm lab</h2>
            <p className="mt-2 text-slate-300">Sign in with Google to unlock the interactive merge sort visualizer.</p>
          </div>
        )}
      </main>
    </div>
  );
}
