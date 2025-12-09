"use client";

import Navbar from "../../components/Navbar";
import MergeSortVisualizer from "../../components/MergeSortVisualizer";
import { useAppSelector } from "../../lib/hooks";

export default function AlgorithmPage() {
  const auth = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Labs</p>
          <h1 className="text-4xl font-bold text-white">Algorithm visualizer</h1>
          <p className="mt-2 text-slate-300">
            Merge sort demo gated behind Google login. Use this as a template for future interactive lessons.
          </p>
        </div>
        {auth.user ? (
          <MergeSortVisualizer />
        ) : (
          <div className="glass rounded-3xl p-8 text-slate-200">
            <h2 className="text-2xl font-semibold text-white">Sign in to use this feature</h2>
            <p className="mt-2 text-slate-300">Use the Google button in the nav to authenticate, then reload this page.</p>
          </div>
        )}
      </main>
    </div>
  );
}
