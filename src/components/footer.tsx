"use client";

import { personalInfo, navLinks } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={`relative py-12 border-t ${
        theme === "dark"
          ? "border-white/5 bg-[#09090b]"
          : "border-black/5 bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a href="#home" className="text-xl font-bold gradient-text">
              AC.
            </a>
            <p
              className={`text-sm mt-2 ${
                theme === "dark" ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Built with Next.js + Tailwind + TypeScript
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  theme === "dark"
                    ? "text-gray-500 hover:text-white"
                    : "text-gray-400 hover:text-gray-900"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <p
            className={`text-sm ${
              theme === "dark" ? "text-gray-500" : "text-gray-400"
            }`}
          >
            &copy; 2026 {personalInfo.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
