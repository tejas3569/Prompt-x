"use client";

import React from "react";
import {
  Activity,
  BarChart3,
  Bot,
  Briefcase,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Flame,
  FolderKanban,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Megaphone,
  MessageSquare,
  Mic,
  Palette,
  PenTool,
  Plug,
  Presentation,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  TestTube2,
  Wand2,
  Workflow,
  Wrench,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

type LogoPalette =
  | "orange"
  | "gold"
  | "emerald"
  | "cyan"
  | "violet"
  | "rose"
  | "blue"
  | "amber";

const PALETTE_STYLES: Record<LogoPalette, string> = {
  orange:
    "border-[#CC5500]/55 bg-[#CC5500]/15 text-[#CC5500] shadow-[#CC5500]/15",
  gold:
    "border-[#FFC63E]/45 bg-[#FFC63E]/15 text-[#FFC63E] shadow-[#FFC63E]/15",
  emerald:
    "border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-emerald-500/10",
  cyan:
    "border-cyan-400/40 bg-cyan-500/15 text-cyan-400 shadow-cyan-500/10",
  violet:
    "border-violet-400/40 bg-violet-500/15 text-violet-300 shadow-violet-500/10",
  rose:
    "border-rose-400/40 bg-rose-500/15 text-rose-400 shadow-rose-500/10",
  blue:
    "border-blue-400/40 bg-blue-500/15 text-blue-400 shadow-blue-500/10",
  amber:
    "border-amber-400/40 bg-amber-500/15 text-amber-300 shadow-amber-500/10",
};

interface LogoSpec {
  palette: LogoPalette;
  renderIcon: (cls: string) => React.ReactNode;
}

const SLUG_OR_KEY_LOGO_MAP: Record<string, LogoSpec> = {
  "impeccable-design-craft": { palette: "orange", renderIcon: (c) => <Palette className={c} /> },
  "taste-anti-slop-ui": { palette: "gold", renderIcon: (c) => <PenTool className={c} /> },
  "motion-framer-choreography": { palette: "cyan", renderIcon: (c) => <Sparkles className={c} /> },
  "libraries-dev-master": { palette: "orange", renderIcon: (c) => <Sparkles className={c} /> },
  "border-beam-fx": { palette: "gold", renderIcon: (c) => <Sparkles className={c} /> },
  "thinking-orbs-fx": { palette: "cyan", renderIcon: (c) => <Activity className={c} /> },
  "liquid-gooey-fx": { palette: "orange", renderIcon: (c) => <Wand2 className={c} /> },
  "metal-fx-shader": { palette: "violet", renderIcon: (c) => <Layers className={c} /> },
  "distortion-waves-fx": { palette: "rose", renderIcon: (c) => <Activity className={c} /> },
  "bot-avatars-fx": { palette: "amber", renderIcon: (c) => <Bot className={c} /> },
  "voice-glow-fx": { palette: "emerald", renderIcon: (c) => <Mic className={c} /> },
  "img-fx-loader": { palette: "violet", renderIcon: (c) => <Palette className={c} /> },
  "voice-ring-fx": { palette: "blue", renderIcon: (c) => <Mic className={c} /> },
  "magnetic-ui-kit": { palette: "cyan", renderIcon: (c) => <Smartphone className={c} /> },
  "voice-position-kit": { palette: "emerald", renderIcon: (c) => <Mic className={c} /> },
  "mood-recognition-kit": { palette: "amber", renderIcon: (c) => <Cpu className={c} /> },
  "60fps-animation": { palette: "emerald", renderIcon: (c) => <Activity className={c} /> },
  "accessible-animation": { palette: "blue", renderIcon: (c) => <ShieldCheck className={c} /> },
  "gsap-web": { palette: "orange", renderIcon: (c) => <Flame className={c} /> },
  "micro-interaction": { palette: "gold", renderIcon: (c) => <Wand2 className={c} /> },
  "page-transition-animation": { palette: "violet", renderIcon: (c) => <Layers className={c} /> },
  "svg-animation": { palette: "cyan", renderIcon: (c) => <PenTool className={c} /> },
  "lottie-animation": { palette: "rose", renderIcon: (c) => <Clapperboard className={c} /> },
  "glassmorphism": { palette: "blue", renderIcon: (c) => <Sparkles className={c} /> },
  "ascii-animation": { palette: "amber", renderIcon: (c) => <Terminal className={c} /> },
  "code-reviewer": { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  "senior-frontend": { palette: "orange", renderIcon: (c) => <Code2 className={c} /> },
  "ui-ux-pro-max": { palette: "gold", renderIcon: (c) => <Palette className={c} /> },
  "senior-backend": { palette: "blue", renderIcon: (c) => <Database className={c} /> },
  "senior-architect": { palette: "violet", renderIcon: (c) => <Layers className={c} /> },
  "ui-design-system": { palette: "amber", renderIcon: (c) => <FolderKanban className={c} /> },
  "react-best-practices": { palette: "cyan", renderIcon: (c) => <FileCode2 className={c} /> },
  "senior-fullstack": { palette: "emerald", renderIcon: (c) => <Workflow className={c} /> },
  "brainstorming": { palette: "gold", renderIcon: (c) => <Sparkles className={c} /> },
  "mobile-design": { palette: "cyan", renderIcon: (c) => <Smartphone className={c} /> },
  "senior-security": { palette: "rose", renderIcon: (c) => <Lock className={c} /> },
  "clean-code": { palette: "emerald", renderIcon: (c) => <Code2 className={c} /> },
  "git-commit-helper": { palette: "orange", renderIcon: (c) => <GitBranch className={c} /> },
  "3d-web-experience": { palette: "violet", renderIcon: (c) => <Compass className={c} /> },
  "ux-researcher-designer": { palette: "amber", renderIcon: (c) => <Search className={c} /> },
  "web-performance-optimization": { palette: "emerald", renderIcon: (c) => <Activity className={c} /> },
  "senior-devops": { palette: "blue", renderIcon: (c) => <Terminal className={c} /> },
  "senior-qa": { palette: "emerald", renderIcon: (c) => <TestTube2 className={c} /> },
  "supabase-postgres-best-practices": { palette: "emerald", renderIcon: (c) => <Database className={c} /> },
  "api-integration-specialist": { palette: "cyan", renderIcon: (c) => <Plug className={c} /> },
  "vulnerability-scanner": { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  "tailwind-patterns": { palette: "cyan", renderIcon: (c) => <Palette className={c} /> },
  "senior-data-engineer": { palette: "blue", renderIcon: (c) => <BarChart3 className={c} /> },
  "docker-expert": { palette: "blue", renderIcon: (c) => <Layers className={c} /> },
  "agent-development": { palette: "orange", renderIcon: (c) => <Bot className={c} /> },
  "systematic-debugging": { palette: "amber", renderIcon: (c) => <Wrench className={c} /> },
  "api-security-best-practices": { palette: "rose", renderIcon: (c) => <Lock className={c} /> },
  "nextjs-best-practices": { palette: "violet", renderIcon: (c) => <FileCode2 className={c} /> },
  "writing-plans": { palette: "gold", renderIcon: (c) => <FileText className={c} /> },
  "product-manager-toolkit": { palette: "amber", renderIcon: (c) => <Briefcase className={c} /> },
  "uiskills:accessibility": { palette: "emerald", renderIcon: (c) => <ShieldCheck className={c} /> },
  "uiskills:architecture": { palette: "blue", renderIcon: (c) => <Layers className={c} /> },
  "uiskills:code-quality": { palette: "cyan", renderIcon: (c) => <FileCode2 className={c} /> },
  "uiskills:color": { palette: "gold", renderIcon: (c) => <Palette className={c} /> },
  "uiskills:debugging": { palette: "rose", renderIcon: (c) => <Activity className={c} /> },
  "uiskills:frameworks": { palette: "blue", renderIcon: (c) => <Code2 className={c} /> },
  "uiskills:frontend": { palette: "orange", renderIcon: (c) => <Code2 className={c} /> },
  "uiskills:interaction": { palette: "amber", renderIcon: (c) => <Wand2 className={c} /> },
  "uiskills:motion": { palette: "cyan", renderIcon: (c) => <Sparkles className={c} /> },
  "uiskills:performance": { palette: "emerald", renderIcon: (c) => <Activity className={c} /> },
  "uiskills:shadcn-ui-development": { palette: "violet", renderIcon: (c) => <Layers className={c} /> },
  "uiskills:systems": { palette: "gold", renderIcon: (c) => <FolderKanban className={c} /> },
  "uiskills:testing": { palette: "emerald", renderIcon: (c) => <TestTube2 className={c} /> },
  "uiskills:tooling": { palette: "amber", renderIcon: (c) => <Wrench className={c} /> },
  "uiskills:visual": { palette: "violet", renderIcon: (c) => <Palette className={c} /> },
  "uiskills:typography": { palette: "gold", renderIcon: (c) => <PenTool className={c} /> },
  "uiskills:video": { palette: "rose", renderIcon: (c) => <Clapperboard className={c} /> },
  "uiskills:3d": { palette: "cyan", renderIcon: (c) => <Compass className={c} /> },
  "aitmpl:development": { palette: "cyan", renderIcon: (c) => <Code2 className={c} /> },
  "aitmpl:creative-design": { palette: "orange", renderIcon: (c) => <Palette className={c} /> },
  "aitmpl:ai-research": { palette: "violet", renderIcon: (c) => <Sparkles className={c} /> },
  "aitmpl:business-marketing": { palette: "gold", renderIcon: (c) => <Megaphone className={c} /> },
  "aitmpl:security": { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  "aitmpl:web-development": { palette: "orange", renderIcon: (c) => <Globe className={c} /> },
  "aitmpl:scientific": { palette: "blue", renderIcon: (c) => <BarChart3 className={c} /> },
  "aitmpl:productivity": { palette: "emerald", renderIcon: (c) => <Workflow className={c} /> },
  "aitmpl:enterprise-communication": { palette: "blue", renderIcon: (c) => <MessageSquare className={c} /> },
  "aitmpl:database": { palette: "emerald", renderIcon: (c) => <Database className={c} /> },
  "aitmpl:document-processing": { palette: "rose", renderIcon: (c) => <FileText className={c} /> },
  "aitmpl:workflow-automation": { palette: "amber", renderIcon: (c) => <Bot className={c} /> },
  "aitmpl:ai-maestro": { palette: "violet", renderIcon: (c) => <Cpu className={c} /> },
  "aitmpl:utilities": { palette: "amber", renderIcon: (c) => <Wrench className={c} /> },
  "aitmpl:media": { palette: "rose", renderIcon: (c) => <Mic className={c} /> },
  "aitmpl:sentry": { palette: "rose", renderIcon: (c) => <Activity className={c} /> },
  "aitmpl:railway": { palette: "violet", renderIcon: (c) => <Terminal className={c} /> },
  "aitmpl:career": { palette: "blue", renderIcon: (c) => <Briefcase className={c} /> },
  "aitmpl:video": { palette: "gold", renderIcon: (c) => <Clapperboard className={c} /> },
  "aitmpl:web-data": { palette: "cyan", renderIcon: (c) => <Search className={c} /> },
  "aitmpl:git": { palette: "orange", renderIcon: (c) => <GitBranch className={c} /> },
  spreadsheet: { palette: "emerald", renderIcon: (c) => <FileSpreadsheet className={c} /> },
  "xlsx-spreadsheet-architect": { palette: "emerald", renderIcon: (c) => <FileSpreadsheet className={c} /> },
  "hojas-inteligentes": { palette: "emerald", renderIcon: (c) => <FileSpreadsheet className={c} /> },
  pdf: { palette: "rose", renderIcon: (c) => <FileText className={c} /> },
  "pdf-document-studio": { palette: "rose", renderIcon: (c) => <FileText className={c} /> },
  docx: { palette: "blue", renderIcon: (c) => <FileText className={c} /> },
  "docx-document-smith": { palette: "blue", renderIcon: (c) => <FileText className={c} /> },
  "ats-resume-optimizer": { palette: "blue", renderIcon: (c) => <Briefcase className={c} /> },
  pptx: { palette: "orange", renderIcon: (c) => <Presentation className={c} /> },
  "pptx-deck-builder": { palette: "orange", renderIcon: (c) => <Presentation className={c} /> },
  "smart-deck-designer": { palette: "violet", renderIcon: (c) => <Presentation className={c} /> },
  deck: { palette: "orange", renderIcon: (c) => <Presentation className={c} /> },
  security: { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  "watermarks-remover": { palette: "orange", renderIcon: (c) => <Lock className={c} /> },
  "threat-surface-sentinel": { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  video: { palette: "gold", renderIcon: (c) => <Clapperboard className={c} /> },
  "faceless-shorts-director": { palette: "orange", renderIcon: (c) => <Clapperboard className={c} /> },
  "reels-shorts-scriptwriter": { palette: "gold", renderIcon: (c) => <Clapperboard className={c} /> },
  "short-video-hook-forge": { palette: "rose", renderIcon: (c) => <Flame className={c} /> },
  "tiktok-reels-viral-script": { palette: "cyan", renderIcon: (c) => <Mic className={c} /> },
  "media-stream-archiver": { palette: "gold", renderIcon: (c) => <Clapperboard className={c} /> },
  "exploded-device-breakdown": { palette: "cyan", renderIcon: (c) => <Layers className={c} /> },
  "branching-choice-lineart": { palette: "amber", renderIcon: (c) => <GitBranch className={c} /> },
  "animated-growth-chart-reel": { palette: "emerald", renderIcon: (c) => <BarChart3 className={c} /> },
  "cosmos-flatvector-explainer": { palette: "violet", renderIcon: (c) => <Sparkles className={c} /> },
  "retro-lowpoly-shorts": { palette: "amber", renderIcon: (c) => <Clapperboard className={c} /> },
  "animated-3d-map-route": { palette: "blue", renderIcon: (c) => <Compass className={c} /> },
  "voxel-cottage-builder": { palette: "emerald", renderIcon: (c) => <Layers className={c} /> },
  "step-climb-motion-graphics": { palette: "gold", renderIcon: (c) => <Activity className={c} /> },
  "code-stickman-explainer": { palette: "orange", renderIcon: (c) => <PenTool className={c} /> },
  "cartoon-whatif-3d-reel": { palette: "orange", renderIcon: (c) => <Clapperboard className={c} /> },
  "rapid-3d-explainer-cuts": { palette: "gold", renderIcon: (c) => <Flame className={c} /> },
  "stickman-multi-style-director": { palette: "orange", renderIcon: (c) => <PenTool className={c} /> },
  "art-motion-painter": { palette: "violet", renderIcon: (c) => <Palette className={c} /> },
  "launch-film-frame-director": { palette: "gold", renderIcon: (c) => <Sparkles className={c} /> },
  "vox-collage-motion-director": { palette: "rose", renderIcon: (c) => <Layers className={c} /> },
  "procedural-canvas-animator": { palette: "cyan", renderIcon: (c) => <Wand2 className={c} /> },
  "local-voice-timing-studio": { palette: "emerald", renderIcon: (c) => <Mic className={c} /> },
  "cinematic-continuous-camera-film": { palette: "amber", renderIcon: (c) => <Clapperboard className={c} /> },
  "url-to-explainer-video": { palette: "blue", renderIcon: (c) => <Globe className={c} /> },
  "agent-roughcut-motion-editor": { palette: "orange", renderIcon: (c) => <Activity className={c} /> },
  "progressive-stroke-whiteboard": { palette: "amber", renderIcon: (c) => <PenTool className={c} /> },
  "html-gsap-shutter-explainer": { palette: "cyan", renderIcon: (c) => <FileCode2 className={c} /> },
  "manim-kinetic-theorem-studio": { palette: "violet", renderIcon: (c) => <BarChart3 className={c} /> },
  "mirroir-iphone-mcp-driver": { palette: "cyan", renderIcon: (c) => <Smartphone className={c} /> },
  "mirroir-skill-compiler": { palette: "violet", renderIcon: (c) => <Workflow className={c} /> },
  "ios-morning-briefing-chain": { palette: "amber", renderIcon: (c) => <Sparkles className={c} /> },
  "ios-standup-autoposter": { palette: "blue", renderIcon: (c) => <MessageSquare className={c} /> },
  "ios-commute-eta-messenger": { palette: "emerald", renderIcon: (c) => <Compass className={c} /> },
  "ios-expo-visual-regression": { palette: "emerald", renderIcon: (c) => <TestTube2 className={c} /> },
  "mirroir-fake-screen-ci-harness": { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> },
  "ios-mail-smart-triage": { palette: "orange", renderIcon: (c) => <FolderKanban className={c} /> },
  "ios-whatsapp-unread-digest": { palette: "emerald", renderIcon: (c) => <MessageSquare className={c} /> },
  "ios-slack-unread-scanner": { palette: "violet", renderIcon: (c) => <MessageSquare className={c} /> },
  "ios-spotify-ai-dj": { palette: "gold", renderIcon: (c) => <Mic className={c} /> },
  "ios-instagram-latest-story": { palette: "rose", renderIcon: (c) => <Megaphone className={c} /> },
  "ios-tiktok-feed-analyst": { palette: "cyan", renderIcon: (c) => <Clapperboard className={c} /> },
  "ios-board-game-engine-agent": { palette: "amber", renderIcon: (c) => <Bot className={c} /> },
  "ios-calendar-scheduler": { palette: "orange", renderIcon: (c) => <FolderKanban className={c} /> },
  "ios-notes-reminders-assistant": { palette: "gold", renderIcon: (c) => <FileText className={c} /> },
  "ios-clock-alarm-timer": { palette: "amber", renderIcon: (c) => <Activity className={c} /> },
  "ios-weather-maps-route-scout": { palette: "blue", renderIcon: (c) => <Compass className={c} /> },
  "ios-phone-photos-bridge": { palette: "emerald", renderIcon: (c) => <Smartphone className={c} /> },
  "ios-linkedin-daily-digest": { palette: "blue", renderIcon: (c) => <Briefcase className={c} /> },
  "ios-health-fitness-strava-tracker": { palette: "emerald", renderIcon: (c) => <BarChart3 className={c} /> },
  "ios-doordash-deals-scout": { palette: "rose", renderIcon: (c) => <Megaphone className={c} /> },
  "ios-settings-appstore-manager": { palette: "gold", renderIcon: (c) => <Wrench className={c} /> },
  "ios-findmy-location-notifier": { palette: "cyan", renderIcon: (c) => <Compass className={c} /> },
  "ios-scene-game-qa-probe": { palette: "violet", renderIcon: (c) => <TestTube2 className={c} /> },
  browser: { palette: "cyan", renderIcon: (c) => <Globe className={c} /> },
  "agent-browser-navigator": { palette: "cyan", renderIcon: (c) => <Globe className={c} /> },
  "autonomous-browser-agent": { palette: "blue", renderIcon: (c) => <Bot className={c} /> },
  "playwright-e2e-runner": { palette: "emerald", renderIcon: (c) => <TestTube2 className={c} /> },
  mcp: { palette: "violet", renderIcon: (c) => <Plug className={c} /> },
  "mcp-server-builder": { palette: "violet", renderIcon: (c) => <Plug className={c} /> },
  "claude-sdk-architect": { palette: "orange", renderIcon: (c) => <Cpu className={c} /> },
  "agent-connect-integrator": { palette: "cyan", renderIcon: (c) => <Workflow className={c} /> },
  marketing: { palette: "amber", renderIcon: (c) => <Megaphone className={c} /> },
  "ad-campaign-optimizer": { palette: "gold", renderIcon: (c) => <BarChart3 className={c} /> },
  "creative-ad-studio": { palette: "orange", renderIcon: (c) => <Sparkles className={c} /> },
  "instagram-profile-optimizer": { palette: "rose", renderIcon: (c) => <Megaphone className={c} /> },
  "instagram-carousel-architect": { palette: "violet", renderIcon: (c) => <Layers className={c} /> },
  "educational-carousel-designer": { palette: "blue", renderIcon: (c) => <Layers className={c} /> },
  "social-content-calendar": { palette: "amber", renderIcon: (c) => <FolderKanban className={c} /> },
  "multi-platform-post-adapter": { palette: "cyan", renderIcon: (c) => <Megaphone className={c} /> },
  seo: { palette: "emerald", renderIcon: (c) => <Search className={c} /> },
  "comprehensive-seo-auditor": { palette: "emerald", renderIcon: (c) => <Search className={c} /> },
  "find-skills": { palette: "orange", renderIcon: (c) => <Compass className={c} /> },
  design: { palette: "violet", renderIcon: (c) => <Palette className={c} /> },
  "canvas-visual-designer": { palette: "violet", renderIcon: (c) => <Palette className={c} /> },
  "algorithmic-generative-art": { palette: "cyan", renderIcon: (c) => <Sparkles className={c} /> },
  "brand-identity-guidelines": { palette: "gold", renderIcon: (c) => <Palette className={c} /> },
  "three-d-prompt-director": { palette: "orange", renderIcon: (c) => <Layers className={c} /> },
  "image-upscale-retoucher": { palette: "amber", renderIcon: (c) => <Wand2 className={c} /> },
  web: { palette: "cyan", renderIcon: (c) => <Code2 className={c} /> },
  "componentry-loom": { palette: "cyan", renderIcon: (c) => <Code2 className={c} /> },
  "web-design-systems": { palette: "blue", renderIcon: (c) => <Code2 className={c} /> },
  "interactive-artifacts-builder": { palette: "violet", renderIcon: (c) => <FileCode2 className={c} /> },
  "web-artifact-bundler": { palette: "emerald", renderIcon: (c) => <FileCode2 className={c} /> },
  "wordpress-plugin-builder": { palette: "blue", renderIcon: (c) => <Plug className={c} /> },
  "legal-contract-drafter": { palette: "amber", renderIcon: (c) => <Scale className={c} /> },
  "whatsapp-support-copilot": { palette: "emerald", renderIcon: (c) => <MessageSquare className={c} /> },
  humanizer: { palette: "gold", renderIcon: (c) => <PenTool className={c} /> },
  "master-prompt-engineer": { palette: "orange", renderIcon: (c) => <Wand2 className={c} /> },
  "skill-pack-creator": { palette: "gold", renderIcon: (c) => <Wrench className={c} /> },
  "executive-dashboard-designer": { palette: "blue", renderIcon: (c) => <BarChart3 className={c} /> },
  "workspace-file-organizer": { palette: "amber", renderIcon: (c) => <FolderKanban className={c} /> },
  database: { palette: "emerald", renderIcon: (c) => <Database className={c} /> },
  git: { palette: "orange", renderIcon: (c) => <GitBranch className={c} /> },
  terminal: { palette: "blue", renderIcon: (c) => <Terminal className={c} /> },
  analytics: { palette: "cyan", renderIcon: (c) => <Activity className={c} /> },
};

function resolveSkillLogoSpec(
  slug?: string,
  logoKey?: string,
  category?: string,
  name?: string
): LogoSpec {
  const key = (logoKey || slug || "").toLowerCase().trim();
  if (key && SLUG_OR_KEY_LOGO_MAP[key]) {
    return SLUG_OR_KEY_LOGO_MAP[key];
  }
  const cleanSlug = (slug || "").toLowerCase().trim();
  if (cleanSlug && SLUG_OR_KEY_LOGO_MAP[cleanSlug]) {
    return SLUG_OR_KEY_LOGO_MAP[cleanSlug];
  }

  const hay = `${cleanSlug} ${category ?? ""} ${name ?? ""}`.toLowerCase();
  if (hay.includes("video") || hay.includes("short") || hay.includes("reel") || hay.includes("roblox") || hay.includes("stream")) {
    return { palette: "orange", renderIcon: (c) => <Clapperboard className={c} /> };
  }
  if (hay.includes("security") || hay.includes("threat") || hay.includes("watermark")) {
    return { palette: "rose", renderIcon: (c) => <ShieldCheck className={c} /> };
  }
  if (hay.includes("data") || hay.includes("database") || hay.includes("sql") || hay.includes("schema") || hay.includes("analytics")) {
    return { palette: "emerald", renderIcon: (c) => <Database className={c} /> };
  }
  if (hay.includes("api") || hay.includes("backend") || hay.includes("mcp") || hay.includes("route")) {
    return { palette: "violet", renderIcon: (c) => <Plug className={c} /> };
  }
  if (hay.includes("marketing") || hay.includes("growth") || hay.includes("ad") || hay.includes("seo")) {
    return { palette: "gold", renderIcon: (c) => <Megaphone className={c} /> };
  }
  if (hay.includes("design") || hay.includes("creative") || hay.includes("art") || hay.includes("3d")) {
    return { palette: "violet", renderIcon: (c) => <Palette className={c} /> };
  }
  if (hay.includes("doc") || hay.includes("pdf") || hay.includes("writing") || hay.includes("contract") || hay.includes("resume")) {
    return { palette: "blue", renderIcon: (c) => <FileText className={c} /> };
  }
  if (hay.includes("business") || hay.includes("market") || hay.includes("client") || hay.includes("meeting")) {
    return { palette: "amber", renderIcon: (c) => <Briefcase className={c} /> };
  }
  if (hay.includes("test") || hay.includes("qa") || hay.includes("playwright") || hay.includes("browser")) {
    return { palette: "cyan", renderIcon: (c) => <TestTube2 className={c} /> };
  }
  if (hay.includes("devops") || hay.includes("git") || hay.includes("pipeline")) {
    return { palette: "orange", renderIcon: (c) => <GitBranch className={c} /> };
  }
  if (hay.includes("web") || hay.includes("frontend") || hay.includes("react") || hay.includes("tailwind")) {
    return { palette: "cyan", renderIcon: (c) => <Code2 className={c} /> };
  }
  if (hay.includes("prompt") || hay.includes("ai") || hay.includes("skill")) {
    return { palette: "gold", renderIcon: (c) => <Wand2 className={c} /> };
  }
  return { palette: "orange", renderIcon: (c) => <Sparkles className={c} /> };
}

export function SkillLogo({
  slug,
  logoKey,
  category,
  name,
  size = "md",
  className,
}: {
  slug?: string;
  logoKey?: string;
  category?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const spec = resolveSkillLogoSpec(slug, logoKey, category, name);
  const boxCls =
    size === "sm"
      ? "h-8 w-8 rounded-lg"
      : size === "lg"
        ? "h-12 w-12 rounded-2xl"
        : "h-10 w-10 rounded-xl";
  const iconCls =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-6 w-6" : "h-5 w-5";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center border shadow-sm",
        boxCls,
        PALETTE_STYLES[spec.palette],
        className
      )}
    >
      {spec.renderIcon(iconCls)}
    </span>
  );
}
