"use client";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import { dailyHabits, achievements, userProfile } from "@/lib/mockData";

const categoryColors: Record<string, string> = {
  monitoring: "bg-brand-50 border-brand-200 text-brand-700",
  payments:   "bg-emerald-50 border-emerald-200 text-emerald-700",
  learning:   "bg-violet-50 border-violet-200 text-violet-700",
  behavior:   "bg-amber-50 border-amber-200 text-amber-700",
};

const categoryIcons: Record<string, string> = {
  monitoring: "📊",
  payments:   "💳",
  learning:   "📚",
  behavior:   "🎯",
};

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];
const completionHistory = [true, true, true, true, true, true, false, true, true, true, true, true, true, true, true, false, true, true];

export default function HabitsPage() {
  const [habits, setHabits] = useState(dailyHabits);
  const [xp, setXp] = useState(userProfile.xp);
  const [showAchievement, setShowAchievement] = useState(false);

  const totalXpToday = habits.filter((h) => h.completed).reduce((s, h) => s + h.xp, 0);
  const completedCount = habits.filter((h) => h.completed).length;
  const xpPct = (xp / userProfile.nextLevelXp) * 100;

  function toggleHabit(id: string) {
    const habit = habits.find((h) => h.id === id);
    if (!habit) return;
    const wasCompleted = habit.completed;
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, completed: !h.completed } : h))
    );
    setXp((prev) => (wasCompleted ? prev - habit.xp : prev + habit.xp));
    if (!wasCompleted && completedCount === habits.length - 1) {
      setShowAchievement(true);
      setTimeout(() => setShowAchievement(false), 3000);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />

      {/* Achievement toast */}
      {showAchievement && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-500 text-white px-6 py-3 rounded-2xl shadow-xl font-semibold flex items-center gap-3 animate-bounce-slow">
          <span className="text-2xl">🏆</span>
          All habits complete! +50 bonus XP
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Habit Tracker</h1>
          <p className="text-slate-500 text-sm">
            Dopamine-driven habits that rewire your brain for better credit
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-1">🔥</div>
            <p className="text-3xl font-bold text-amber-500">{userProfile.streakDays}</p>
            <p className="text-xs text-slate-500 mt-0.5">Day streak</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-1">⚡</div>
            <p className="text-3xl font-bold text-brand-600">{xp}</p>
            <p className="text-xs text-slate-500 mt-0.5">Total XP</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-1">✅</div>
            <p className="text-3xl font-bold text-emerald-600">{completedCount}/{habits.length}</p>
            <p className="text-xs text-slate-500 mt-0.5">Done today</p>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-1">🎯</div>
            <p className="text-3xl font-bold text-violet-600">+{totalXpToday}</p>
            <p className="text-xs text-slate-500 mt-0.5">XP today</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: habits + streak calendar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Level progress */}
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold text-slate-900">Level {userProfile.level} — Habit Builder</p>
                  <p className="text-sm text-slate-500">{xp} / {userProfile.nextLevelXp} XP</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400">Next level</p>
                  <p className="text-sm font-semibold text-brand-600">{userProfile.nextLevelXp - xp} XP to go</p>
                </div>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 via-violet-500 to-calm-500 transition-all duration-500"
                  style={{ width: `${Math.min(xpPct, 100)}%` }}
                />
              </div>
            </div>

            {/* Streak calendar */}
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-4">Streak Calendar</h3>
              <div className="mb-3">
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {weekDays.map((d, i) => (
                    <span key={i} className="text-xs font-semibold text-slate-400">{d}</span>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {completionHistory.map((done, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                        done
                          ? "bg-emerald-500 text-white shadow-sm"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {done ? "✓" : "·"}
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-400">
                {completionHistory.filter(Boolean).length} of {completionHistory.length} days completed this period
              </p>
            </div>

            {/* Daily habits */}
            <div className="card">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-slate-900">Today&apos;s Habits</h3>
                <span className="text-xs text-slate-400">
                  {completedCount}/{habits.length} done
                </span>
              </div>
              <div className="space-y-3">
                {habits.map((habit) => (
                  <div
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all select-none ${
                      habit.completed
                        ? "bg-emerald-50 border-emerald-200"
                        : "bg-white border-slate-200 hover:border-brand-300 hover:bg-brand-50"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${
                        habit.completed
                          ? "bg-emerald-500 border-emerald-500"
                          : "border-slate-300"
                      }`}
                    >
                      {habit.completed && (
                        <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </div>
                    <span className="text-xl">{habit.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${habit.completed ? "line-through text-slate-400" : "text-slate-800"}`}>
                        {habit.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{habit.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-xs font-bold text-brand-600">+{habit.xp} XP</p>
                      <div className={`text-xs mt-0.5 px-2 py-0.5 rounded-full border ${categoryColors[habit.category]}`}>
                        {categoryIcons[habit.category]} {habit.category}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-4 bg-brand-50 rounded-2xl border border-brand-100">
                <p className="text-xs text-brand-700 leading-relaxed">
                  🧠 <strong>Neuroscience note:</strong> Checking items off a list releases dopamine — the same reward chemical triggered by social media. NeuroScore deliberately uses this mechanism to make credit habits feel as satisfying as scrolling.
                </p>
              </div>
            </div>
          </div>

          {/* Right: achievements */}
          <div className="space-y-5">
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-5">Achievements</h3>
              <div className="grid grid-cols-2 gap-3">
                {achievements.map((a) => (
                  <div
                    key={a.id}
                    className={`rounded-2xl p-3 text-center border-2 transition-all ${
                      a.unlocked
                        ? "bg-amber-50 border-amber-200"
                        : "bg-slate-50 border-slate-100 opacity-50 grayscale"
                    }`}
                  >
                    <div className={`text-2xl mb-1.5 ${!a.unlocked ? "opacity-30" : ""}`}>
                      {a.emoji}
                    </div>
                    <p className={`text-xs font-bold ${a.unlocked ? "text-slate-800" : "text-slate-400"}`}>
                      {a.title}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{a.description}</p>
                    {a.unlocked && a.date && (
                      <p className="text-[10px] text-amber-600 mt-1 font-medium">{a.date}</p>
                    )}
                    {!a.unlocked && (
                      <p className="text-[10px] text-slate-400 mt-1">🔒 Locked</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Why habits work */}
            <div className="card bg-gradient-to-br from-violet-50 to-brand-50 border-violet-100">
              <h4 className="font-semibold text-slate-900 mb-3">Why habits beat willpower</h4>
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong>Willpower depletes</strong> — it&apos;s a finite resource (ego depletion, Baumeister 1998). Relying on it for financial decisions consistently fails.
                </p>
                <p>
                  <strong>Habits are automatic</strong> — they live in the basal ganglia, not the prefrontal cortex. Once formed, they run without cognitive load.
                </p>
                <p>
                  <strong>Streaks create identity</strong> — NeuroScore&apos;s streak system leverages identity-based habit formation (Atomic Habits, Clear 2018): &quot;I am someone who checks their credit daily.&quot;
                </p>
              </div>
            </div>

            {/* Habit tip */}
            <div className="card border-amber-200 bg-amber-50">
              <div className="flex gap-3">
                <span className="text-2xl">💡</span>
                <div>
                  <p className="text-sm font-semibold text-amber-800 mb-1">Pro tip</p>
                  <p className="text-xs text-amber-700 leading-relaxed">
                    Stack your NeuroScore habit onto an existing one: check your score every morning right after brewing your coffee. Habit stacking is 2.3× more effective than standalone reminders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
