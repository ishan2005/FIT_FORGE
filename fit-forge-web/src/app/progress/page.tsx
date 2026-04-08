"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Award, Calendar, BarChart3, Target, Flame, ChevronDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip,
  LineChart, Line, AreaChart, Area,
} from "recharts";

const strengthData = [
  { week: "W1", bench: 60, squat: 80, deadlift: 100 },
  { week: "W2", bench: 62, squat: 85, deadlift: 105 },
  { week: "W3", bench: 65, squat: 85, deadlift: 110 },
  { week: "W4", bench: 67, squat: 90, deadlift: 112 },
  { week: "W5", bench: 70, squat: 92, deadlift: 115 },
  { week: "W6", bench: 70, squat: 95, deadlift: 120 },
  { week: "W7", bench: 72, squat: 97, deadlift: 122 },
  { week: "W8", bench: 75, squat: 100, deadlift: 125 },
];

const volumeData = [
  { group: "Chest", volume: 18, target: 20 },
  { group: "Back", volume: 22, target: 20 },
  { group: "Shoulders", volume: 15, target: 16 },
  { group: "Arms", volume: 12, target: 14 },
  { group: "Legs", volume: 20, target: 22 },
  { group: "Core", volume: 10, target: 12 },
];

const frequencyData = [
  { day: "Mon", workouts: 1 }, { day: "Tue", workouts: 1 },
  { day: "Wed", workouts: 0 }, { day: "Thu", workouts: 1 },
  { day: "Fri", workouts: 1 }, { day: "Sat", workouts: 0 },
  { day: "Sun", workouts: 0 },
];

const personalRecords = [
  { exercise: "Bench Press", weight: "75 kg", date: "Mar 28", improvement: "+2.5 kg" },
  { exercise: "Back Squat", weight: "100 kg", date: "Mar 25", improvement: "+5 kg" },
  { exercise: "Deadlift", weight: "125 kg", date: "Mar 30", improvement: "+5 kg" },
  { exercise: "Overhead Press", weight: "50 kg", date: "Mar 22", improvement: "+2.5 kg" },
  { exercise: "Barbell Row", weight: "70 kg", date: "Mar 27", improvement: "+5 kg" },
];

const bodyWeightData = [
  { week: "W1", weight: 78 }, { week: "W2", weight: 77.5 },
  { week: "W3", weight: 77.2 }, { week: "W4", weight: 77 },
  { week: "W5", weight: 76.5 }, { week: "W6", weight: 76.8 },
  { week: "W7", weight: 76.2 }, { week: "W8", weight: 76 },
];

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState("8 Weeks");

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Progress</h1>
              <p className="text-white/50 text-sm mt-1">Your strength journey, visualized</p>
            </div>
            <button className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white/70 hover:bg-white/10 transition-colors">
              {timeRange} <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Strength Trends */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-fuchsia-400" />
                <h3 className="font-semibold text-white text-sm">Estimated 1RM Trends</h3>
              </div>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={strengthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="week" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} unit="kg" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }}
                      labelStyle={{ color: "#fff" }}
                    />
                    <Line type="monotone" dataKey="bench" stroke="#d946ef" strokeWidth={2} dot={{ fill: "#d946ef", r: 3 }} name="Bench" />
                    <Line type="monotone" dataKey="squat" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: "#8b5cf6", r: 3 }} name="Squat" />
                    <Line type="monotone" dataKey="deadlift" stroke="#6366f1" strokeWidth={2} dot={{ fill: "#6366f1", r: 3 }} name="Deadlift" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-3">
                <span className="flex items-center gap-1.5 text-xs text-white/50"><span className="w-2.5 h-0.5 bg-fuchsia-500 rounded" />Bench</span>
                <span className="flex items-center gap-1.5 text-xs text-white/50"><span className="w-2.5 h-0.5 bg-violet-500 rounded" />Squat</span>
                <span className="flex items-center gap-1.5 text-xs text-white/50"><span className="w-2.5 h-0.5 bg-indigo-500 rounded" />Deadlift</span>
              </div>
            </Card>
          </motion.div>

          {/* Volume Targets */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-amber-400" />
                <h3 className="font-semibold text-white text-sm">Weekly Volume (Sets per Muscle Group)</h3>
              </div>
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                    <YAxis dataKey="group" type="category" stroke="rgba(255,255,255,0.3)" fontSize={11} width={70} />
                    <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }} />
                    <Bar dataKey="volume" fill="#d946ef" radius={[0, 6, 6, 0]} name="Done" />
                    <Bar dataKey="target" fill="rgba(255,255,255,0.07)" radius={[0, 6, 6, 0]} name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>

          {/* Personal Records */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-amber-400" />
                <h3 className="font-semibold text-white text-sm">Personal Records</h3>
              </div>
              <div className="space-y-3">
                {personalRecords.map((pr, i) => (
                  <motion.div
                    key={pr.exercise}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-600/20 flex items-center justify-center">
                        <Award className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{pr.exercise}</p>
                        <p className="text-xs text-white/40">{pr.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-white">{pr.weight}</p>
                      <p className="text-xs text-emerald-400 font-medium">{pr.improvement}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Workout Frequency */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-violet-400" />
                <h3 className="font-semibold text-white text-sm">This Week</h3>
              </div>
              <div className="flex items-end justify-around gap-2 h-24">
                {frequencyData.map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <div
                      className={`w-full rounded-lg transition-all ${
                        d.workouts > 0
                          ? "bg-gradient-to-t from-fuchsia-600 to-violet-500 shadow-[0_0_10px_rgba(192,38,211,0.3)]"
                          : "bg-white/5"
                      }`}
                      style={{ height: d.workouts > 0 ? "60px" : "20px" }}
                    />
                    <span className="text-[10px] text-white/40 font-medium">{d.day}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-white/40 mt-3">4 workouts this week • 2 rest days remaining</p>
            </Card>
          </motion.div>

          {/* Body Weight */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-4 h-4 text-emerald-400" />
                <h3 className="font-semibold text-white text-sm">Body Weight Trend</h3>
              </div>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={bodyWeightData}>
                    <defs>
                      <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="week" stroke="rgba(255,255,255,0.3)" fontSize={12} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} domain={["auto", "auto"]} unit="kg" />
                    <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }} />
                    <Area type="monotone" dataKey="weight" stroke="#22c55e" strokeWidth={2} fill="url(#weightGradient)" dot={{ fill: "#22c55e", r: 3 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
