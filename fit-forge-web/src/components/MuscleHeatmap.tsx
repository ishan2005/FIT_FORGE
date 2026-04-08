"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface MuscleState {
  id: string;
  label: string;
  recovery: number; // 0-100 (0=fatigued, 100=fresh)
}

const defaultMuscleStates: MuscleState[] = [
  { id: "chest", label: "Chest", recovery: 45 },
  { id: "shoulders", label: "Shoulders", recovery: 80 },
  { id: "biceps", label: "Biceps", recovery: 90 },
  { id: "triceps", label: "Triceps", recovery: 65 },
  { id: "forearms", label: "Forearms", recovery: 95 },
  { id: "abs", label: "Core", recovery: 70 },
  { id: "quads", label: "Quads", recovery: 30 },
  { id: "hamstrings", label: "Hamstrings", recovery: 55 },
  { id: "calves", label: "Calves", recovery: 85 },
  { id: "upper-back", label: "Upper Back", recovery: 60 },
  { id: "lats", label: "Lats", recovery: 40 },
  { id: "lower-back", label: "Lower Back", recovery: 75 },
  { id: "glutes", label: "Glutes", recovery: 35 },
  { id: "traps", label: "Traps", recovery: 88 },
];

function getRecoveryColor(recovery: number): string {
  if (recovery >= 80) return "#22c55e"; // green - fresh
  if (recovery >= 60) return "#84cc16"; // lime
  if (recovery >= 40) return "#eab308"; // yellow
  if (recovery >= 20) return "#f97316"; // orange
  return "#ef4444"; // red - fatigued
}

function getRecoveryLabel(recovery: number): string {
  if (recovery >= 80) return "Fresh";
  if (recovery >= 60) return "Recovered";
  if (recovery >= 40) return "Moderate";
  if (recovery >= 20) return "Fatigued";
  return "Very Fatigued";
}

interface Props {
  muscleStates?: MuscleState[];
  compact?: boolean;
}

