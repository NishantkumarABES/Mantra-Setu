import { BookOpen, Clock, Volume2, ScrollText } from "lucide-react";
import { PollSection, SuggestionForm, MobileNav } from "./components/LandingClient";
import { MantraCardsSection } from "./components/MantraCards";
import { MANTRA_CARDS } from "./data/mantras";

/* ═══════════════════════════════════════════════════
   MantraSetu — Landing Page (Server Component)
   ═══════════════════════════════════════════════════ */

/* ─── Decorative Mandala SVG ─── */
function MandalaSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="0.5" opacity="0.25" />
      <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
      <circle cx="200" cy="200" r="60" stroke="currentColor" strokeWidth="0.5" opacity="0.15" />
      {/* Petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="200"
          cy="80"
          rx="18"
          ry="50"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.2"
          transform={`rotate(${i * 30} 200 200)`}
        />
      ))}
      {/* Inner petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={`inner-${i}`}
          cx="200"
          cy="130"
          rx="12"
          ry="35"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.15"
          transform={`rotate(${i * 45} 200 200)`}
        />
      ))}
    </svg>
  );
}

/* ─── Feature Card Data ─── */
const FEATURES = [
  {
    icon: <BookOpen className="w-8 h-8 text-saffron" />,
    title: "Authentic Mantras",
    description:
      "Sourced from credible spiritual texts and traditions — Vedas, Upanishads, Bhagavad Gita, and more.",
  },
  {
    icon: <Clock className="w-8 h-8 text-saffron" />,
    title: "Shortened Versions",
    description:
      "Carefully condensed mantras for modern lifestyles, preserving the essence and spiritual potency.",
  },
  {
    icon: <Volume2 className="w-8 h-8 text-saffron" />,
    title: "Audio Guidance",
    description:
      "Precise pronunciation recordings to ensure correct chanting and maximize spiritual benefit.",
  },
  {
    icon: <ScrollText className="w-8 h-8 text-saffron" />,
    title: "Detailed Explanations",
    description:
      "Deep-dive into meaning, historical context, and the transformative benefits of each mantra.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* ═══ NAVIGATION ═══ */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl font-devanagari text-saffron group-hover:scale-110 transition-transform duration-300">
              ॐ
            </span>
            <span className="font-serif text-xl font-bold text-heading tracking-wide">
              MantraSetu
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "Mantra", href: "#mantra" },
              { label: "Features", href: "#features" },
              { label: "Poll", href: "#poll" },
              { label: "Suggest", href: "#suggest" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-muted hover:text-saffron transition-colors duration-200 relative
                         after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-saffron
                         after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile Nav */}
          <MobileNav />
        </div>
      </header>

      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden pt-16">
        {/* Decorative mandala */}
        <MandalaSVG className="absolute right-[-5%] top-[10%] w-[500px] h-[500px] text-saffron animate-spin-slow opacity-40 pointer-events-none" />
        <MandalaSVG className="absolute left-[-8%] bottom-[5%] w-[350px] h-[350px] text-gold animate-spin-slow opacity-25 pointer-events-none" />

        {/* Floating decorative elements */}
        <div className="absolute top-[20%] left-[15%] text-5xl animate-float opacity-20 pointer-events-none">
          ॐ
        </div>
        <div className="absolute top-[60%] right-[10%] text-3xl animate-float delay-300 opacity-15 pointer-events-none">
          ॐ
        </div>
        <div className="absolute top-[40%] right-[25%] text-2xl animate-float delay-500 opacity-10 pointer-events-none">
          🙏
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Sanskrit blessing */}
          <p className="font-devanagari text-lg md:text-xl text-saffron-dark mb-6 animate-fade-in-up tracking-wider">
            ॐ सर्वे भवन्तु सुखिनः
          </p>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-heading leading-tight mb-6 animate-fade-in-up delay-100">
            Bridge to{" "}
            <span className="text-gradient-saffron">Sacred Wisdom</span>
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200 leading-relaxed">
            Discover authentic meditation mantras rooted in India&apos;s rich
            spiritual heritage. Simplified for the modern seeker, preserved with
            reverence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
            <a
              href="#features"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-saffron to-gold text-white font-semibold
                       text-lg shadow-lg hover:shadow-xl hover:scale-105 active:scale-95
                       transition-all duration-300"
            >
              Explore Mantras
            </a>
            <a
              href="#suggest"
              className="px-8 py-4 rounded-full border-2 border-maroon/30 text-maroon font-semibold
                       text-lg hover:bg-maroon hover:text-white
                       transition-all duration-300"
            >
              Share a Suggestion
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="mt-16 animate-pulse-soft">
            <svg
              className="w-6 h-10 mx-auto text-muted"
              viewBox="0 0 24 40"
              fill="none"
            >
              <rect
                x="1"
                y="1"
                width="22"
                height="38"
                rx="11"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="12" cy="12" r="3" fill="currentColor" className="animate-float" />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══ MANTRA CARDS ═══ */}
      <section
        id="mantra"
        className="py-24 px-6 bg-gradient-section relative overflow-hidden"
      >
        {/* Subtle background mandala */}
        <MandalaSVG className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] text-saffron opacity-[0.07] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="divider-ornament mb-6">✦</div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-heading mb-4">
              Explore Mantras
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              Discover sacred mantras with detailed explanations, transliterations, and audio guidance.
            </p>
          </div>

          {/* Mantra cards grid — data currently from mock, will switch to API */}
          <MantraCardsSection mantras={MANTRA_CARDS} />
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="divider-ornament mb-6">✦</div>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-heading mb-4">
              What We Offer
            </h2>
            <p className="text-muted text-lg max-w-xl mx-auto">
              A thoughtful blend of tradition and accessibility, helping you
              build a meaningful meditation practice.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                className={`glass-card rounded-3xl p-8 text-center
                          hover:shadow-xl hover:-translate-y-2 transition-all duration-400
                          animate-fade-in-up delay-${(i + 1) * 100}`}
              >
                <div className="text-5xl mb-5 flex justify-center">{feature.icon}</div>
                <h3 className="font-serif text-xl font-semibold text-heading mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ POLL ═══ */}
      <PollSection />

      {/* ═══ SUGGESTION FORM ═══ */}
      <SuggestionForm />

      {/* ═══ FOOTER ═══ */}
      <footer className="py-16 px-6 bg-maroon text-white/80">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-10 md:grid-cols-3 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-3xl font-devanagari text-gold">ॐ</span>
                <span className="font-serif text-2xl font-bold text-white">
                  MantraSetu
                </span>
              </div>
              <p className="text-sm leading-relaxed text-white/60">
                A bridge connecting India&apos;s timeless spiritual wisdom with
                the modern seeker. Built with reverence, guided by authenticity.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-lg font-semibold text-white mb-4">
                Quick Links
              </h4>
              <nav className="flex flex-col gap-2">
                {["Features", "Featured Mantra", "Poll", "Suggest"].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase().replace(" ", "-")}`}
                      className="text-sm text-white/60 hover:text-gold transition-colors"
                    >
                      {item}
                    </a>
                  )
                )}
              </nav>
            </div>

            {/* Values */}
            <div>
              <h4 className="font-serif text-lg font-semibold text-white mb-4">
                Our Commitment
              </h4>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✦</span>
                  Culturally sensitive and respectful content
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✦</span>
                  Well-researched from authentic sources
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✦</span>
                  Inclusive and non-commercial
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✦</span>
                  Community-driven development
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              © 2026 MantraSetu. All content is presented with respect and
              reverence for spiritual traditions.
            </p>
            <p className="text-xs text-white/40 font-devanagari tracking-wider">
              सर्वे भवन्तु सुखिनः — May all beings be happy
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
