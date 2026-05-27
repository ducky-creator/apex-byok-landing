import Link from "next/link";
import { testimonials, pricingPlans } from "@/lib/mockData";

const features = [
  {
    icon: "🧠",
    title: "Neuroscience-Backed Insights",
    description:
      "Identifies cognitive biases hurting your score — present bias, loss aversion, status quo bias — and shows you exactly how to overcome each one.",
    color: "brand",
  },
  {
    icon: "📊",
    title: "All 3 Bureaus, Weekly",
    description:
      "Track CIBIL, CRIF, and Experian scores in one place with weekly updates. No more guessing which bureau lenders use.",
    color: "calm",
  },
  {
    icon: "🔥",
    title: "Dopamine Habit Loops",
    description:
      "Daily micro-habits that wire your brain for better credit behavior. Streak tracking, XP points, and achievements make good habits feel rewarding.",
    color: "amber",
  },
  {
    icon: "🛡",
    title: "Zero Anxiety Design",
    description:
      "No aggressive red. No shame language. Calm, supportive UX designed around the science of financial stress — because anxiety leads to worse decisions.",
    color: "emerald",
  },
];

const whyBetter = [
  {
    them: "Hidden ₹99 auto-charges",
    us: "Crystal-clear pricing, cancel anytime",
  },
  {
    them: "Generic advice for everyone",
    us: "Personalized to YOUR cognitive patterns",
  },
  {
    them: "Just a score number",
    us: "Deep WHY analysis + actionable plan",
  },
  {
    them: "Anxiety-inducing red dashboards",
    us: "Calm UX that improves decision-making",
  },
  {
    them: "Unresponsive support",
    us: "In-app chat + advisor calls",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect your bureaus",
    description:
      "Securely link CIBIL, CRIF, and Experian in under 2 minutes. Bank-grade 256-bit encryption.",
    icon: "🔗",
  },
  {
    step: "02",
    title: "Get your brain profile",
    description:
      "NeuroScore analyzes your financial patterns and identifies which cognitive biases are affecting your score.",
    icon: "🔬",
  },
  {
    step: "03",
    title: "Follow your action plan",
    description:
      "Daily nudges, habit tracking, and a personalized roadmap guide you to 750+ at the speed of your brain.",
    icon: "🚀",
  },
];

