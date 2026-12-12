"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const ExperienceContext = createContext({ motionEnabled: true });

export function useExperience() {
  return useContext(ExperienceContext);
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll();
  const motionEnabled = !reduceMotion && !paused;
  const experience = useMemo(() => ({ motionEnabled }), [motionEnabled]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try { setPaused(localStorage.getItem("homepage-motion") === "paused"); } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? "gentle" : "paused";
  }, [motionEnabled]);

  return (
    <ExperienceContext.Provider value={experience}>
      <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      {children}
    </ExperienceContext.Provider>
  );
}
