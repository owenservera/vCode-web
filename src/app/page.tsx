'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Terminal, ExternalLink, Github, Heart } from 'lucide-react';
import Navigation from '@/components/learning/Navigation';
import HeroSection from '@/components/learning/HeroSection';
import ArchitectureSection from '@/components/learning/ArchitectureSection';
import DataFlowVisualizations from '@/components/learning/DataFlowVisualizations';
import ComponentMap from '@/components/learning/ComponentMap';
import ModuleExplorer from '@/components/learning/ModuleExplorer';
import SubsystemsSection from '@/components/learning/SubsystemsSection';
import ToolsGallery from '@/components/learning/ToolsGallery';
import CommandsReference from '@/components/learning/CommandsReference';
import UseCaseMapping from '@/components/learning/UseCaseMapping';
import VicodeAdvisorChat from '@/components/learning/VicodeAdvisorChat';
import CodePatterns from '@/components/learning/CodePatterns';
import LearningPaths from '@/components/learning/LearningPaths';
import TechStackSection from '@/components/learning/TechStackSection';

export default function VicodeLearningPage() {
  const footerRef = useRef(null);
  const footerInView = useInView(footerRef, { once: true });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1">
        {/* ─── TIER 1: High-level overview ─── */}
        <HeroSection />
        <ArchitectureSection />

        {/* ─── TIER 2: Visual data flow & relationships ─── */}
        <DataFlowVisualizations />
        <ComponentMap />

        {/* ─── TIER 3: Source map ─── */}
        <ModuleExplorer />

        {/* ─── TIER 4: Subsystem deep dives ─── */}
        <SubsystemsSection />

        {/* ─── TIER 5: Reference catalogs ─── */}
        <ToolsGallery />
        <CommandsReference />

        {/* ─── TIER 5.5: Use Case Mapping ─── */}
        <UseCaseMapping />

        {/* ─── TIER 7: AI Advisor ─── */}
        <VicodeAdvisorChat />

        {/* ─── TIER 8: Patterns & learning ─── */}
        <CodePatterns />
        <LearningPaths />
        <TechStackSection />
      </main>

      {/* Footer */}
      <motion.footer
        ref={footerRef}
        initial={{ opacity: 0 }}
        animate={footerInView ? { opacity: 1 } : {}}
        className="border-t border-border py-10 px-6 mt-auto"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Terminal className="h-5 w-5 text-emerald-500" />
              <span className="text-sm font-medium">ViCode Visual Learning</span>
            </div>

            <div className="flex items-center gap-6">
              <a
                href="https://github.com/owenservera/vicode"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                Source Repository
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <p className="text-xs text-muted-foreground flex items-center gap-1">
              Built with <Heart className="h-3 w-3 text-rose-500" /> for learning
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center leading-relaxed max-w-2xl mx-auto">
              This visual learning experience is designed to help developers understand the architecture
              and design of Claude Code — Anthropic&apos;s terminal-native AI coding assistant.
              All source code references are from the publicly available repository.
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
