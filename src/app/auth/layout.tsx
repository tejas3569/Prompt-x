import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account Sign In",
  description: "Sign in, create an account, or recover your Skillwick AI password.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
