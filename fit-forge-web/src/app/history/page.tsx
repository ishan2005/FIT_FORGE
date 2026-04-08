"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Dumbbell, Flame, ChevronDown, ChevronRight, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";

const workoutHistory = [
  {
    id: "w1",
    date: "Today",
    fullDate: "Apr 3, 2026",
    name: "Upper Power",
    duration: "52 min",
    muscleGroups: ["Chest", "Triceps", "Shoulders"],
    totalVolume: "8,240 kg",
    formScore: 94,
    calories: 380,
    exercises: [
      { name: "Bench Press", sets: "4×8", weight: "70 kg", rpe: 8 },
      { name: "OHP", sets: "3×10", weight: "40 kg", rpe: 7 },
      { name: "Incline DB Press", sets: "4×10", weight: "24 kg", rpe: 8 },
      { name: "Tricep Pushdowns", sets: "3×12", weight: "25 kg", rpe: 6 },
      { name: "Lateral Raises", sets: "4×15", weight: "10 kg", rpe: 7 },
    ],
  },
  {
    id: "w2",
    date: "Yesterday",
    fullDate: "Apr 2, 2026",
    name: "Lower Power",
    duration: "58 min",
    muscleGroups: ["Quads", "Hamstrings", "Glutes"],
    totalVolume: "12,450 kg",
    formScore: 91,
    calories: 420,
    exercises: [
      { name: "Barbell Squat", sets: "5×5", weight: "95 kg", rpe: 9 },
      { name: "Romanian Deadlift", sets: "4×8", weight: "80 kg", rpe: 8 },
      { name: "Leg Press", sets: "4×10", weight: "160 kg", rpe: 7 },
      { name: "Walking Lunges", sets: "3×12", weight: "20 kg", rpe: 7 },
      { name: "Calf Raises", sets: "4×15", weight: "60 kg", rpe: 6 },
    ],
  },
  {
    id: "w3",
    date: "2 days ago",
    fullDate: "Apr 1, 2026",
    name: "Pull Hypertrophy",
    duration: "48 min",
    muscleGroups: ["Back", "Biceps"],
    totalVolume: "7,820 kg",
    formScore: 96,
    calories: 340,
    exercises: [
      { name: "Pull-Ups", sets: "4×8", weight: "BW+10", rpe: 8 },
      { name: "Barbell Row", sets: "4×10", weight: "65 kg", rpe: 7 },
      { name: "Lat Pulldown", sets: "3×12", weight: "55 kg", rpe: 7 },
      { name: "Hammer Curls", sets: "3×12", weight: "14 kg", rpe: 6 },
      { name: "Face Pulls", sets: "3×15", weight: "20 kg", rpe: 5 },
    ],
  },
  {
    id: "w4",
    date: "4 days ago",
    fullDate: "Mar 30, 2026",
    name: "Push Hypertrophy",
    duration: "45 min",
    muscleGroups: ["Chest", "Shoulders", "Triceps"],
    totalVolume: "6,950 kg",
    formScore: 92,
    calories: 310,
    exercises: [
      { name: "Incline DB Press", sets: "4×10", weight: "26 kg", rpe: 8 },
      { name: "Chest Dips", sets: "3×10", weight: "BW", rpe: 7 },
      { name: "Arnold Press", sets: "4×10", weight: "18 kg", rpe: 7 },
      { name: "Cable Flyes", sets: "3×12", weight: "12 kg", rpe: 6 },
      { name: "Skull Crushers", sets: "3×12", weight: "25 kg", rpe: 7 },
    ],
  },
  {
    id: "w5",
    date: "5 days ago",
    fullDate: "Mar 29, 2026",
    name: "Legs & Core",
    duration: "55 min",
    muscleGroups: ["Quads", "Core", "Calves"],
    totalVolume: "10,200 kg",
    formScore: 88,
    calories: 450,
    exercises: [
      { name: "Front Squat", sets: "4×6", weight: "75 kg", rpe: 9 },
      { name: "Bulgarian Split Squat", sets: "3×10", weight: "22 kg", rpe: 8 },
      { name: "Leg Press", sets: "4×12", weight: "140 kg", rpe: 7 },
      { name: "Hanging Leg Raise", sets: "3×12", weight: "BW", rpe: 7 },
      { name: "Plank Hold", sets: "3×60s", weight: "BW", rpe: 6 },
    ],
  },
];

