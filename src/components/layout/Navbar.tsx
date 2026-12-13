"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookmarkTabIcon,
  CloseCrossIcon,
  CoinTagIcon,
  ExitDoorIcon,
  GearCogIcon,
  GuideBookIcon,
  HubGridIcon,
  InfoCircleIcon,
  MenuBarsIcon,
  PackZipIcon,
  SkillGridIcon,
  UserBadgeIcon,
  WickSparkIcon,
} from "@/components/icons/SkillwickIcons";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { SignOutConfirmModal } from "@/components/auth/SignOutConfirmModal";
import { useApp } from "@/components/providers/AppProviders";
import { Button, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

const NAV_LINKS = [
  { href: "/studio", label: "Studio" },
  { href: "/skills", label: "Skills Hub" },
  { href: "/docs", label: "Docs" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

const MOBILE_DRAWER_LINKS = [
  { href: "/studio", label: "Prompt Studio" },
  { href: "/skills", label: "Skills Hub" },
  { href: "/docs", label: "Docs & Spec" },
  { href: "/guides", label: "Guides" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, toast } = useApp();
  const reduced = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmSignOutOpen, setConfirmSignOutOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [hiddenState, setHiddenState] = useState<{ path: string; hidden: boolean }>(() => ({
    path: pathname,
    hidden: false,
  }));
  const navHidden = hiddenState.path === pathname && hiddenState.hidden;
  const lastScrollYRef = useRef(0);
  const dirAnchorYRef = useRef(0);
  const lastDirRef = useRef<"up" | "down">("up");

  useEffect(() => {
    const startY = Math.max(0, window.scrollY);
    lastScrollYRef.current = startY;
    dirAnchorYRef.current = startY;
    lastDirRef.current = "up";
    let ticking = false;

    const updateOnScroll = () => {
      ticking = false;
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 72) {
        setHiddenState((prev) =>
          prev.path === pathname && !prev.hidden ? prev : { path: pathname, hidden: false }
        );
        dirAnchorYRef.current = currentY;
        lastDirRef.current = "up";
      } else if (delta > 0) {
        if (lastDirRef.current !== "down") {
          lastDirRef.current = "down";
          dirAnchorYRef.current = lastScrollYRef.current;
        }
        if (currentY - dirAnchorYRef.current >= 18) {
          setHiddenState((prev) =>
            prev.path === pathname && prev.hidden ? prev : { path: pathname, hidden: true }
          );
        }
      } else if (delta < 0) {
        if (lastDirRef.current !== "up") {
          lastDirRef.current = "up";
          dirAnchorYRef.current = lastScrollYRef.current;
        }
        if (dirAnchorYRef.current - currentY >= 20) {
          setHiddenState((prev) =>
            prev.path === pathname && !prev.hidden ? prev : { path: pathname, hidden: false }
          );
        }
      }

      lastScrollYRef.current = currentY;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isHeaderHidden = navHidden && !mobileOpen && !confirmSignOutOpen;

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
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-border-subtle glass-panel focus-within:translate-y-0 will-change-transform",
          !reduced && "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isHeaderHidden ? "-translate-y-full" : "translate-y-0"
        )}
      >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] rounded-lg"
          aria-label="Skillwick AI Home"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (link.href === "/skills" && pathname.startsWith("/skills")) ||
              (link.href === "/guides" && pathname.startsWith("/guides"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-ink"
                    : "text-ink-secondary hover:text-ink hover:bg-elevated/60"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-lg bg-elevated border border-border-subtle -z-10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {user ? (
            <div className="flex items-center gap-2.5">
              <Link
                href="/dashboard"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                <BookmarkTabIcon className="h-3.5 w-3.5 text-ink-secondary" />
                Dashboard
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                <WickSparkIcon className="h-3.5 w-3.5" />
                Open Studio
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 text-xs font-medium text-ink-secondary hover:text-ink hover:border-border-strong transition-colors"
                title={user.email ?? "Account"}
              >
                <UserBadgeIcon className="h-3.5 w-3.5 text-ink-muted shrink-0" />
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
                <ExitDoorIcon className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Link
                href="/auth"
                className={buttonVariants({
                  variant: "ghost",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                Sign in
              </Link>
              <Link
                href="/skills"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                <SkillGridIcon className="h-3.5 w-3.5 text-[#D97706]" />
                Skills Hub
              </Link>
              <Link
                href="/studio"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "whitespace-nowrap",
                })}
              >
                <WickSparkIcon className="h-3.5 w-3.5" />
                Open Studio
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls: Clean top bar with ONLY three-bars menu icon */}
        <div className="flex lg:hidden items-center shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink hover:border-border-strong transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: mobileOpen ? -45 : 45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                {mobileOpen ? (
                  <CloseCrossIcon className="h-4 w-4" />
                ) : (
                  <MenuBarsIcon className="h-4 w-4" />
                )}
              </motion.span>
            </AnimatePresence>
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
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-surface/98 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {MOBILE_DRAWER_LINKS.map((link, idx) => {
                const active =
                  pathname === link.href ||
                  (link.href === "/skills" && pathname.startsWith("/skills"));
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: 0.26,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-elevated text-ink"
                          : "text-ink-secondary hover:bg-elevated/60 hover:text-ink"
                      )}
                    >
                      {link.href === "/studio" && <WickSparkIcon className="h-4 w-4 text-[#EA580C]" />}
                      {link.href === "/skills" && <SkillGridIcon className="h-4 w-4 text-[#D97706]" />}
                      {link.href === "/docs" && <PackZipIcon className="h-4 w-4 text-ink-secondary" />}
                      {link.href === "/guides" && <GuideBookIcon className="h-4 w-4 text-ink-secondary" />}
                      {link.href === "/dashboard" && (
                        <HubGridIcon className="h-4 w-4 text-ink-secondary" />
                      )}
                      {link.href === "/pricing" && <CoinTagIcon className="h-4 w-4 text-ink-secondary" />}
                      {link.href === "/about" && <InfoCircleIcon className="h-4 w-4 text-ink-secondary" />}
                      {link.href === "/settings" && (
                        <GearCogIcon className="h-4 w-4 text-ink-secondary" />
                      )}
                      {link.label}
                    </Link>
                  </motion.div>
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
                      <ExitDoorIcon className="h-4 w-4" />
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>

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
