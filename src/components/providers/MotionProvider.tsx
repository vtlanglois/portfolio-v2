"use client";
import { LazyMotion, MotionConfig } from "framer-motion";
import React from "react";

const loadFeatures = () =>
  import("@/lib/motionFeatures").then((mod) => mod.default);

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
