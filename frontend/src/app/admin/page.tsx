"use client";

import Navbar from "../../components/Navbar";
import AdminPanel from "../../components/AdminPanel";

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Control</p>
          <h1 className="text-4xl font-bold text-white">Admin editor</h1>
          <p className="mt-2 text-slate-300">Edit profile, skills, sections, and blog entries directly from the UI.</p>
        </div>
        <AdminPanel />
      </main>
    </div>
  );
}
