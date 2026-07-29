"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Copy,
  Check,
} from "lucide-react";
import AnimatedSection from "./animated-section";
import { personalInfo } from "@/lib/data";
import { useTheme } from "./theme-provider";

export default function Contact() {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Nama wajib diisi";
    if (!formData.email.trim()) {
      newErrors.email = "Email wajib diisi";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Email tidak valid";
    }
    if (!formData.message.trim()) newErrors.message = "Pesan wajib diisi";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setFormData({ name: "", email: "", message: "" });
    setSending(false);
    alert("Pesan berhasil dikirim!");
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socialLinks = [
    { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
    { icon: Github, href: personalInfo.github, label: "GitHub" },
    { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Instagram, href: personalInfo.instagram, label: "Instagram" },
  ];

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${
                theme === "dark" ? "text-white" : "text-gray-900"
              }`}
            >
              Hubungi{" "}
              <span className="gradient-text">Saya</span>
            </h2>
            <p
              className={`text-lg max-w-2xl mx-auto ${
                theme === "dark" ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Jangan ragu untuk menghubungi saya.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-12">
          <AnimatedSection direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div
                className={`p-6 rounded-2xl glass ${
                  theme === "dark" ? "" : "bg-white/60 border-gray-200"
                }`}
              >
                <h3
                  className={`text-xl font-bold mb-4 ${
                    theme === "dark" ? "text-white" : "text-gray-900"
                  }`}
                >
                  Let&apos;s Talk
                </h3>
                <p
                  className={`text-sm mb-6 ${
                    theme === "dark" ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Saya selalu terbuka untuk diskusi tentang proyek baru, ide
                  kreatif, atau peluang kolaborasi.
                </p>

                <motion.button
                  onClick={copyEmail}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl transition-colors ${
                    theme === "dark"
                      ? "bg-white/5 hover:bg-white/10"
                      : "bg-black/5 hover:bg-black/10"
                  }`}
                >
                  <Mail size={18} className="text-blue-400" />
                  <span
                    className={`text-sm flex-1 text-left ${
                      theme === "dark" ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {personalInfo.email}
                  </span>
                  {copied ? (
                    <Check size={16} className="text-green-400" />
                  ) : (
                    <Copy
                      size={16}
                      className={
                        theme === "dark" ? "text-gray-500" : "text-gray-400"
                      }
                    />
                  )}
                </motion.button>
              </div>

              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={
                      link.label !== "Email"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-xl transition-colors ${
                      theme === "dark"
                        ? "bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                        : "bg-black/5 hover:bg-black/10 text-gray-500 hover:text-gray-900"
                    }`}
                    aria-label={link.label}
                  >
                    <link.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className={`p-8 rounded-2xl glass space-y-6 ${
                theme === "dark" ? "" : "bg-white/60 border-gray-200"
              }`}
            >
              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Nama
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                    theme === "dark"
                      ? "bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-blue-500"
                      : "bg-black/5 border-black/10 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                  placeholder="Nama Anda"
                />
                {errors.name && (
                  <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-xl border transition-colors ${
                    theme === "dark"
                      ? "bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-blue-500"
                      : "bg-black/5 border-black/10 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                  placeholder="email@example.com"
                />
                {errors.email && (
                  <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  className={`block text-sm font-medium mb-2 ${
                    theme === "dark" ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Pesan
                </label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className={`w-full px-4 py-3 rounded-xl border transition-colors resize-none ${
                    theme === "dark"
                      ? "bg-white/5 border-white/10 text-white placeholder-gray-500 focus:border-blue-500"
                      : "bg-black/5 border-black/10 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                  placeholder="Tulis pesan Anda..."
                />
                {errors.message && (
                  <p className="text-red-400 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={sending}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all disabled:opacity-50"
              >
                {sending ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={18} />
                    Kirim Pesan
                  </>
                )}
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