export default function MuscleHeatmap({ muscleStates = defaultMuscleStates, compact = false }: Props) {
  const [hoveredMuscle, setHoveredMuscle] = useState<MuscleState | null>(null);

  const getMuscleRecovery = (id: string) =>
    muscleStates.find((m) => m.id === id)?.recovery ?? 100;

  const getMuscleColor = (id: string) =>
    getRecoveryColor(getMuscleRecovery(id));

  return (
    <div className={`relative flex ${compact ? 'gap-3' : 'gap-6'} items-start justify-center`}>
      {/* SVG Body Front */}
      <div className="relative">
        <svg
          viewBox="0 0 200 420"
          className={compact ? "w-32" : "w-44"}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Head */}
          <circle cx="100" cy="30" r="22" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          {/* Neck */}
          <rect x="90" y="52" width="20" height="15" rx="4" fill="#1a1a2e" stroke="#333" strokeWidth="1" />

          {/* Traps */}
          <path
            d="M80 67 Q60 75 55 85 L80 80 Z"
            fill={getMuscleColor("traps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "traps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <path
            d="M120 67 Q140 75 145 85 L120 80 Z"
            fill={getMuscleColor("traps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "traps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Shoulders / Deltoids */}
          <ellipse
            cx="55" cy="95" rx="18" ry="14"
            fill={getMuscleColor("shoulders")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "shoulders")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="145" cy="95" rx="18" ry="14"
            fill={getMuscleColor("shoulders")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "shoulders")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Chest */}
          <path
            d="M68 85 Q100 80 132 85 Q135 110 100 115 Q65 110 68 85 Z"
            fill={getMuscleColor("chest")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "chest")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Biceps */}
          <ellipse
            cx="42" cy="135" rx="10" ry="22"
            fill={getMuscleColor("biceps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "biceps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="158" cy="135" rx="10" ry="22"
            fill={getMuscleColor("biceps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "biceps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Forearms */}
          <ellipse
            cx="38" cy="175" rx="8" ry="20"
            fill={getMuscleColor("forearms")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "forearms")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="162" cy="175" rx="8" ry="20"
            fill={getMuscleColor("forearms")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "forearms")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Abs / Core */}
          <path
            d="M78 115 Q100 112 122 115 L120 195 Q100 200 80 195 Z"
            fill={getMuscleColor("abs")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "abs")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          {/* Ab line details */}
          <line x1="100" y1="120" x2="100" y2="190" stroke="#000" strokeWidth="0.5" opacity="0.3" />
          <line x1="82" y1="135" x2="118" y2="135" stroke="#000" strokeWidth="0.5" opacity="0.3" />
          <line x1="82" y1="155" x2="118" y2="155" stroke="#000" strokeWidth="0.5" opacity="0.3" />
          <line x1="82" y1="175" x2="118" y2="175" stroke="#000" strokeWidth="0.5" opacity="0.3" />

          {/* Quads */}
          <path
            d="M75 205 Q72 260 68 310 Q82 315 90 310 Q88 260 87 205 Z"
            fill={getMuscleColor("quads")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "quads")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <path
            d="M113 205 Q112 260 110 310 Q118 315 132 310 Q128 260 125 205 Z"
            fill={getMuscleColor("quads")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "quads")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Calves */}
          <ellipse
            cx="78" cy="350" rx="10" ry="28"
            fill={getMuscleColor("calves")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "calves")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="122" cy="350" rx="10" ry="28"
            fill={getMuscleColor("calves")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "calves")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Feet */}
          <ellipse cx="78" cy="395" rx="12" ry="6" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          <ellipse cx="122" cy="395" rx="12" ry="6" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          {/* Hands */}
          <ellipse cx="35" cy="200" rx="7" ry="9" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          <ellipse cx="165" cy="200" rx="7" ry="9" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
        </svg>
        {!compact && <p className="text-center text-xs text-white/40 mt-2">Front</p>}
      </div>

      {/* SVG Body Back */}
      <div className="relative">
        <svg
          viewBox="0 0 200 420"
          className={compact ? "w-32" : "w-44"}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Head */}
          <circle cx="100" cy="30" r="22" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          {/* Neck */}
          <rect x="90" y="52" width="20" height="15" rx="4" fill="#1a1a2e" stroke="#333" strokeWidth="1" />

          {/* Traps (back view) */}
          <path
            d="M80 67 Q60 75 55 85 L80 80 Z"
            fill={getMuscleColor("traps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "traps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <path
            d="M120 67 Q140 75 145 85 L120 80 Z"
            fill={getMuscleColor("traps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "traps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Shoulders (back) */}
          <ellipse
            cx="55" cy="95" rx="18" ry="14"
            fill={getMuscleColor("shoulders")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "shoulders")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="145" cy="95" rx="18" ry="14"
            fill={getMuscleColor("shoulders")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "shoulders")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Upper Back */}
          <path
            d="M68 85 Q100 80 132 85 Q130 115 100 118 Q70 115 68 85 Z"
            fill={getMuscleColor("upper-back")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "upper-back")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Triceps */}
          <ellipse
            cx="42" cy="135" rx="10" ry="22"
            fill={getMuscleColor("triceps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "triceps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="158" cy="135" rx="10" ry="22"
            fill={getMuscleColor("triceps")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "triceps")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Forearms (back) */}
          <ellipse
            cx="38" cy="175" rx="8" ry="20"
            fill={getMuscleColor("forearms")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "forearms")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="162" cy="175" rx="8" ry="20"
            fill={getMuscleColor("forearms")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "forearms")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Lats */}
          <path
            d="M70 115 Q65 145 68 170 Q85 175 100 170 Q100 145 95 118 Z"
            fill={getMuscleColor("lats")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "lats")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <path
            d="M130 115 Q135 145 132 170 Q115 175 100 170 Q100 145 105 118 Z"
            fill={getMuscleColor("lats")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "lats")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Lower Back */}
          <path
            d="M78 170 Q100 175 122 170 L120 205 Q100 210 80 205 Z"
            fill={getMuscleColor("lower-back")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "lower-back")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Glutes */}
          <ellipse
            cx="88" cy="220" rx="16" ry="18"
            fill={getMuscleColor("glutes")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "glutes")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="112" cy="220" rx="16" ry="18"
            fill={getMuscleColor("glutes")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "glutes")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Hamstrings */}
          <path
            d="M72 240 Q70 280 68 310 Q80 315 88 310 Q86 275 85 240 Z"
            fill={getMuscleColor("hamstrings")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "hamstrings")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <path
            d="M115 240 Q114 275 112 310 Q120 315 132 310 Q128 280 128 240 Z"
            fill={getMuscleColor("hamstrings")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "hamstrings")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Calves (back) */}
          <ellipse
            cx="78" cy="350" rx="10" ry="28"
            fill={getMuscleColor("calves")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "calves")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />
          <ellipse
            cx="122" cy="350" rx="10" ry="28"
            fill={getMuscleColor("calves")}
            opacity="0.8"
            onMouseEnter={() => setHoveredMuscle(muscleStates.find(m => m.id === "calves")!)}
            onMouseLeave={() => setHoveredMuscle(null)}
            className="cursor-pointer transition-opacity hover:opacity-100"
          />

          {/* Feet / Hands */}
          <ellipse cx="78" cy="395" rx="12" ry="6" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          <ellipse cx="122" cy="395" rx="12" ry="6" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          <ellipse cx="35" cy="200" rx="7" ry="9" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
          <ellipse cx="165" cy="200" rx="7" ry="9" fill="#1a1a2e" stroke="#333" strokeWidth="1" />
        </svg>
        {!compact && <p className="text-center text-xs text-white/40 mt-2">Back</p>}
      </div>

      {/* Hover tooltip */}
      {hoveredMuscle && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-0 right-0 bg-zinc-900/95 backdrop-blur border border-white/10 rounded-xl p-3 shadow-2xl min-w-[160px] z-30"
        >
          <p className="text-sm font-semibold text-white">{hoveredMuscle.label}</p>
          <div className="flex items-center gap-2 mt-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: getRecoveryColor(hoveredMuscle.recovery) }}
            />
            <span className="text-xs text-white/70">
              {getRecoveryLabel(hoveredMuscle.recovery)} — {hoveredMuscle.recovery}%
            </span>
          </div>
          <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: getRecoveryColor(hoveredMuscle.recovery) }}
              initial={{ width: 0 }}
              animate={{ width: `${hoveredMuscle.recovery}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>
      )}

      {/* Legend */}
      {!compact && (
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 text-[10px] text-white/50">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500" />Fatigued</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500" />Moderate</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" />Fresh</span>
        </div>
      )}
    </div>
  );
}
