"use client";

import React from "react";
import { PageTransition } from "@/components/ui/MotionPrimitives";

export default function AppTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
