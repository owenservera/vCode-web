'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Server,
  GitBranch,
  Code2,
  Terminal,
  Cpu,
  GraduationCap,
  X,
  GitMerge,
  Box,
  Target,
  MessageSquare,
} from 'lucide-react';

const navItems = [
  { id: 'hero', label: 'Overview', icon: Terminal },
  { id: 'architecture', label: 'Pipeline', icon: Layers },
  { id: 'dataflow', label: 'Data Flow', icon: GitMerge },
  { id: 'compmap', label: 'Map', icon: Box },
  { id: 'modules', label: 'Source', icon: Server },
  { id: 'subsystems', label: 'Systems', icon: Cpu },
  { id: 'tools', label: 'Tools', icon: Code2 },
  { id: 'commands', label: 'Commands', icon: GitBranch },
  { id: 'usecases', label: 'Use Cases', icon: Target },
  { id: 'advisor', label: 'Advisor', icon: MessageSquare },
  { id: 'patterns', label: 'Patterns', icon: Code2 },
  { id: 'paths', label: 'Learn', icon: GraduationCap },
  { id: 'techstack', label: 'Stack', icon: Server },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 flex-col gap-1 bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-2 shadow-2xl"
      >
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`group relative flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
              activeSection === id
                ? 'bg-primary text-primary-foreground shadow-lg'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            }`}
            aria-label={`Navigate to ${label}`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="hidden xl:inline whitespace-nowrap">{label}</span>
            {activeSection === id && (
              <motion.div
                layoutId="nav-active"
                className="absolute inset-0 bg-primary rounded-xl -z-10"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              />
            )}
          </button>
        ))}
      </motion.nav>

      {/* Mobile Navigation */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 bg-card/80 backdrop-blur-xl border border-border rounded-xl p-3 shadow-2xl"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Terminal className="h-5 w-5" />}
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden fixed top-16 right-4 z-50 bg-card/95 backdrop-blur-xl border border-border rounded-2xl p-3 shadow-2xl flex flex-col gap-1"
          >
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeSection === id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
