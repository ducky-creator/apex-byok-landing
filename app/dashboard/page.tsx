"use client";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import CreditScoreGauge from "@/components/CreditScoreGauge";
import {
  userProfile,
  scores,
  scoreFactors,
  todayNudge,
  actionPlan,
  dailyHabits,
  scoreHistory,
} from "@/lib/mockData";

function MiniChart() {
  const data = scoreHistory.map((d) => d.cibil);
  const min = Math.min(...data) - 5;
  const max = Math.max(...data) + 5;
  const w = 200;
  const h = 60;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min)) * h;
    return `${x},${y}`;
  });
  const pathD = `M ${points.join(" L ")}`;
  const fillD = `M ${points[0]} L ${points.join(" L ")} L ${w},${h} L 0,${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-12" preserveAspectRatio="none">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#4F46E5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fillD} fill="url(#chartGrad)" />
      <path d={pathD} fill="none" stroke="#4F46E5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((v, i) => {
        const x = (i / (data.length - 1)) * w;
        const y = h - ((v - min) / (max - min)) * h;
        return i === data.length - 1 ? (
          <circle key={i} cx={x} cy={y} r="4" fill="#4F46E5" stroke="white" strokeWidth="2" />
        ) : null;
      })}
    </svg>
  );
}

const factorColors: Record<string, string> = {
  excellent: "#10B981",
  good: "#4F46E5",
  fair: "#F59E0B",
  poor: "#EF4444",
};

export default function DashboardPage() {
  const completedHabits = dailyHabits.filter((h) => h.completed).length;
  const pendingActions = actionPlan.filter((a) => !a.done).length;
  const xpPct = (userProfile.xp / userProfile.nextLevelXp) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm text-slate-500 mb-1">Good morning ☀️</p>
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back, {userProfile.name.split(" ")[0]}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-slate-500">Level {userProfile.level}</p>
              <div className="w-28 h-1.5 bg-slate-200 rounded-full mt-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-calm-500"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {userProfile.xp} / {userProfile.nextLevelXp} XP
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-calm-500 flex items-center justify-center text-white font-bold shadow-sm">
              {userProfile.avatar}
            </div>
          </div>
        </div>

        {/* Score cards row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          {Object.values(scores).map((bureau) => (
            <Link href="/score" key={bureau.label}>
              <div className="card-hover group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-semibold text-slate-500">{bureau.label} Score</span>
                  <span className="badge-green text-[11px]">
                    ▲ +{bureau.change} pts
                  </span>
                </div>
                <div className="flex items-end gap-4">
                  <span
                    className="text-5xl font-bold tabular-nums"
                    style={{ color: bureau.color }}
                  >
                    {bureau.current}
                  </span>
                  <div className="flex-1 mb-1">
                    <MiniChart />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-50">
                  <span className="text-xs text-slate-400">Updated {bureau.lastUpdated}</span>
                  <span className="text-xs font-semibold text-brand-600 group-hover:underline">
                    Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left col: big gauge + factors */}
          <div className="lg:col-span-2 space-y-6">
            {/* Main CIBIL gauge */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Credit Score Overview</h2>
                  <p className="text-sm text-slate-500">Primary bureau: CIBIL</p>
                </div>
                <Link href="/score" className="btn-ghost text-sm">View details →</Link>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <CreditScoreGauge
                  score={scores.cibil.current}
                  change={scores.cibil.change}
                  size={180}
                  animated={true}
                />
                <div className="flex-1 w-full">
                  <div className="grid grid-cols-3 gap-4 mb-5 text-center">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs text-slate-500 mb-1">6-Month Change</p>
                      <p className="text-xl font-bold text-emerald-500">+{scores.cibil.current - scoreHistory[0].cibil}</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs text-slate-500 mb-1">Score Range</p>
                      <p className="text-xl font-bold text-slate-700">300–900</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs text-slate-500 mb-1">To 800</p>
                      <p className="text-xl font-bold text-brand-600">{800 - scores.cibil.current} pts</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {scoreFactors.slice(0, 3).map((f) => (
                      <div key={f.id} className="flex items-center gap-3">
                        <span className="text-xs text-slate-600 w-32 shrink-0">{f.label}</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${f.value}%`,
                              backgroundColor: factorColors[f.status],
                            }}
                          />
                        </div>
                        <span
                          className="text-xs font-semibold w-8 text-right"
                          style={{ color: factorColors[f.status] }}
                        >
                          {f.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action plan */}
            <div className="card">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Action Plan</h2>
                  <p className="text-sm text-slate-500">{pendingActions} actions remaining</p>
                </div>
                <span className="badge-brand">{actionPlan.filter(a=>a.done).length}/{actionPlan.length} done</span>
              </div>
              <div className="space-y-3">
                {actionPlan.slice(0, 3).map((action) => (
                  <div
                    key={action.id}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                      action.done
                        ? "bg-slate-50 border-slate-100 opacity-60"
                        : action.priority === "high"
                        ? "bg-brand-50 border-brand-100"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 shrink-0 mt-0.5 flex items-center justify-center ${
                      action.done ? "bg-emerald-500 border-emerald-500" : "border-slate-300"
                    }`}>
                      {action.done && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${action.done ? "line-through text-slate-400" : "text-slate-800"}`}>
                        {action.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{action.reason}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-semibold text-emerald-600">{action.impact}</p>
                      <p className="text-xs text-slate-400">{action.effort}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right col: nudge, streak, habits */}
          <div className="space-y-5">
            {/* Today's nudge */}
            <div className="card bg-gradient-to-br from-brand-50 to-calm-50 border-brand-100">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl">{todayNudge.emoji}</span>
                <div>
                  <span className="badge-brand text-[10px] mb-1">{todayNudge.category}</span>
                  <h3 className="font-semibold text-slate-900 text-sm">{todayNudge.title}</h3>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{todayNudge.body}</p>
              <div className="bg-white/70 rounded-xl p-3 mb-4 border border-white/80">
                <p className="text-xs text-slate-500 italic">🔬 {todayNudge.science}</p>
              </div>
              <button className="w-full btn-primary text-sm py-2.5">
                {todayNudge.action}
              </button>
            </div>

            {/* Streak & XP */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-900">Daily Streak</h3>
                <Link href="/habits" className="text-xs text-brand-600 hover:underline">View habits →</Link>
              </div>
              <div className="flex items-center gap-4 mb-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <span className="text-4xl animate-bounce-slow">🔥</span>
                <div>
                  <p className="text-3xl font-bold text-amber-600 tabular-nums">{userProfile.streakDays}</p>
                  <p className="text-sm text-amber-700 font-medium">day streak</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-sm font-semibold text-amber-700">{userProfile.xp} XP</p>
                  <p className="text-xs text-amber-500">Level {userProfile.level}</p>
                </div>
              </div>
              {/* Mini habit list */}
              <div className="space-y-2">
                {dailyHabits.slice(0, 3).map((h) => (
                  <div key={h.id} className="flex items-center gap-2 text-sm">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                      h.completed ? "bg-emerald-100" : "bg-slate-100"
                    }`}>
                      {h.completed ? (
                        <svg className="w-2.5 h-2.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full border border-slate-300" />
                      )}
                    </div>
                    <span className={`text-xs ${h.completed ? "text-slate-400 line-through" : "text-slate-700"}`}>
                      {h.title}
                    </span>
                    <span className="ml-auto text-xs text-brand-500 font-semibold shrink-0">+{h.xp} XP</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
                  <span>{completedHabits}/{dailyHabits.length} done today</span>
                  <span>{Math.round((completedHabits / dailyHabits.length) * 100)}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 transition-all duration-700"
                    style={{ width: `${(completedHabits / dailyHabits.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quick links */}
            <div className="grid grid-cols-2 gap-3">
              <Link href="/insights" className="card-hover p-4">
                <div className="text-2xl mb-2">🧠</div>
                <p className="text-xs font-semibold text-slate-700">Insights</p>
                <p className="text-xs text-slate-400 mt-0.5">3 biases found</p>
              </Link>
              <Link href="/score" className="card-hover p-4">
                <div className="text-2xl mb-2">📈</div>
                <p className="text-xs font-semibold text-slate-700">Score History</p>
                <p className="text-xs text-slate-400 mt-0.5">+44 pts in 6mo</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
