"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "./animated-section";
import { skills } from "@/lib/data";
import { useTheme } from "./theme-provider";

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { theme } = useTheme();

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span
          className={`text-sm font-medium ${
            theme === "dark" ? "text-gray-300" : "text-gray-700"
          }`}
        >
          {name}
        </span>
        <span className="text-sm text-blue-400 font-mono">{level}%</span>
      </div>
      <div
        className={`h-2 rounded-full overflow-hidden ${
          theme === "dark" ? "bg-white/5" : "bg-black/5"
        }`}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { theme } = useTheme();

  return (
    <section id="skills" className="relative py-24 lg:py-32">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Skills &{" "}
              <span className="gradient-text">Teknologi</span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Teknologi dan tools yang saya kuasai dalam pengembangan web.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((category) => (
            <StaggerItem key={category.title}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`p-6 rounded-2xl glass h-full ${
                  theme === "dark" ? "" : "bg-white/60 border-gray-200"
                }`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500/20 to-purple-500/20">
                    <category.icon size={22} className="text-blue-400" />
                  </div>
                  <h3
                    className={`text-lg font-semibold ${
                      theme === "dark" ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {category.title}
                  </h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
