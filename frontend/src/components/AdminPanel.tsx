"use client";

import { useEffect, useMemo, useState } from "react";
import {
  useCreateBlogPostMutation,
  useCreateSectionMutation,
  useCreateSkillMutation,
  useDeleteBlogPostMutation,
  useDeleteSectionMutation,
  useDeleteSkillMutation,
  useGetBlogPostsQuery,
  useGetProfileQuery,
  useGetSectionsQuery,
  useGetSkillsQuery,
  useUpdateBlogPostMutation,
  useUpdateProfileMutation,
  useUpdateSectionMutation,
  useUpdateSkillMutation,
} from "../lib/api";
import { useAppSelector } from "../lib/hooks";

export default function AdminPanel() {
  const auth = useAppSelector((state) => state.auth);
  const { data: profile } = useGetProfileQuery();
  const { data: skills } = useGetSkillsQuery();
  const { data: sections } = useGetSectionsQuery();
  const { data: posts } = useGetBlogPostsQuery();

  const [updateProfile, { isLoading: updatingProfile }] = useUpdateProfileMutation();
  const [createSkill] = useCreateSkillMutation();
  const [updateSkill] = useUpdateSkillMutation();
  const [deleteSkill] = useDeleteSkillMutation();
  const [createSection] = useCreateSectionMutation();
  const [updateSection] = useUpdateSectionMutation();
  const [deleteSection] = useDeleteSectionMutation();
  const [createPost] = useCreateBlogPostMutation();
  const [updatePost] = useUpdateBlogPostMutation();
  const [deletePost] = useDeleteBlogPostMutation();

  const [profileForm, setProfileForm] = useState({
    headline: "",
    bio: "",
    avatarUrl: "",
    location: "",
    resumeUrl: "",
    tags: "",
  });

  useEffect(() => {
    if (profile) {
      const timer = setTimeout(() => {
        setProfileForm({
          headline: profile.headline || "",
          bio: profile.bio || "",
          avatarUrl: profile.avatarUrl || "",
          location: profile.location || "",
          resumeUrl: profile.resumeUrl || "",
          tags: profile.tags?.join(", ") || "",
        });
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [profile]);

  const isAdmin = useMemo(() => auth.user?.role === "admin", [auth.user]);
  if (!isAdmin) {
    return (
      <div className="glass rounded-3xl p-8 text-slate-200">
        <h2 className="text-xl font-semibold text-white">Admin access required</h2>
        <p className="mt-2 text-slate-300">Sign in with an email listed in ADMIN_EMAILS to edit content.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="glass rounded-3xl p-6">
        <h2 className="text-xl font-semibold text-white">Profile</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {(["headline", "bio", "avatarUrl", "location", "resumeUrl", "tags"] as const).map((field) => (
            <label key={field} className="flex flex-col gap-2 text-sm text-slate-200">
              <span className="uppercase text-[11px] tracking-[0.2em] text-slate-400">{field}</span>
              <input
                type="text"
                value={profileForm[field]}
                onChange={(e) => setProfileForm((prev) => ({ ...prev, [field]: e.target.value }))}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-slate-100 outline-none focus:border-white/30"
              />
            </label>
          ))}
        </div>
        <button
          onClick={() =>
            updateProfile({
              ...profileForm,
              tags: profileForm.tags.split(",").map((t) => t.trim()).filter(Boolean),
            })
          }
          disabled={updatingProfile}
          className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          Save profile
        </button>
      </section>

      <section className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Skills</h2>
          <button
            onClick={() => createSkill({ name: "New skill", description: "Describe it" })}
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:border-white/40"
          >
            Add skill
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {skills?.map((skill) => (
            <div key={skill._id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <input
                className="w-full rounded-md bg-transparent text-lg font-semibold text-white outline-none"
                value={skill.name}
                onChange={(e) => updateSkill({ id: skill._id, data: { name: e.target.value } })}
              />
              <textarea
                className="mt-2 w-full rounded-md bg-transparent text-sm text-slate-200 outline-none"
                value={skill.description || ""}
                onChange={(e) => updateSkill({ id: skill._id, data: { description: e.target.value } })}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span>{skill.level}</span>
                <button onClick={() => deleteSkill(skill._id)} className="text-red-300 hover:text-red-200">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Sections</h2>
          <button
            onClick={() => createSection({ title: "New section", slug: `section-${Date.now()}`, content: "Edit me" })}
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:border-white/40"
          >
            Add section
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {sections?.map((section) => (
            <div key={section._id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <input
                className="w-full rounded-md bg-transparent text-lg font-semibold text-white outline-none"
                value={section.title}
                onChange={(e) => updateSection({ id: section._id, data: { title: e.target.value } })}
              />
              <input
                className="mt-1 w-full rounded-md bg-transparent text-xs text-slate-300 outline-none"
                value={section.slug}
                onChange={(e) => updateSection({ id: section._id, data: { slug: e.target.value } })}
              />
              <textarea
                className="mt-2 w-full rounded-md bg-transparent text-sm text-slate-200 outline-none"
                value={section.content || ""}
                onChange={(e) => updateSection({ id: section._id, data: { content: e.target.value } })}
              />
              <button onClick={() => deleteSection(section._id)} className="mt-2 text-xs text-red-300 hover:text-red-200">
                Delete
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Blog</h2>
          <button
            onClick={() =>
              createPost({
                title: "New post",
                slug: `post-${Date.now()}`,
                content: "Write your thoughts.",
                excerpt: "Draft",
                published: false,
              })
            }
            className="rounded-full border border-white/20 px-3 py-1 text-xs text-white hover:border-white/40"
          >
            Add post
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {posts?.map((post) => (
            <div key={post._id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <input
                className="w-full rounded-md bg-transparent text-lg font-semibold text-white outline-none"
                value={post.title}
                onChange={(e) => updatePost({ id: post._id, data: { title: e.target.value } })}
              />
              <input
                className="mt-1 w-full rounded-md bg-transparent text-xs text-slate-300 outline-none"
                value={post.slug}
                onChange={(e) => updatePost({ id: post._id, data: { slug: e.target.value } })}
              />
              <textarea
                className="mt-2 h-24 w-full rounded-md bg-transparent text-sm text-slate-200 outline-none"
                value={post.excerpt || ""}
                onChange={(e) => updatePost({ id: post._id, data: { excerpt: e.target.value } })}
              />
              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-2 text-slate-200">
                  <input
                    type="checkbox"
                    checked={post.published}
                    onChange={(e) => updatePost({ id: post._id, data: { published: e.target.checked } })}
                  />
                  Published
                </label>
                <button onClick={() => deletePost(post._id)} className="text-red-300 hover:text-red-200">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