function ScoreRing({ score }: { score: number }) {
  const pct = (score - 300) / 600;
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - pct * circ * 0.75;
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg className="w-full h-full -rotate-[120deg]" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#E2E8F0" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${circ * 0.75} ${circ}`} />
        <circle cx="60" cy="60" r={r} fill="none" stroke="#4F46E5" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${circ * 0.75} ${circ}`} strokeDashoffset={offset}
          style={{ filter: "drop-shadow(0 0 6px rgba(79,70,229,0.5))" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
        <span className="text-2xl font-bold text-brand-600 tabular-nums">{score}</span>
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">CIBIL</span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-600 to-calm-600 flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-white" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <span className="font-semibold text-slate-900 text-lg tracking-tight">
              Neuro<span className="text-brand-600">Score</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
            <Link href="/dashboard" className="hover:text-slate-900 transition-colors">Demo</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="hidden sm:block text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Sign In
            </Link>
            <Link href="/dashboard" className="btn-primary text-sm py-2 px-4">
              Start Free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-calm-50 pt-20 pb-24">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-100/50 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-calm-100/50 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.03)_0%,transparent_70%)]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 border border-brand-100 rounded-full text-brand-700 text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                India&apos;s first neuroscience credit app
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 leading-[1.08] mb-6 text-balance">
                Your credit score,{" "}
                <span className="bg-gradient-to-r from-brand-600 to-calm-600 bg-clip-text text-transparent">
                  decoded by science
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
                NeuroScore uses behavioral neuroscience to identify the hidden
                mental patterns keeping your CIBIL score low — and rewires them
                into habits that stick.
              </p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Link href="/dashboard" className="btn-primary text-base px-7 py-3.5">
                  Start Free — No card needed
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
                <Link href="/dashboard" className="btn-secondary text-base px-7 py-3.5">
                  See live demo
                </Link>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-slate-600">
                {["No hidden fees", "14-day free trial", "Cancel anytime"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — score card visual */}
            <div className="flex justify-center lg:justify-end animate-slide-in-right">
              <div className="relative">
                {/* Main card */}
                <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 w-80">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm font-semibold text-slate-500">CIBIL Score</p>
                      <p className="text-xs text-slate-400">Updated today</p>
                    </div>
                    <span className="badge-green text-xs">
                      ▲ +18 pts this month
                    </span>
                  </div>
                  <div className="flex justify-center mb-6">
                    <ScoreRing score={742} />
                  </div>
                  <div className="space-y-2">
                    {[
                      { label: "Payment History", val: 94, color: "#10B981" },
                      { label: "Utilization", val: 72, color: "#4F46E5" },
                      { label: "Credit Age", val: 62, color: "#F59E0B" },
                    ].map((f) => (
                      <div key={f.label} className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 w-28 shrink-0">{f.label}</span>
                        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${f.val}%`, backgroundColor: f.color }} />
                        </div>
                        <span className="text-xs font-semibold text-slate-700 w-8 text-right">{f.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating nudge card */}
                <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-lg border border-slate-100 p-4 w-56">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🧠</span>
                    <div>
                      <p className="text-xs font-bold text-slate-800">Today&apos;s Nudge</p>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                        You have present bias. Automating payments will fix it in 2 min.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating streak */}
                <div className="absolute -top-6 -left-6 bg-amber-400 rounded-2xl shadow-lg p-3 flex items-center gap-2">
                  <span className="text-xl">🔥</span>
                  <div>
                    <p className="text-xs font-bold text-amber-900">18-day streak</p>
                    <p className="text-[10px] text-amber-800">Keep going!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="border-y border-slate-100 py-5 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-wrap justify-center gap-8 text-sm text-slate-500 font-medium">
          {[
            ["12,400+", "Active users"],
            ["₹2.3Cr+", "Interest saved"],
            ["47 pts", "Avg score gain in 6mo"],
            ["4.8★", "Play Store rating"],
          ].map(([val, label]) => (
            <div key={label} className="flex items-center gap-2">
              <span className="font-bold text-slate-800 text-base">{val}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Why NeuroScore beats GoodScore */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-label mb-3">The difference</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Built to fix what&apos;s broken in credit apps
            </h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Most apps show you a number. NeuroScore shows you why your brain is holding your score back — and what to do about it.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-rose-50 rounded-xl border border-rose-100">
                <span className="text-sm font-semibold text-rose-500">Others</span>
              </div>
              <div className="text-center p-3 bg-brand-50 rounded-xl border border-brand-100">
                <span className="text-sm font-semibold text-brand-600">NeuroScore</span>
              </div>
            </div>
            <div className="space-y-3">
              {whyBetter.map(({ them, us }, i) => (
                <div key={i} className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-rose-50 rounded-xl border border-rose-100 flex items-center gap-2">
                    <span className="text-rose-400 shrink-0">✕</span>
                    <span className="text-sm text-rose-700">{them}</span>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center gap-2">
                    <span className="text-emerald-500 shrink-0">✓</span>
                    <span className="text-sm text-emerald-700 font-medium">{us}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Core features</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Credit improvement that understands your brain
            </h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              Four pillars, each grounded in peer-reviewed behavioral science.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card-hover group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-50 to-calm-50 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {f.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{f.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{f.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Simple setup</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              From signup to insight in 5 minutes
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-brand-100 to-calm-100 flex items-center justify-center text-3xl group-hover:scale-105 transition-transform">
                    {s.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 leading-relaxed">{s.description}</p>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <div className="w-full h-px bg-gradient-to-r from-brand-200 to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-brand-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Real results</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              People who rewired their credit habits
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-calm-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}, {t.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 rounded-xl">
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-0.5">Before</p>
                    <p className="text-xl font-bold text-amber-500">{t.before}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-amber-300 to-brand-400" />
                    <svg className="w-4 h-4 text-brand-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-brand-400 to-emerald-400" />
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-0.5">After {t.months}mo</p>
                    <p className="text-xl font-bold text-emerald-500">{t.after}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex mt-3">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="section-label mb-3">Transparent pricing</p>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              No hidden fees. Ever.
            </h2>
            <p className="text-lg text-slate-600">
              We know you&apos;ve been burned before. Our prices are what they say.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border-2 p-7 flex flex-col ${
                  plan.popular
                    ? "border-brand-500 shadow-glow bg-white scale-105"
                    : "border-slate-200 bg-white"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{plan.description}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold text-slate-900">
                      {plan.price === 0 ? "Free" : `₹${plan.price}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-slate-400 mb-1">/{plan.period}</span>
                    )}
                  </div>
                  {plan.annualPrice && (
                    <p className="text-xs text-emerald-600 mt-1 font-medium">
                      ₹{plan.annualPrice}/year — save ₹{plan.price * 12 - plan.annualPrice}
                    </p>
                  )}
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard"
                  className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                    plan.popular
                      ? "bg-brand-600 text-white hover:bg-brand-700 shadow-sm hover:shadow-glow"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-slate-500 mt-8">
            All plans include a 14-day free trial. No credit card required. Cancel anytime from Settings.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-600 to-calm-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1)_0%,transparent_60%)]" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to understand your credit score at a deeper level?
          </h2>
          <p className="text-xl text-brand-100 mb-8">
            Join 12,400+ Indians who are building better credit habits using neuroscience.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/dashboard" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]">
              Start your free trial
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
          <p className="mt-4 text-sm text-brand-200">No credit card required · Cancel anytime · ₹0 to start</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-4 gap-8 mb-10">
            <div className="sm:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-brand-600 to-calm-600 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
                <span className="font-semibold text-slate-900">Neuro<span className="text-brand-600">Score</span></span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed">
                India&apos;s first neuroscience-backed credit monitoring app. Built for humans, not spreadsheets.
              </p>
            </div>
            {[
              { title: "Product", links: ["Features", "How it works", "Pricing", "Changelog"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
              { title: "Legal", links: ["Privacy Policy", "Terms of Service", "DPDP Compliance", "Security"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold text-slate-800 mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-sm text-slate-500 hover:text-slate-800 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">© 2025 NeuroScore Fintech Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span>RBI Compliant</span>
              <span>·</span>
              <span>ISO 27001 Certified</span>
              <span>·</span>
              <span>256-bit Encrypted</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
