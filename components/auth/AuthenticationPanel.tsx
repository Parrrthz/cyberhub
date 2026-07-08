"use client";

import { SignIn, SignUp } from "@clerk/nextjs";
import { useEffect, useSyncExternalStore } from "react";

type AuthenticationPanelProps = {
  mode: "sign-in" | "sign-up";
};

function LoadingCard({ mode }: AuthenticationPanelProps) {
  const signingIn = mode === "sign-in";

  return (
    <div className={`mx-auto w-full rounded-xl border bg-slate-950/90 p-8 text-center shadow-2xl shadow-black/30 ${signingIn ? "border-cyan-300/15" : "border-emerald-300/15"}`}>
      <div className={`mx-auto h-8 w-8 animate-pulse rounded-full border-2 ${signingIn ? "border-cyan-300/30 border-t-cyan-300" : "border-emerald-300/30 border-t-emerald-300"}`} />
      <p className="mt-4 text-sm font-semibold text-slate-300">
        Loading secure {signingIn ? "login" : "sign up"}...
      </p>
    </div>
  );
}

const appearance = {
  elements: {
    rootBox: "mx-auto w-full",
    cardBox: "w-full",
    card: "border border-slate-800 bg-slate-950/95 shadow-2xl shadow-black/30",
    headerTitle: "text-white",
    headerSubtitle: "text-slate-400",
    socialButtonsBlockButton: "border-slate-700 bg-slate-900 text-white",
    formFieldInput: "border-slate-700 bg-slate-900 text-white",
    footerActionLink: "text-cyan-300",
  },
};

const subscribeToOrigin = () => () => undefined;
const isDevelopment = process.env.NODE_ENV === "development";
const getServerOrigin = () => !isDevelopment;
const getBrowserOrigin = () => !isDevelopment || window.location.hostname === "localhost";

export default function AuthenticationPanel({ mode }: AuthenticationPanelProps) {
  const correctOrigin = useSyncExternalStore(
    subscribeToOrigin,
    getBrowserOrigin,
    getServerOrigin,
  );

  useEffect(() => {
    if (isDevelopment && window.location.hostname !== "localhost") {
      const localUrl = new URL(window.location.href);
      localUrl.hostname = "localhost";
      localUrl.pathname = mode === "sign-in" ? "/sign-in" : "/sign-up";
      localUrl.search = "";
      localUrl.hash = "";
      window.location.replace(localUrl.toString());
      return;
    }

  }, [correctOrigin, mode]);

  if (!correctOrigin) return <LoadingCard mode={mode} />;

  return mode === "sign-in" ? (
    <SignIn fallback={<LoadingCard mode={mode} />} appearance={appearance} />
  ) : (
    <SignUp fallback={<LoadingCard mode={mode} />} appearance={appearance} />
  );
}