export default function HistoryPage() {
  const [expandedId, setExpandedId] = useState<string | null>("w1");

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-3xl font-bold text-white">Workout History</h1>
          <p className="text-white/50 text-sm mt-1">Your training log • {workoutHistory.length} sessions</p>
        </motion.div>

        {/* Summary Stats */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <Card className="bg-white/[0.03] border-white/[0.08] p-3 text-center">
              <Flame className="w-4 h-4 text-orange-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">1,900</p>
              <p className="text-[10px] text-white/40 uppercase">Calories</p>
            </Card>
            <Card className="bg-white/[0.03] border-white/[0.08] p-3 text-center">
              <Clock className="w-4 h-4 text-violet-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">4.3 hrs</p>
              <p className="text-[10px] text-white/40 uppercase">Total Time</p>
            </Card>
            <Card className="bg-white/[0.03] border-white/[0.08] p-3 text-center">
              <Dumbbell className="w-4 h-4 text-fuchsia-400 mx-auto mb-1" />
              <p className="text-lg font-bold text-white">45,660</p>
              <p className="text-[10px] text-white/40 uppercase">Volume (kg)</p>
            </Card>
          </div>
        </motion.div>

        {/* Workout Timeline */}
        <div className="space-y-3">
          {workoutHistory.map((workout, i) => {
            const isExpanded = expandedId === workout.id;
            return (
              <motion.div
                key={workout.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
              >
                <Card className="bg-white/[0.03] border-white/[0.08] overflow-hidden">
                  {/* Card header */}
                  <button
                    className="w-full p-4 text-left hover:bg-white/[0.02] transition-colors"
                    onClick={() => setExpandedId(isExpanded ? null : workout.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 flex items-center justify-center shrink-0">
                          <Dumbbell className="w-5 h-5 text-fuchsia-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white text-sm">{workout.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-white/40">{workout.date}</span>
                            <span className="text-white/20">•</span>
                            <span className="text-xs text-white/40">{workout.duration}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {workout.muscleGroups.map((g) => (
                              <span key={g} className="text-[10px] bg-white/5 text-white/50 px-2 py-0.5 rounded-full">
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right hidden sm:block">
                          <p className="text-sm font-bold text-white">{workout.totalVolume}</p>
                          <p className="text-xs text-emerald-400">{workout.formScore}% form</p>
                        </div>
                        <ChevronDown className={`w-4 h-4 text-white/30 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </div>
                    </div>
                  </button>

                  {/* Expanded exercises */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-white/5"
                    >
                      <div className="p-4 pt-3">
                        <div className="grid grid-cols-3 gap-3 mb-4">
                          <div className="bg-black/30 rounded-lg p-2.5 text-center">
                            <p className="text-xs text-white/40">Volume</p>
                            <p className="text-sm font-semibold text-white">{workout.totalVolume}</p>
                          </div>
                          <div className="bg-black/30 rounded-lg p-2.5 text-center">
                            <p className="text-xs text-white/40">Calories</p>
                            <p className="text-sm font-semibold text-white">{workout.calories}</p>
                          </div>
                          <div className="bg-black/30 rounded-lg p-2.5 text-center">
                            <p className="text-xs text-white/40">Form</p>
                            <p className="text-sm font-semibold text-emerald-400">{workout.formScore}%</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {workout.exercises.map((ex, j) => (
                            <div key={j} className="flex items-center justify-between py-2 px-3 rounded-lg bg-black/20">
                              <div className="flex items-center gap-2">
                                <span className="text-white/20 text-xs w-4">{j + 1}</span>
                                <span className="text-sm text-white/80">{ex.name}</span>
                              </div>
                              <div className="flex items-center gap-4 text-xs">
                                <span className="text-white/50">{ex.sets}</span>
                                <span className="text-white/50">{ex.weight}</span>
                                <span className="text-fuchsia-400/70 font-medium">RPE {ex.rpe}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
