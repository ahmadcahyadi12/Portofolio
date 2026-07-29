"use client";

import { motion } from "framer-motion";
import { Download, Mail, ArrowDown } from "lucide-react";
import Image from "next/image";
import { useTypingAnimation } from "@/hooks/use-typing-animation";
import { personalInfo, typingTexts } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function Hero() {
  const typedText = useTypingAnimation(typingTexts);
  const { theme } = useTheme();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 aurora-bg" />

      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span
                className={`inline-block px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                  theme === "dark"
                    ? "bg-white/5 text-gray-300 border border-white/10"
                    : "bg-black/5 text-gray-700 border border-black/10"
                }`}
              >
                👋 Halo, saya
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              {personalInfo.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-4 gradient-text"
            >
              {personalInfo.profession}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg sm:text-xl mb-2 h-8"
            >
              <span className="gradient-text-alt font-mono">{typedText}</span>
              <span className="animate-pulse text-blue-500">|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className={`text-base sm:text-lg max-w-lg mb-8 mx-auto lg:mx-0 ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="/cv.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all"
              >
                <Download size={18} />
                Download CV
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all ${
                  theme === "dark"
                    ? "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                    : "bg-black/5 text-gray-900 border border-black/10 hover:bg-black/10"
                }`}
              >
                <Mail size={18} />
                Hubungi Saya
              </motion.a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 animate-pulse-glow" />
              <div className="absolute inset-1 rounded-full bg-[#09090b]" />
              <div className="absolute inset-2 rounded-full overflow-hidden animate-float">
                <Image
                  src="/profile.jpg"
                  alt={personalInfo.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  style={{
                    top: `${20 + i * 30}%`,
                    left: i % 2 === 0 ? "-10%" : "auto",
                    right: i % 2 !== 0 ? "-10%" : "auto",
                    animation: `float ${4 + i}s ease-in-out infinite`,
                    animationDelay: `${i * 0.5}s`,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className={`flex flex-col items-center gap-2 ${
              theme === "dark" ? "text-gray-500" : "text-gray-400"
            }`}
          >
            <span className="text-xs">Scroll Down</span>
            <ArrowDown size={16} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
