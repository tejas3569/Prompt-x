"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import {
  Bookmark,
  Boxes,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  User as UserIcon,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SignOutConfirmModal } from "@/components/auth/SignOutConfirmModal";
import { useApp } from "@/components/providers/AppProviders";
import { Button, buttonVariants } from "@/components/ui/Button";
import { MOTION_DURATIONS, MOTION_EASE, MOTION_TRANSITIONS } from "@/lib/motion";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "/studio", label: "Prompt Studio" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

const MOBILE_DRAWER_LINKS = [
  { href: "/studio", label: "Prompt Studio" },
  { href: "/skills", label: "Skills Hub" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/pricing", label: "Pricing" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const { user, signOut, toast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const headerContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        headerContainerRef.current &&
        !headerContainerRef.current.contains(event.target as Node)
      ) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleConfirmSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
      setConfirmSignOutOpen(false);
      setMobileOpen(false);
      toast("Signed out successfully.", "info");
      router.push("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <>
      <div ref={headerContainerRef} className="sticky top-0 z-40">
        <m.header
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReduced ? 0 : MOTION_DURATIONS.base, ease: MOTION_EASE }}
          className={cn(
            "relative border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-200",
            scrolled
              ? "border-border-subtle bg-canvas/90 backdrop-blur-xl shadow-xs"
              : "border-transparent bg-canvas/75 backdrop-blur-md"
          )}
        >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-1.5 sm:gap-2 px-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CC5500] rounded-lg"
          aria-label="Skillwick AI Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 lg:px-3 py-2 text-xs lg:text-sm font-medium transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink hover:bg-elevated/50"
                )}
              >
                {active && (
                  <m.span
                    layoutId="navbar-active-pill"
                    transition={prefersReduced ? { duration: 0 } : MOTION_TRANSITIONS.tabIndicator}
                    className="absolute inset-0 rounded-lg bg-elevated -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
          {user ? (
            <div className="flex items-center gap-2.5 lg:gap-3">
              <Link
                href="/skills"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "border-2 border-[#FFC63E] bg-[#CC5500] text-[#EFF1F0] hover:bg-[#e36409] hover:border-[#FFE082] font-extrabold shadow-[0_0_12px_rgba(204,85,0,0.45)] whitespace-nowrap",
                })}
              >
                <Boxes className="h-3.5 w-3.5 text-[#FFE082]" />
                Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "border-2 border-[#FFC63E] bg-[#FFC63E]/18 text-[#FFE89E] hover:bg-[#FFC63E]/28 hover:border-[#FFE89E] hover:text-[#FFF3C4] font-extrabold shadow-[0_0_10px_rgba(255,198,62,0.35)] whitespace-nowrap",
                })}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FFE082]" />
                Full Studio
              </Link>
              <Link
                href="/dashboard"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                <Bookmark className="h-3.5 w-3.5 text-ink-muted" />
                Library
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors"
                title={user.email ?? "Account"}
              >
                <UserIcon className="h-3.5 w-3.5 text-ink-muted shrink-0" />
                <span className="hidden xl:inline max-w-[120px] truncate">
                  {user.user_metadata?.full_name || user.email}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setConfirmSignOutOpen(true)}
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Link
                href="/auth"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                Sign in
              </Link>
              <Link
                href="/skills"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "border-2 border-[#FFC63E] bg-[#CC5500] text-[#EFF1F0] hover:bg-[#e36409] hover:border-[#FFE082] font-extrabold shadow-[0_0_12px_rgba(204,85,0,0.45)] whitespace-nowrap",
                })}
              >
                <Boxes className="h-3.5 w-3.5 text-[#FFE082]" />
                Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "border-2 border-[#FFC63E] bg-[#FFC63E]/18 text-[#FFE89E] hover:bg-[#FFC63E]/28 hover:border-[#FFE89E] hover:text-[#FFF3C4] font-extrabold shadow-[0_0_10px_rgba(255,198,62,0.35)] whitespace-nowrap",
                })}
              >
                <Sparkles className="h-3.5 w-3.5 text-[#FFE082]" />
                Full Studio
              </Link>
            </>
          )}
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5 shrink-0">
          {!user && (
            <Link
              href="/auth"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "px-2 sm:px-3 text-[11px] sm:text-xs whitespace-nowrap",
              })}
            >
              Sign in
            </Link>
          )}
          <Link
            href="/skills"
            className={buttonVariants({
              variant: "primary",
              size: "sm",
              className: "px-2 sm:px-3 text-[11px] sm:text-xs whitespace-nowrap border-2 border-[#FFC63E] bg-[#CC5500] text-[#EFF1F0] hover:bg-[#e36409] font-extrabold shadow-[0_0_10px_rgba(204,85,0,0.42)]",
            })}
          >
            <span className="sm:hidden">Skills</span>
            <span className="hidden sm:inline">Skills Hub</span>
          </Link>
          <Link
            href="/studio"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "px-2 sm:px-3 text-[11px] sm:text-xs whitespace-nowrap border-2 border-[#FFC63E] bg-[#FFC63E]/18 text-[#FFE89E] hover:bg-[#FFC63E]/28 hover:text-[#FFF3C4] font-extrabold shadow-[0_0_8px_rgba(255,198,62,0.32)]",
            })}
          >
            Studio
          </Link>
          {user && (
            <Link
              href="/dashboard"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "px-2 sm:px-3 text-[11px] sm:text-xs whitespace-nowrap",
              })}
            >
              Library
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink shrink-0"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.2, ease: MOTION_EASE }}
            className="absolute left-0 right-0 top-full border-b border-border-subtle bg-surface shadow-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {MOBILE_DRAWER_LINKS.map((link) => {
                const active =
                  pathname === link.href ||
                  (link.href === "/skills" && pathname.startsWith("/skills"));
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
                    {link.href === "/skills" && <Boxes className="h-4 w-4 text-ink-secondary" />}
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
                      onClick={() => {
                        setMobileOpen(false);
                        setConfirmSignOutOpen(true);
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </Button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/auth"
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({
                        variant: "outline",
                        className: "w-full",
                      })}
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/studio"
                      onClick={() => setMobileOpen(false)}
                      className={buttonVariants({ className: "w-full" })}
                    >
                      Full Studio
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
        </m.header>
      </div>

      <SignOutConfirmModal
        open={confirmSignOutOpen}
        loading={signingOut}
        userEmail={user?.email}
        onCancel={() => setConfirmSignOutOpen(false)}
        onConfirm={() => void handleConfirmSignOut()}
      />
    </>
  );
}
