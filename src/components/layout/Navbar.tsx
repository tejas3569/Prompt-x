"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  Sparkles,
  Sun,
  User as UserIcon,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useApp } from "@/components/providers/AppProviders";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "/studio", label: "Prompt Studio" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, toggleTheme, user, signOut, toast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setMobileOpen(false);
    toast("Signed out successfully.", "info");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle glass-panel">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A2D] rounded-lg"
          aria-label="PromptX AI Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink hover:bg-elevated/50"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg bg-elevated -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              resolvedTheme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface text-ink-secondary hover:text-ink hover:border-border-strong transition-colors cursor-pointer overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={resolvedTheme}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors"
              >
                <UserIcon className="h-3.5 w-3.5 text-ink-muted" />
                <span className="max-w-[140px] truncate">
                  {user.user_metadata?.full_name || user.email}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSignOut}
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Link href="/auth">
                <Button variant="outline" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link href="/studio">
                <Button size="sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Full Studio
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          {!user ? (
            <Link href="/auth">
              <Button variant="outline" size="sm" className="px-2 text-[11px] whitespace-nowrap">
                Sign in
              </Button>
            </Link>
          ) : (
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="px-2 text-[11px] whitespace-nowrap">
                Library
              </Button>
            </Link>
          )}
          <Link href="/studio">
            <Button size="sm" className="px-2 text-[11px] whitespace-nowrap">
              Full Studio
            </Button>
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink-secondary"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-border-subtle bg-surface md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-elevated text-ink"
                        : "text-ink-secondary hover:bg-elevated/60 hover:text-ink"
                    )}
                  >
                    {link.href === "/studio" && <Sparkles className="h-4 w-4 text-ink-secondary" />}
                    {link.href === "/dashboard" && (
                      <LayoutDashboard className="h-4 w-4 text-ink-secondary" />
                    )}
                    {link.href === "/settings" && (
                      <Settings className="h-4 w-4 text-ink-secondary" />
                    )}
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-border-subtle flex flex-col gap-2">
                {user ? (
                  <>
                    <div className="px-3 py-1.5 text-xs text-ink-muted truncate">
                      Signed in as {user.email}
                    </div>
                    <Button
                      variant="outline"
                      className="w-full justify-center"
                      onClick={handleSignOut}
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </Button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link href="/auth" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Sign in
                      </Button>
                    </Link>
                    <Link href="/studio" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full">Open Studio</Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
