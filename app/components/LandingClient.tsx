"use client";

import { useState, type FormEvent } from "react";

/* ───────────────────────────────────────────
   Poll Section
   ─────────────────────────────────────────── */

const POLL_OPTIONS = [
  { id: "mantras", label: "Authentic Mantras", emoji: "📿" },
  { id: "shortened", label: "Shortened Versions", emoji: "⏱️" },
  { id: "audio", label: "Audio Guidance", emoji: "🔊" },
  { id: "explanations", label: "Detailed Explanations", emoji: "📖" },
];

export function PollSection() {
  const [votes, setVotes] = useState<Record<string, number>>({
    mantras: 12,
    shortened: 18,
    audio: 9,
    explanations: 15,
  });
  const [voted, setVoted] = useState<string | null>(null);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  function handleVote(id: string) {
    if (voted) return;
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
    setVoted(id);
  }

  return (
    <section id="poll" className="py-24 px-6 bg-gradient-section">
      <div className="max-w-3xl mx-auto text-center">
        {/* Section header */}
        <div className="divider-ornament mb-6">✦</div>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-heading mb-3">
          Shape the Platform
        </h2>
        <p className="text-muted text-lg mb-12 max-w-xl mx-auto">
          What excites you most about MantraSetu? Your voice helps us prioritize
          what to build first.
        </p>

        {/* Poll options */}
        <div className="grid gap-4 sm:grid-cols-2">
          {POLL_OPTIONS.map((option) => {
            const count = votes[option.id];
            const pct = totalVotes > 0 ? (count / totalVotes) * 100 : 0;
            const isSelected = voted === option.id;

            return (
              <button
                key={option.id}
                onClick={() => handleVote(option.id)}
                disabled={!!voted}
                className={`
                  relative overflow-hidden rounded-2xl p-5 text-left transition-all duration-300
                  ${
                    voted
                      ? "cursor-default"
                      : "cursor-pointer hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                  }
                  ${
                    isSelected
                      ? "ring-2 ring-saffron shadow-lg"
                      : "glass-card shadow-md"
                  }
                `}
              >
                {/* Percentage fill bar */}
                {voted && (
                  <div
                    className="absolute inset-0 bg-saffron/10 transition-all duration-700 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                )}

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{option.emoji}</span>
                    <span className="font-medium text-charcoal">
                      {option.label}
                    </span>
                  </div>

                  {voted && (
                    <span className="text-sm font-semibold text-saffron-dark animate-fade-in-up">
                      {Math.round(pct)}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {voted && (
          <p className="mt-6 text-sm text-muted animate-fade-in-up">
            🙏 Thank you for voting! {totalVotes} people have shared their
            preference.
          </p>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────
   Suggestion Form Section
   ─────────────────────────────────────────── */

export function SuggestionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    suggestion: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.suggestion) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section id="suggest" className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
          <div className="text-6xl mb-6">🙏</div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-heading mb-4">
            Dhanyavaad!
          </h2>
          <p className="text-muted text-lg mb-2">
            Your suggestion has been received with gratitude.
          </p>
          <p className="text-muted">
            We&apos;ll carefully consider your input as we build MantraSetu.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFormData({ name: "", email: "", suggestion: "" });
            }}
            className="mt-8 px-6 py-3 rounded-full border-2 border-saffron text-saffron font-medium
                       hover:bg-saffron hover:text-white transition-all duration-300"
          >
            Submit Another Suggestion
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="suggest" className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="divider-ornament mb-6">✦</div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-heading mb-3">
            Share Your Voice
          </h2>
          <p className="text-muted text-lg max-w-lg mx-auto">
            Suggest a mantra or topic you&apos;d like us to explore. Every
            suggestion helps shape this community-driven platform.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-card rounded-3xl p-8 md:p-10 shadow-xl"
        >
          <div className="space-y-6">
            {/* Name */}
            <div className="relative">
              <label
                htmlFor="name"
                className={`absolute left-4 transition-all duration-200 pointer-events-none
                  ${
                    focused === "name" || formData.name
                      ? "-top-2.5 text-xs text-saffron bg-white px-2 rounded"
                      : "top-4 text-muted"
                  }`}
              >
                Your Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                className="w-full px-4 py-4 rounded-xl border-2 border-cream-dark bg-white/50
                         focus:border-saffron focus:outline-none transition-colors duration-200
                         text-charcoal"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <label
                htmlFor="email"
                className={`absolute left-4 transition-all duration-200 pointer-events-none
                  ${
                    focused === "email" || formData.email
                      ? "-top-2.5 text-xs text-saffron bg-white px-2 rounded"
                      : "top-4 text-muted"
                  }`}
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                className="w-full px-4 py-4 rounded-xl border-2 border-cream-dark bg-white/50
                         focus:border-saffron focus:outline-none transition-colors duration-200
                         text-charcoal"
              />
            </div>

            {/* Suggestion */}
            <div className="relative">
              <label
                htmlFor="suggestion"
                className={`absolute left-4 transition-all duration-200 pointer-events-none
                  ${
                    focused === "suggestion" || formData.suggestion
                      ? "-top-2.5 text-xs text-saffron bg-white px-2 rounded"
                      : "top-4 text-muted"
                  }`}
              >
                Your Mantra Suggestion or Topic Request
              </label>
              <textarea
                id="suggestion"
                required
                rows={4}
                value={formData.suggestion}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, suggestion: e.target.value }))
                }
                onFocus={() => setFocused("suggestion")}
                onBlur={() => setFocused(null)}
                className="w-full px-4 py-4 rounded-xl border-2 border-cream-dark bg-white/50
                         focus:border-saffron focus:outline-none transition-colors duration-200
                         text-charcoal resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-8 w-full py-4 rounded-full bg-gradient-to-r from-saffron to-gold
                     text-white font-semibold text-lg shadow-lg
                     hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]
                     transition-all duration-300"
          >
            Submit Suggestion 🙏
          </button>
        </form>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────
   Mobile Nav Toggle
   ─────────────────────────────────────────── */

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Hamburger */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden flex flex-col gap-1.5 p-2"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-0.5 bg-maroon transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`}
        />
        <span
          className={`block w-6 h-0.5 bg-maroon transition-all duration-300 ${open ? "opacity-0" : ""}`}
        />
        <span
          className={`block w-6 h-0.5 bg-maroon transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`}
        />
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-full left-0 right-0 glass-card border-t border-saffron/10 py-4 px-6 md:hidden animate-fade-in-up shadow-lg z-50">
          <nav className="flex flex-col gap-3">
            {["Features", "Mantra", "Poll", "Suggest"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="text-charcoal hover:text-saffron transition-colors py-2 font-medium"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
