"use client";

import { useState } from "react";
import type { Mantra } from "../data/mantras";

/* ═══════════════════════════════════════════════════
   Category badge config
   ═══════════════════════════════════════════════════ */
const CATEGORY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  universal: { label: "Universal", color: "text-saffron-dark", bg: "bg-saffron/10" },
  wisdom: { label: "Wisdom", color: "text-[#6B4C9A]", bg: "bg-[#6B4C9A]/10" },
  healing: { label: "Healing", color: "text-teal", bg: "bg-teal/10" },
  peace: { label: "Peace", color: "text-sage", bg: "bg-sage/20" },
};

/* ═══════════════════════════════════════════════════
   Mantra Card — Collapsed preview
   ═══════════════════════════════════════════════════ */
function MantraCard({
  mantra,
  isExpanded,
  onToggle,
  index,
}: {
  mantra: Mantra;
  isExpanded: boolean;
  onToggle: () => void;
  index: number;
}) {
  const cat = CATEGORY_CONFIG[mantra.category] ?? CATEGORY_CONFIG.universal;

  return (
    <div
      className={`
        mantra-card group relative rounded-3xl transition-all duration-500 ease-out
        ${isExpanded
          ? "col-span-1 sm:col-span-2 lg:col-span-2 glass-card shadow-2xl ring-2 ring-saffron/20"
          : "glass-card shadow-md hover:shadow-xl hover:-translate-y-2"
        }
      `}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Decorative corner glow */}
      <div
        className={`
          absolute -top-px -right-px w-24 h-24 rounded-tr-3xl pointer-events-none
          bg-gradient-to-bl from-saffron/15 to-transparent transition-opacity duration-300
          ${isExpanded ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
        `}
      />

      <div className="relative z-10 p-7 md:p-8">
        {/* Header row: category badge + duration */}
        <div className="flex items-center justify-between mb-5">
          <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${cat.bg} ${cat.color}`}>
            {cat.label}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted font-medium">
            <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M8 4.5V8L10.5 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            {mantra.duration}
          </span>
        </div>

        {/* Devanagari short version — big & bold */}
        <p className="font-devanagari text-3xl md:text-4xl text-heading leading-snug mb-3 tracking-wide">
          {mantra.shortVersion}
        </p>

        {/* Title */}
        <h3 className="font-serif text-xl font-semibold text-heading mb-2">
          {mantra.title}
        </h3>

        {/* Short meaning */}
        <p className="text-sm text-muted leading-relaxed mb-5">
          {mantra.shortMeaning}
        </p>

        {/* ─── Expanded Content ─── */}
        <div
          className={`
            overflow-hidden transition-all duration-500 ease-out
            ${isExpanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          {/* Full Devanagari */}
          <div className="pt-5 border-t border-saffron/10">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-saffron-dark mb-2">
              Full Mantra
            </h4>
            <p className="font-devanagari text-lg md:text-xl text-heading leading-relaxed mb-4">
              {mantra.devanagari}
            </p>
          </div>

          {/* Transliteration */}
          <div className="mb-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-saffron-dark mb-2">
              Transliteration
            </h4>
            <p className="text-sm text-muted italic leading-relaxed">
              {mantra.transliteration}
            </p>
          </div>

          {/* Description */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-saffron-dark mb-2">
              Meaning & Benefits
            </h4>
            <p className="text-sm text-muted leading-relaxed">
              {mantra.description}
            </p>
          </div>

          {/* Audio status */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron/10 text-saffron-dark text-sm font-medium">
            <span>🔊</span>
            Audio coming soon
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={onToggle}
          className={`
            mt-5 flex items-center gap-2 text-sm font-semibold transition-colors duration-200
            ${isExpanded ? "text-saffron-dark" : "text-saffron hover:text-saffron-dark"}
          `}
          aria-expanded={isExpanded}
          aria-controls={`mantra-detail-${mantra.id}`}
        >
          {isExpanded ? "Show Less" : "Explore"}
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
            viewBox="0 0 16 16"
            fill="none"
          >
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MantraCardsSection — Exported grid wrapper
   ═══════════════════════════════════════════════════ */
export function MantraCardsSection({ mantras }: { mantras: Mantra[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function toggle(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
      {mantras.map((mantra, i) => (
        <MantraCard
          key={mantra.id}
          mantra={mantra}
          index={i}
          isExpanded={expandedId === mantra.id}
          onToggle={() => toggle(mantra.id)}
        />
      ))}
    </div>
  );
}
