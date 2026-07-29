"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import AnimatedSection from "./animated-section";
import { experiences } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function Experience() {
  const { theme } = useTheme();

  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Pengalaman{" "}
              <span className="gradient-text">Kerja</span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Perjalanan karir saya di dunia teknologi.
            </p>
          </div>
        </AnimatedSection>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <AnimatedSection
                key={exp.id}
                direction={index % 2 === 0 ? "left" : "right"}
                delay={index * 0.1}
              >
                <div
                  className={`relative flex flex-col md:flex-row items-start gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center z-10 shadow-lg shadow-blue-500/25">
                    <Briefcase size={18} className="text-white" />
                  </div>

                  <div className="flex-1 pl-16 md:pl-0 md:w-1/2">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className={`p-6 rounded-2xl glass ${
                        theme === "dark" ? "" : "bg-white/60 border-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm text-blue-400 font-mono">
                          {exp.period}
                        </span>
                      </div>
                      <h3
                        className={`text-xl font-bold mb-1 ${
                          theme === "dark" ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {exp.title}
                      </h3>
                      <p className="text-purple-400 font-medium mb-3">
                        {exp.company}
                      </p>
                      <p
                        className={`text-sm mb-4 ${
                          theme === "dark" ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className={`text-xs px-3 py-1 rounded-full ${
                              theme === "dark"
                                ? "bg-white/5 text-gray-400"
                                : "bg-black/5 text-gray-500"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  <div className="hidden md:block flex-1 md:w-1/2" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
