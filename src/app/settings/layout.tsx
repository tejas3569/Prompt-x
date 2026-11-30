import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage theme appearance, studio defaults, profile, and privacy controls.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
