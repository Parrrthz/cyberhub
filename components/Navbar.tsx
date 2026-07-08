"use client";

import { SignOutButton, useAuth, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
const links = [
  { href: "/", label: "Home" },
  { href: "/roles", label: "Roles" },
  { href: "/roadmaps", label: "Roadmaps" },
  { href: "/interview-questions", label: "Interview Questions" },
  { href: "/labs", label: "Labs" },
  { href: "/notes", label: "Notes" },
  { href: "/tools", label: "Tools" },
  { href: "/search", label: "Search" },
];

function GuestLinks() {
  return (
    <div className="flex items-center gap-2">
      <Link href="/sign-in" className="rounded-lg border border-cyan-300/20 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/45 hover:bg-cyan-400/10">Login</Link>
      <Link href="/sign-up" className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 px-3 py-2 text-sm font-semibold text-emerald-100 transition hover:border-emerald-300/55 hover:bg-emerald-400/15">Sign Up</Link>
    </div>
  );
}

function ConfiguredAuthenticationLinks() {
  const { isLoaded, userId } = useAuth();
  if (!isLoaded || !userId) return <GuestLinks />;

  return (
    <div className="flex items-center gap-2">
      <Link prefetch={false} href="/dashboard" className="rounded-lg border border-cyan-300/25 bg-cyan-400/5 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/50 hover:bg-cyan-400/10">Dashboard</Link>
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-300/15 bg-emerald-400/5">
        <UserButton appearance={{ elements: { avatarBox: "h-8 w-8 border border-emerald-300/30" } }} />
      </div>
      <SignOutButton>
        <button type="button" className="rounded-lg border border-slate-700 px-3 py-2 text-sm font-semibold text-slate-300 transition hover:border-red-300/30 hover:bg-red-400/10 hover:text-red-100">Sign Out</button>
      </SignOutButton>
    </div>
  );
}

function AuthenticationLinks() {
  return clerkConfigured ? <ConfiguredAuthenticationLinks /> : <GuestLinks />;
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = links.map((link) => {
    const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
    return (
      <Link
        key={link.href}
        href={link.href}
        onClick={() => setMenuOpen(false)}
        aria-current={isActive ? "page" : undefined}
        className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${isActive ? "border-emerald-300/25 bg-emerald-400/10 text-emerald-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" : "border-transparent text-slate-300 hover:border-cyan-300/20 hover:bg-cyan-400/8 hover:text-white"}`}
      >
        {link.label}
      </Link>
    );
  });

  return (
    <nav className="sticky top-0 z-50 border-b border-emerald-300/10 bg-[#050807]/90 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-3 text-xl font-bold text-white">
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-emerald-300/30 bg-emerald-400/10 text-xs font-bold text-emerald-100 shadow-[0_0_28px_rgba(16,185,129,0.13)] before:absolute before:inset-1 before:rounded-lg before:border before:border-cyan-200/10">CH</span>
            <span className="bg-gradient-to-r from-white via-cyan-100 to-emerald-200 bg-clip-text text-transparent">CyberHub</span>
          </Link>

          <div className="hidden min-w-0 items-center gap-0.5 xl:flex">{navLinks}</div>
          <div className="hidden shrink-0 xl:block"><AuthenticationLinks /></div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            title={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-cyan-300/20 bg-cyan-400/5 transition hover:border-cyan-300/45 hover:bg-cyan-400/10 xl:hidden"
          >
            <span className={`h-0.5 w-5 bg-cyan-100 transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-cyan-100 transition ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-cyan-100 transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        {menuOpen && (
          <div id="mobile-navigation" className="border-t border-white/5 py-4 xl:hidden">
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">{navLinks}</div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Account</p>
              <AuthenticationLinks />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
