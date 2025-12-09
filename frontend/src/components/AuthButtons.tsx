"use client";

import { useEffect, useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { initFirebase } from "../lib/firebase-client";
import { useLoginWithFirebaseMutation } from "../lib/api";
import { useAppDispatch, useAppSelector } from "../lib/hooks";
import { logout, setCredentials } from "../lib/authSlice";

export default function AuthButtons() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [loginWithFirebase, { isLoading }] = useLoginWithFirebaseMutation();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleLogin = async () => {
    try {
      const { auth, provider } = initFirebase();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      const apiResult = await loginWithFirebase({ idToken }).unwrap();
      dispatch(setCredentials({ token: apiResult.token, user: apiResult.user }));
    } catch (err) {
      console.error(err);
      setError("Login failed. Check Firebase configuration.");
    }
  };

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <div className="text-sm text-slate-200">
          <div className="font-semibold">{user.name || user.email}</div>
          <div className="text-xs text-slate-400">{user.role}</div>
        </div>
        <button
          onClick={() => dispatch(logout())}
          className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-slate-100 hover:border-white/30 transition"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 text-xs text-red-400">
      <button
        onClick={handleLogin}
        className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:-translate-y-0.5 disabled:opacity-60"
        disabled={isLoading}
      >
        {isLoading ? "Connecting..." : "Sign in with Google (Firebase)"}
      </button>
      {error && <span className="text-xs text-red-300">{error}</span>}
    </div>
  );
}
