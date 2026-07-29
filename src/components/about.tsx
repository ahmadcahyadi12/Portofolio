"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, GraduationCap, Briefcase } from "lucide-react";
import AnimatedSection, { StaggerContainer, StaggerItem } from "./animated-section";
import { personalInfo, stats } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function About() {
  const { theme } = useTheme();

  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Tentang{" "}
              <span className="gradient-text">Saya</span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Mengenal lebih dekat tentang diri saya dan perjalanan karir di
              dunia teknologi.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <AnimatedSection direction="left">
            <div
              className={`p-8 rounded-2xl glass ${
                theme === "dark"
                  ? ""
                  : "bg-white/60 border-gray-200"
              }`}
            >
              <h3
                className={`text-2xl font-bold mb-6 ${
                  theme === "dark" ? "text-white" : "text-gray-900"
                }`}
              >
                {personalInfo.name}
              </h3>

              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    label: "Lokasi",
                    value: personalInfo.location,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: personalInfo.email,
                  },
                  {
                    icon: GraduationCap,
                    label: "Pendidikan",
                    value: personalInfo.education,
                  },
                  {
                    icon: Briefcase,
                    label: "Pengalaman",
                    value: personalInfo.experience,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-4 p-4 rounded-xl ${
                      theme === "dark" ? "bg-white/5" : "bg-black/5"
                    }`}
                  >
                    <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20">
                      <item.icon size={18} className="text-blue-400" />
                    </div>
                    <div>
                      <p
                        className={`text-sm ${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p
                        className={`font-medium ${
                          theme === "dark" ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p
                className={`mt-6 leading-relaxed ${
                  theme === "dark" ? "text-gray-400" : "text-gray-600"
                }`}
              >
                Seorang Full Stack Developer yang passionate dalam membangun
                aplikasi web modern dengan performa tinggi dan desain yang
                menarik. Saya selalu berusaha memberikan yang terbaik dalam
                setiap proyek yang saya kerjakan.
              </p>
            </div>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -4 }}
                  className={`p-6 rounded-2xl text-center glass card-gradient-border ${
                    theme === "dark"
                      ? ""
                      : "bg-white/60 border-gray-200"
                  }`}
                >
                  <div className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <p
                    className={`text-sm ${
                      theme === "dark" ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {stat.label}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
