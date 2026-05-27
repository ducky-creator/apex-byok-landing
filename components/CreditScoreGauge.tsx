"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
  score: number;
  max?: number;
  min?: number;
  size?: number;
  label?: string;
  showLabel?: boolean;
  animated?: boolean;
  change?: number;
}

function getScoreColor(score: number, max: number, min: number): string {
  const pct = (score - min) / (max - min);
  if (pct < 0.35) return "#F59E0B"; // amber — never red for psychological safety
  if (pct < 0.55) return "#EAB308"; // yellow
  if (pct < 0.70) return "#84CC16"; // lime
  if (pct < 0.85) return "#10B981"; // emerald
  return "#4F46E5"; // indigo — excellent
}

function getScoreLabel(score: number, max: number, min: number): string {
  const pct = (score - min) / (max - min);
  if (pct < 0.35) return "Needs Work";
  if (pct < 0.55) return "Fair";
  if (pct < 0.70) return "Good";
  if (pct < 0.85) return "Very Good";
  return "Excellent";
}

export default function CreditScoreGauge({
  score,
  max = 900,
  min = 300,
  size = 200,
  label = "CIBIL",
  showLabel = true,
  animated = true,
  change,
}: Props) {
  const [displayScore, setDisplayScore] = useState(animated ? min : score);
  const [arcLength, setArcLength] = useState(0);
  const animRef = useRef<number | null>(null);

  const radius = (size / 2) * 0.75;
  const cx = size / 2;
  const cy = size / 2;
  const strokeWidth = size * 0.065;

  // Arc spans 240 degrees (from 150° to 30°, going clockwise through 270°)
  const startAngle = 150;
  const endAngle = 30;
  const totalAngle = 240;
  const circumference = (totalAngle / 360) * 2 * Math.PI * radius;

  function toRad(deg: number) {
    return (deg * Math.PI) / 180;
  }

  function polarToCartesian(angle: number, r: number) {
    return {
      x: cx + r * Math.cos(toRad(angle)),
      y: cy + r * Math.sin(toRad(angle)),
    };
  }

  const startPt = polarToCartesian(startAngle, radius);
  const endPt = polarToCartesian(endAngle, radius);

  const bgPath = `M ${startPt.x} ${startPt.y} A ${radius} ${radius} 0 1 1 ${endPt.x} ${endPt.y}`;

  function scoreToDash(s: number) {
    const pct = (s - min) / (max - min);
    return circumference - pct * circumference;
  }

  useEffect(() => {
    if (!animated) {
      setDisplayScore(score);
      setArcLength(scoreToDash(score));
      return;
    }

    const startScore = min;
    const duration = 1400;
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startScore + (score - startScore) * eased);
      setDisplayScore(current);
      setArcLength(scoreToDash(current));
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      }
    }

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [score, animated]);

  const color = getScoreColor(score, max, min);
  const scoreLabel = getScoreLabel(score, max, min);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="drop-shadow-sm">
          {/* Background arc */}
          <path
            d={bgPath}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Score arc */}
          <path
            d={bgPath}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={arcLength}
            style={{ transition: animated ? "none" : undefined }}
          />
          {/* Glow effect */}
          <path
            d={bgPath}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth * 0.4}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={arcLength}
            opacity={0.3}
            style={{ filter: `blur(${strokeWidth * 0.5}px)` }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {showLabel && (
            <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-0.5">
              {label}
            </span>
          )}
          <span
            className="font-bold tabular-nums leading-none"
            style={{
              fontSize: size * 0.2,
              color: color,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {displayScore}
          </span>
          <span className="text-xs font-semibold text-slate-500 mt-1">
            {scoreLabel}
          </span>
          {change !== undefined && (
            <span
              className={`text-xs font-semibold mt-0.5 ${
                change >= 0 ? "text-emerald-600" : "text-rose-500"
              }`}
            >
              {change >= 0 ? "▲" : "▼"} {Math.abs(change)} pts
            </span>
          )}
        </div>
      </div>

      {/* Score range labels */}
      <div className="flex items-center gap-16 -mt-2">
        <span className="text-xs text-slate-400 font-medium">{min}</span>
        <span className="text-xs text-slate-400 font-medium">{max}</span>
      </div>
    </div>
  );
}
