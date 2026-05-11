import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Code, PenTool, Brain, Calendar, Terminal, Network, Search, ArrowRight, ExternalLink, Linkedin } from "lucide-react";
import { SiPython, SiCisco, SiGithub, SiWhatsapp, SiGmail } from "react-icons/si";
import profilePhoto from "@assets/SAVE_20260509_104553.jpg_1778465322797.jpeg";

const navItems = ["Home", "About", "Skills", "Experience", "Certifications", "Contact"];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const yOrb1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const yOrb2 = useTransform(scrollYProgress, [0, 1], [0, -300]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden text-foreground selection:bg-primary selection:text-white">
      {/* Background Orbs */}
      <motion.div 
        style={{ y: yOrb1 }}
        className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-blue-600/20 blur-[120px] pointer-events-none"
      />
      <motion.div 
        style={{ y: yOrb2 }}
        className="fixed bottom-[-10%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-indigo-600/20 blur-[100px] pointer-events-none"
      />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="text-xl font-display font-bold tracking-tighter text-white">
            ADP<span className="text-primary">.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 glass flex flex-col items-center justify-center gap-8 md:hidden">
          {navItems.map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item)}
              className="text-2xl font-display font-semibold text-white"
            >
              {item}
            </button>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <section id="home" className="min-h-[100dvh] flex items-center pt-20 relative z-10">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-block mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase">
              Web Developer & Graphic Designer
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-6">
              Agung Dwi <br/>
              <span className="text-gradient">Prastyo</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl font-light leading-relaxed">
              Informatics Engineering graduate with a sharp eye for design and a strong logical foundation for digital systems. Combining analytical thinking, system logic, and visual creativity to build meaningful digital experiences.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                onClick={() => scrollToSection("Experience")}
                className="px-8 py-3 rounded-lg bg-primary hover:bg-blue-500 text-white font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]"
              >
                View Projects
              </button>
              <button 
                onClick={() => scrollToSection("Contact")}
                className="px-8 py-3 rounded-lg border border-slate-600 hover:border-slate-400 text-white font-medium transition-all"
              >
                Contact Me
              </button>
            </div>

            <div className="flex gap-6">
              <a href="https://wa.link/urtz3v" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
                <SiWhatsapp size={24} />
              </a>
              <a href="https://www.linkedin.com/in/agung-dwi-prastya-427478270" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com/AgungDwiPrastya" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
                <SiGithub size={24} />
              </a>
              <a href="mailto:Agungdwiprastya877@gmail.com" className="text-slate-400 hover:text-white hover:scale-110 transition-all">
                <SiGmail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:flex flex-col items-center gap-4 pt-8"
          >
            {/* Photo container — constrained width */}
            <div className="relative w-[260px]">
              {/* Animated glow rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ background: "conic-gradient(from 0deg, transparent 70%, rgba(59,130,246,0.6) 80%, transparent 90%)", filter: "blur(8px)", zIndex: 0 }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-1 rounded-2xl pointer-events-none"
                style={{ background: "conic-gradient(from 180deg, transparent 70%, rgba(99,102,241,0.45) 80%, transparent 90%)", filter: "blur(12px)", zIndex: 0 }}
              />

              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative group z-10" style={{ boxShadow: "0 0 30px rgba(59,130,246,0.25), 0 0 60px rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.3)" }}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent mix-blend-multiply z-10"></div>
                <img
                  src={profilePhoto}
                  alt="Agung Dwi Prastyo"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  data-testid="img-profile-hero"
                />
                {/* Bottom name badge */}
                <div className="absolute bottom-3 left-3 right-3 z-20">
                  <div className="px-3 py-1.5 rounded-lg text-[10px] text-blue-300 tracking-widest uppercase font-semibold" style={{ background: "rgba(5,13,26,0.75)", backdropFilter: "blur(10px)", border: "1px solid rgba(59,130,246,0.2)" }}>
                    Agung Dwi Prastyo
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative badges — below the photo, side by side */}
            <div className="flex gap-3 w-[260px]">
              <div className="flex-1 glass-card p-3 rounded-xl flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Terminal size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Full Stack</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Developer</p>
                </div>
              </div>
              <div className="flex-1 glass-card p-3 rounded-xl flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <PenTool size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Creative</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Designer</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-slate-500 uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 flex items-center gap-6">
              <span className="w-12 h-[2px] bg-primary"></span>
              The Journey
            </h2>
            
            <div className="glass-card p-8 md:p-12 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full"></div>
              
              <div className="relative z-10 border-l-2 border-slate-800 pl-8 pb-10">
                <div className="absolute w-4 h-4 rounded-full bg-primary -left-[9px] top-2 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                <h3 className="text-xl font-bold text-white mb-4">Foundation in Design</h3>
                <p className="text-slate-300 leading-relaxed text-lg font-light">
                  My professional journey began in the garment industry, where precision, layout structure, and visual detail became my foundation.
                </p>
              </div>
              
              <div className="relative z-10 border-l-2 border-slate-800 pl-8 pb-10">
                <div className="absolute w-4 h-4 rounded-full bg-indigo-500 -left-[9px] top-2 shadow-[0_0_10px_rgba(99,102,241,0.8)]"></div>
                <h3 className="text-xl font-bold text-white mb-4">Transition to Tech</h3>
                <p className="text-slate-300 leading-relaxed text-lg font-light">
                  Later, I pursued Informatics Engineering to understand how creativity and technology can work together to build impactful digital solutions.
                </p>
              </div>
              
              <div className="relative z-10 pl-8 border-l-2 border-transparent">
                <div className="absolute w-4 h-4 rounded-full bg-cyan-400 -left-[9px] top-2 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
                <h3 className="text-xl font-bold text-white mb-4">Current Synthesis</h3>
                <p className="text-slate-300 leading-relaxed text-lg font-light">
                  Today, I combine technical problem-solving with creative thinking to deliver experiences that are both functional and visually engaging.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative z-10 bg-slate-900/30">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold flex items-center gap-6">
              <span className="w-12 h-[2px] bg-primary"></span>
              Core Arsenal
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Dev Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                <Code className="text-blue-400 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Development</h3>
              <ul className="space-y-4">
                {['HTML, CSS, JavaScript', 'Python (PCAP Certified)', 'Cisco Networking', 'Frontend Architecture', 'System Logic'].map(skill => (
                  <li key={skill} className="flex items-center gap-3 text-slate-300">
                    <ArrowRight size={16} className="text-primary" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Design Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                <PenTool className="text-purple-400 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Creative Design</h3>
              <ul className="space-y-4">
                {['CorelDRAW', 'Layout Design', 'Master Pattern Design', 'Color Consulting', 'Visual Hierarchy'].map(skill => (
                  <li key={skill} className="flex items-center gap-3 text-slate-300">
                    <ArrowRight size={16} className="text-purple-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Soft Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-8 rounded-2xl group hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
                <Brain className="text-cyan-400 w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">Soft Skills</h3>
              <ul className="space-y-4">
                {['Analytical Thinking (BNSP)', 'Time Management', 'Team Collaboration', 'Communication', 'Problem Solving'].map(skill => (
                  <li key={skill} className="flex items-center gap-3 text-slate-300">
                    <ArrowRight size={16} className="text-cyan-400" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative z-10">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold flex items-center gap-6">
              <span className="w-12 h-[2px] bg-primary"></span>
              Experience
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-10 rounded-2xl border-l-4 border-l-primary relative overflow-hidden group"
            >
              <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity">
                <Search size={120} className="-mr-10 -mt-10" />
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-6">
                <h3 className="text-2xl font-bold text-white">PT Nipsea Paint</h3>
                <span className="flex items-center gap-2 text-primary font-mono text-sm bg-primary/10 px-3 py-1 rounded-full w-fit">
                  <Calendar size={14} />
                  2021 — 2026
                </span>
              </div>
              <p className="text-slate-300 text-lg font-light leading-relaxed">
                Evolved from machine internship responsibilities into a trusted color consultant helping hundreds of customers discover personalized and aesthetic home color solutions.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 md:p-10 rounded-2xl border-l-4 border-l-indigo-500 relative overflow-hidden group"
            >
              <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity">
                <PenTool size={120} className="-mr-10 -mt-10" />
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mb-6">
                <h3 className="text-2xl font-bold text-white">PT Regarsport</h3>
                <span className="flex items-center gap-2 text-indigo-400 font-mono text-sm bg-indigo-500/10 px-3 py-1 rounded-full w-fit">
                  <Calendar size={14} />
                  2020 — 2022
                </span>
              </div>
              <p className="text-slate-300 text-lg font-light leading-relaxed">
                Maintained precision for large-scale production pattern layouts with strong attention to detail and workflow consistency.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-24 relative z-10 bg-slate-900/30">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold flex items-center gap-6">
              <span className="w-12 h-[2px] bg-primary"></span>
              Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-xl flex flex-col items-center text-center group hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">BNSP</h3>
              <p className="text-slate-400">Program Analyst Certification</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-8 rounded-xl flex flex-col items-center text-center group hover:border-cyan-400/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <SiCisco className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Cisco</h3>
              <p className="text-slate-400">Network Security</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-xl flex flex-col items-center text-center group hover:border-yellow-400/50 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <SiPython className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Python Institute</h3>
              <p className="text-slate-400">PCAP Certification</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative z-10">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass-card p-10 md:p-16 rounded-3xl"
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Let's Build <span className="text-gradient">Together</span>
            </h2>
            <p className="text-xl text-slate-300 font-light mb-12">
              Let's create meaningful digital experiences through technology and creativity.
            </p>

            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <a 
                href="https://wa.link/urtz3v" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-xl glass hover:bg-white/10 hover:-translate-y-1 transition-all group"
              >
                <SiWhatsapp className="w-6 h-6 text-green-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">WhatsApp</span>
              </a>
              <a 
                href="https://www.linkedin.com/in/agung-dwi-prastya-427478270" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-xl glass hover:bg-white/10 hover:-translate-y-1 transition-all group"
              >
                <Linkedin className="w-6 h-6 text-blue-500 group-hover:scale-110 transition-transform" />
                <span className="font-medium">LinkedIn</span>
              </a>
              <a 
                href="https://github.com/AgungDwiPrastya" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-xl glass hover:bg-white/10 hover:-translate-y-1 transition-all group"
              >
                <SiGithub className="w-6 h-6 text-slate-300 group-hover:scale-110 transition-transform" />
                <span className="font-medium">GitHub</span>
              </a>
              <a 
                href="mailto:Agungdwiprastya877@gmail.com" 
                className="flex items-center gap-3 px-6 py-4 rounded-xl glass hover:bg-white/10 hover:-translate-y-1 transition-all group"
              >
                <SiGmail className="w-6 h-6 text-red-400 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Email</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Agung Dwi Prastyo. All rights reserved.
          </p>
          <div className="text-xl font-display font-bold tracking-tighter text-slate-700">
            ADP<span className="text-primary/50">.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
