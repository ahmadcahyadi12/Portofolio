"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import AnimatedSection, {
  StaggerContainer,
  StaggerItem,
} from "./animated-section";
import { certificates } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function Certificates() {
  const { theme } = useTheme();

  return (
    <section id="certificates" className="relative py-24 lg:py-32">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Sertifikat{" "}
              <span className="gradient-text">Saya</span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Sertifikasi dan pencapaian yang telah saya raih.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <StaggerItem key={cert.id}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group rounded-2xl overflow-hidden glass h-full ${
                  theme === "dark" ? "" : "bg-white/60 border-gray-200"
                }`}
              >
                <div className="relative h-44 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20 group-hover:from-blue-500/30 group-hover:via-purple-500/30 group-hover:to-cyan-500/30 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Award
                      size={48}
                      className="text-blue-400/50 group-hover:text-blue-400/80 transition-colors"
                    />
                  </div>
                </div>

                <div className="p-6">
                  <h3
                    className={`text-lg font-semibold mb-2 ${
                      theme === "dark" ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {cert.title}
                  </h3>
                  <p className="text-purple-400 text-sm font-medium mb-1">
                    {cert.issuer}
                  </p>
                  <p
                    className={`text-sm ${
                      theme === "dark" ? "text-gray-500" : "text-gray-400"
                    }`}
                  >
                    {cert.date}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
