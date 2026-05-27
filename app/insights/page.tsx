"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import { cognitiveInsights, scores } from "@/lib/mockData";

const colorMap: Record<string, { bg: string; border: string; text: string; badge: string }> = {
  amber:   { bg: "bg-amber-50",   border: "border-amber-200",  text: "text-amber-800",  badge: "bg-amber-100 text-amber-700" },
  brand:   { bg: "bg-brand-50",   border: "border-brand-200",  text: "text-brand-800",  badge: "bg-brand-100 text-brand-700" },
  calm:    { bg: "bg-calm-50",    border: "border-calm-200",   text: "text-calm-800",   badge: "bg-calm-100 text-calm-700"  },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-200",text: "text-emerald-800",badge: "bg-emerald-100 text-emerald-700" },
};

const severityLabel: Record<string, string> = {
  high:   "🔴 High impact",
  medium: "🟡 Medium impact",
  low:    "🟢 Low impact",
};

const brainFacts = [
  {
    title: "Present Bias",
    emoji: "⏳",
    short: "We overvalue now vs. later",
    detail: "The prefrontal cortex (rational planner) loses to the limbic system (reward seeker) when decisions require delaying gratification. This causes people to skip savings and pay minimum balances instead of clearing debt.",
    creditEffect: "Leads to late payments, high utilization, and unpaid balances — the top 3 score killers.",
    fix: "Auto-pay hijacks the decision entirely, removing the moment of choice where present bias wins.",
  },
  {
    title: "Loss Aversion",
    emoji: "🛡",
    short: "Losses feel 2.5× worse than gains",
    detail: "Kahneman & Tversky's Prospect Theory (1979) found humans weigh losses ~2.5x more heavily than equivalent gains. The amygdala (threat detector) activates disproportionately for potential losses.",
    creditEffect: "Prevents people from requesting limit increases (fear of rejection) or opening new accounts (fear of debt), limiting credit mix and available credit.",
    fix: "Pre-computing approval probability (87% in your case) reframes the action as likely gain, not potential loss.",
  },
  {
    title: "Status Quo Bias",
    emoji: "🔄",
    short: "We stick with defaults even when wrong",
    detail: "The endowment effect makes existing arrangements feel intrinsically valuable. Switching costs feel larger in our minds than they actually are — a cognitive illusion studied extensively by Samuelson & Zeckhauser.",
    creditEffect: "Keeps people in high-interest loans long after better options exist, increasing payment-to-balance ratios and costing thousands annually.",
    fix: "Framing the switch as a 3-minute task with a specific monetary outcome (₹4,420 saved) overrides the inertia.",
  },
  {
    title: "Optimism Bias",
    emoji: "☀️",
    short: "We underestimate our own risk",
    detail: "Tali Sharot's research shows ~80% of people believe they're less likely than average to experience negative events. The anterior cingulate cortex systematically updates positive expectations more readily than negative ones.",
    creditEffect: "Leads to under-saving for emergencies, causing credit score damage when life shocks require credit card spending.",
    fix: "A 6-month emergency fund eliminates credit dependency during shocks, insulating your score from randomness.",
  },
];

export default function InsightsPage() {
  const [expandedBias, setExpandedBias] = useState<string | null>(null);
  const detectedCount = cognitiveInsights.filter((i) => i.detected).length;
  const potentialGain = detectedCount * 12;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">Neuroscience Insights</h1>
              <p className="text-slate-500 text-sm">
                How your brain is shaping your credit decisions
              </p>
            </div>
            <div className="text-right">
              <div className="badge-amber text-sm px-3 py-1.5">
                {detectedCount} biases detected
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Potential gain: +{potentialGain}–{potentialGain + 20} pts
              </p>
            </div>
          </div>
        </div>

        {/* Score context */}
        <div className="card bg-gradient-to-r from-brand-50 to-calm-50 border-brand-100 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-center gap-5">
              <div className="text-center">
                <p className="text-xs text-slate-500 mb-1">Current CIBIL</p>
                <p className="text-3xl font-bold text-brand-600">{scores.cibil.current}</p>
              </div>
              <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
              <div className="text-center">
                <p className="text-xs text-slate-500 mb-1">With bias fixes</p>
                <p className="text-3xl font-bold text-emerald-600">{scores.cibil.current + potentialGain}+</p>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-600 leading-relaxed">
                We&apos;ve identified <strong>{detectedCount} cognitive biases</strong> in your financial patterns. Addressing each one has a compound effect — the gains stack. The neuroscience is clear: naming a bias reduces its influence by up to 31%.
              </p>
            </div>
          </div>
        </div>

        {/* Detected biases */}
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Your Cognitive Profile</h2>
        <div className="space-y-4 mb-10">
          {cognitiveInsights.map((insight) => {
            const colors = colorMap[insight.color];
            return (
              <div
                key={insight.id}
                className={`rounded-2xl border-2 overflow-hidden transition-all ${
                  insight.detected ? colors.border : "border-slate-100"
                }`}
              >
                <div
                  className={`flex items-center justify-between p-5 cursor-pointer ${
                    insight.detected ? colors.bg : "bg-white"
                  }`}
                  onClick={() => setExpandedBias(expandedBias === insight.id ? null : insight.id)}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{insight.emoji}</span>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-900">{insight.bias}</h3>
                        {insight.detected ? (
                          <span className={`badge text-[10px] ${colors.badge}`}>Detected</span>
                        ) : (
                          <span className="badge bg-emerald-50 text-emerald-600 text-[10px]">Not detected ✓</span>
                        )}
                        <span className="text-xs text-slate-400">{severityLabel[insight.severity]}</span>
                      </div>
                      <p className="text-sm text-slate-700 font-medium">{insight.title}</p>
                    </div>
                  </div>
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform ${expandedBias === insight.id ? "rotate-180" : ""}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {expandedBias === insight.id && (
                  <div className="bg-white border-t border-slate-100 p-5 space-y-4 animate-fade-in">
                    <p className="text-sm text-slate-600 leading-relaxed">{insight.description}</p>
                    <div className={`rounded-xl p-4 border ${colors.border} ${colors.bg}`}>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                        Recommended action
                      </p>
                      <p className={`text-sm font-semibold ${colors.text}`}>{insight.action}</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">
                        The science
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{insight.science}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Brain science library */}
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Brain Science Library</h2>
        <div className="grid md:grid-cols-2 gap-5">
          {brainFacts.map((fact, i) => (
            <div key={i} className="card-hover">
              <div className="flex items-start gap-4">
                <span className="text-3xl">{fact.emoji}</span>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-0.5">{fact.title}</h3>
                  <p className="text-xs font-semibold text-slate-500 mb-2">{fact.short}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">{fact.detail}</p>
                  <div className="bg-rose-50 rounded-xl p-3 mb-2 border border-rose-100">
                    <p className="text-xs font-semibold text-rose-600 mb-0.5">Credit impact</p>
                    <p className="text-xs text-rose-700">{fact.creditEffect}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                    <p className="text-xs font-semibold text-emerald-600 mb-0.5">NeuroScore fix</p>
                    <p className="text-xs text-emerald-700">{fact.fix}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
