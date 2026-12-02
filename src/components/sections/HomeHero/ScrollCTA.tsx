"use client";
import { ArrowCircleDownIcon } from "@phosphor-icons/react/dist/ssr";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";

export default function ScrollCTA() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [150, 300], [1, 0]);
  const scale = useTransform(scrollY, [150, 300], [1, 0.8]);
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      id="scroll-more"
      className="home-hero__scroll flex flex-col items-center"
      style={
        prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity, scale }
      }
    >
      <div className="home-hero__scroll-callout flex flex-col items-center">
        Scroll to see more
        <ArrowCircleDownIcon size={24} weight="duotone" />
      </div>
    </m.div>
  );
}
