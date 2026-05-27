"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import CreditScoreGauge from "@/components/CreditScoreGauge";
import { scores, scoreHistory, scoreFactors } from "@/lib/mockData";

type BureauKey = "cibil" | "crif" | "experian";

function HistoryChart({ activeKey }: { activeKey: BureauKey }) {
  const data = scoreHistory.map((d) => ({ month: d.month, score: d[activeKey] }));
  const minVal = Math.min(...data.map((d) => d.score)) - 20;
  const maxVal = Math.max(...data.map((d) => d.score)) + 20;
  const w = 500;
  const h = 160;
  const pad = { left: 40, right: 20, top: 20, bottom: 30 };
  const chartW = w - pad.left - pad.right;
  const chartH = h - pad.top - pad.bottom;

  const pts = data.map((d, i) => ({
    x: pad.left + (i / (data.length - 1)) * chartW,
    y: pad.top + chartH - ((d.score - minVal) / (maxVal - minVal)) * chartH,
    score: d.score,
    month: d.month,
  }));

  const color = scores[activeKey].color;
  const pathD = `M ${pts.map((p) => `${p.x},${p.y}`).join(" L ")}`;
  const fillD = `M ${pts[0].x},${pad.top + chartH} L ${pts.map((p) => `${p.x},${p.y}`).join(" L ")} L ${pts[pts.length - 1].x},${pad.top + chartH} Z`;

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[300px]" style={{ height: 160 }}>
        <defs>
          <linearGradient id={`grad-${activeKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((v) => {
          const y = pad.top + chartH * (1 - v);
          const val = Math.round(minVal + (maxVal - minVal) * v);
          return (
            <g key={v}>
              <line x1={pad.left} y1={y} x2={w - pad.right} y2={y} stroke="#E2E8F0" strokeWidth="1" />
              <text x={pad.left - 4} y={y + 4} textAnchor="end" fontSize="10" fill="#94A3B8">{val}</text>
            </g>
          );
        })}
        {/* Fill */}
        <path d={fillD} fill={`url(#grad-${activeKey})`} />
        {/* Line */}
        <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Points */}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="5" fill={color} stroke="white" strokeWidth="2" />
            <text x={p.x} y={pad.top + chartH + 18} textAnchor="middle" fontSize="11" fill="#64748B" fontWeight="500">
              {p.month}
            </text>
            {i === pts.length - 1 && (
              <text x={p.x} y={p.y - 12} textAnchor="middle" fontSize="11" fill={color} fontWeight="700">
                {p.score}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

const statusBadge: Record<string, string> = {
  excellent: "badge-green",
  good: "badge-brand",
  fair: "badge-amber",
  poor: "badge-red",
};

export default function ScorePage() {
  const [active, setActive] = useState<BureauKey>("cibil");
  const bureau = scores[active];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">My Credit Score</h1>
          <p className="text-slate-500 text-sm">All 3 bureaus, updated weekly</p>
        </div>

        {/* Bureau tabs */}
        <div className="flex gap-2 mb-6 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 w-fit">
          {(Object.keys(scores) as BureauKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === key
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {scores[key].label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Score gauge */}
          <div className="card flex flex-col items-center">
            <CreditScoreGauge
              score={bureau.current}
              change={bureau.change}
              size={200}
              label={bureau.label}
              animated={true}
            />
            <div className="w-full mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Previous score</span>
                <span className="font-semibold">{bureau.previous}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Change</span>
                <span className="font-semibold text-emerald-600">+{bureau.change} pts</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Last updated</span>
                <span className="font-semibold">{bureau.lastUpdated}</span>
              </div>
            </div>
          </div>

          {/* Score range context */}
          <div className="lg:col-span-2 card">
            <h3 className="font-semibold text-slate-900 mb-4">Score History — 6 Months</h3>
            <HistoryChart activeKey={active} />
            <div className="grid grid-cols-3 gap-3 mt-5">
              {[
                { label: "6-Month Change", value: `+${bureau.current - scoreHistory[0][active]}`, color: "text-emerald-600" },
                { label: "Highest Ever", value: bureau.current.toString(), color: "text-brand-600" },
                { label: "Goal (750+)", value: `${Math.max(0, 750 - bureau.current)} pts away`, color: "text-slate-700" },
              ].map((stat) => (
                <div key={stat.label} className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score factors */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">What&apos;s Affecting Your Score</h2>
              <p className="text-sm text-slate-500">5 factors with neuroscience context</p>
            </div>
          </div>
          <div className="space-y-5">
            {scoreFactors.map((factor) => (
              <div key={factor.id} className="border border-slate-100 rounded-2xl p-5 hover:border-brand-200 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{factor.icon}</span>
                    <div>
                      <h4 className="font-semibold text-slate-900 text-sm">{factor.label}</h4>
                      <p className="text-xs text-slate-400">Weight: {factor.weight} of score</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={statusBadge[factor.status]}>{factor.status}</span>
                    <span className="text-lg font-bold text-slate-800 tabular-nums">{factor.value}%</span>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${factor.value}%`,
                      backgroundColor: { excellent: "#10B981", good: "#4F46E5", fair: "#F59E0B", poor: "#EF4444" }[factor.status],
                    }}
                  />
                </div>
                <p className="text-sm text-slate-600 mb-3">{factor.insight}</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                    <span className="text-emerald-500 shrink-0">💡</span>
                    <p className="text-xs text-emerald-800">{factor.tip}</p>
                  </div>
                  <div className="flex items-start gap-2 bg-brand-50 rounded-xl p-3 border border-brand-100">
                    <span className="shrink-0">🧠</span>
                    <p className="text-xs text-brand-800">{factor.neuroTip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
