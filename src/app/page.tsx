"use client";

import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Certificates from "@/components/certificates";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import LoadingScreen from "@/components/loading-screen";
import BackToTop from "@/components/back-to-top";

export default function Home() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <div className="aurora-bg" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </ThemeProvider>
  );
}
