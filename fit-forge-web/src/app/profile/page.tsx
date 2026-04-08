"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Target, Dumbbell, Calendar, Bell, ChevronRight, Award, Flame, Shield, Zap, Palette, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { themes } from "@/lib/themes";
import { useTheme } from "@/components/ThemeProvider";

const goals = [
  { id: "hypertrophy", label: "Muscle Building", description: "Maximize muscle growth", icon: <Dumbbell className="w-5 h-5" />, color: "from-fuchsia-500 to-violet-500" },
  { id: "strength", label: "Strength", description: "Build raw power", icon: <Zap className="w-5 h-5" />, color: "from-amber-500 to-orange-500" },
  { id: "endurance", label: "Endurance", description: "Improve stamina", icon: <Flame className="w-5 h-5" />, color: "from-emerald-500 to-teal-500" },
  { id: "general", label: "General Fitness", description: "Stay fit & healthy", icon: <Shield className="w-5 h-5" />, color: "from-blue-500 to-cyan-500" },
];

const equipmentOptions = [
  { id: "full-gym", label: "Full Gym", emoji: "🏋️" },
  { id: "home-gym", label: "Home Gym", emoji: "🏠" },
  { id: "dumbbells", label: "Dumbbells Only", emoji: "💪" },
  { id: "bodyweight", label: "Bodyweight", emoji: "🤸" },
];

const levelOptions = ["Beginner", "Intermediate", "Advanced"];

const milestones = [
  { label: "7 Day Streak", achieved: true, icon: "🔥" },
  { label: "50 Workouts", achieved: true, icon: "💪" },
  { label: "100 Workouts", achieved: false, icon: "🏆" },
  { label: "1000kg Volume Day", achieved: true, icon: "⚡" },
  { label: "30 Day Streak", achieved: false, icon: "🌟" },
  { label: "PR Crusher", achieved: true, icon: "🎯" },
];

export default function ProfilePage() {
  const { theme, setThemeId } = useTheme();
  const c = theme.colors;
  const [selectedGoal, setSelectedGoal] = useState("hypertrophy");
  const [selectedEquipment, setSelectedEquipment] = useState("full-gym");
  const [selectedLevel, setSelectedLevel] = useState("Intermediate");
  const [weeklyFrequency, setWeeklyFrequency] = useState(4);
  const [notifications, setNotifications] = useState({ workoutReminder: true, restDay: true, achievements: true, weeklyReport: false });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white pb-24 font-sans">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <div
            className="w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-4"
            style={{ background: c.gradient, boxShadow: `0 0 40px ${c.glow}` }}
          >
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Hey, Athlete 👋</h1>
          <p className="text-white/40 text-sm mt-1">Crushing it since March 2026</p>
          <div className="flex items-center justify-center gap-6 mt-4 text-center">
            <div>
              <p className="text-lg font-bold text-white">52</p>
              <p className="text-[10px] text-white/40">sessions</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <p className="text-lg font-bold" style={{ color: c.accent }}>12</p>
              <p className="text-[10px] text-white/40">day streak</p>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div>
              <p className="text-lg font-bold text-white">4</p>
              <p className="text-[10px] text-white/40">PRs this month</p>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Theme Palette Picker */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.02 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-1">
                <Palette className="w-4 h-4" style={{ color: c.accent }} />
                <h3 className="font-semibold text-white text-sm">Color Palette</h3>
              </div>
              <p className="text-[11px] text-white/30 mb-4">Pick a vibe that matches your energy</p>
              <div className="grid grid-cols-5 gap-2">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id)}
                    className={`relative group p-2.5 rounded-xl border text-center transition-all ${
                      theme.id === t.id
                        ? "border-white/30 bg-white/[0.06] scale-[1.02]"
                        : "border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12]"
                    }`}
                    title={t.description}
                  >
                    {theme.id === t.id && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white flex items-center justify-center z-10">
                        <Check className="w-2.5 h-2.5 text-black" />
                      </div>
                    )}
                    <div
                      className="w-8 h-8 rounded-full mx-auto mb-1.5 shadow-lg"
                      style={{ background: t.colors.gradient }}
                    />
                    <span className="text-[10px] text-white/50 group-hover:text-white/70 transition-colors">{t.emoji} {t.name}</span>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Fitness Goal */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4" style={{ color: c.accent }} />
                <h3 className="font-semibold text-white text-sm">What&apos;s your goal?</h3>
              </div>
              <p className="text-[11px] text-white/30 mb-4">This shapes your AI-generated plans</p>
              <div className="grid grid-cols-2 gap-2">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedGoal === goal.id
                        ? "border-opacity-40"
                        : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]"
                    }`}
                    style={selectedGoal === goal.id ? { backgroundColor: `color-mix(in srgb, ${c.accent} 10%, transparent)`, borderColor: `color-mix(in srgb, ${c.accent} 40%, transparent)` } : {}}
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${goal.color} bg-opacity-20 flex items-center justify-center mb-2 text-white/80`}>
                      {goal.icon}
                    </div>
                    <p className="text-xs font-semibold text-white">{goal.label}</p>
                    <p className="text-[10px] text-white/40 mt-0.5">{goal.description}</p>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Equipment Profile */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell className="w-4 h-4 text-violet-400" />
                <h3 className="font-semibold text-white text-sm">Equipment Available</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {equipmentOptions.map((eq) => (
                  <button
                    key={eq.id}
                    onClick={() => setSelectedEquipment(eq.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedEquipment === eq.id
                        ? "bg-violet-500/10 border-violet-500/40"
                        : "bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-xl">{eq.emoji}</span>
                    <p className="text-xs font-medium text-white mt-1">{eq.label}</p>
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Experience Level */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <h3 className="font-semibold text-white text-sm mb-4">Experience Level</h3>
              <div className="flex gap-2">
                {levelOptions.map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`flex-1 py-2.5 rounded-xl border text-xs font-medium transition-all ${
                      selectedLevel === level
                        ? "bg-fuchsia-500/15 text-fuchsia-400 border-fuchsia-500/40"
                        : "bg-white/[0.02] text-white/50 border-white/[0.06] hover:bg-white/[0.04]"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Weekly Frequency */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <h3 className="font-semibold text-white text-sm">Weekly Training Days</h3>
              </div>
              <div className="flex gap-2">
                {[2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setWeeklyFrequency(num)}
                    className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-all ${
                      weeklyFrequency === num
                        ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/40"
                        : "bg-white/[0.02] text-white/40 border-white/[0.06] hover:bg-white/[0.04]"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-white/30 mt-2">{weeklyFrequency} days/week with {7 - weeklyFrequency} rest days</p>
            </Card>
          </motion.div>

          {/* Milestones */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-amber-400" />
                <h3 className="font-semibold text-white text-sm">Milestones</h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {milestones.map((m, i) => (
                  <div
                    key={i}
                    className={`text-center p-3 rounded-xl border transition-all ${
                      m.achieved
                        ? "bg-white/[0.03] border-white/[0.08]"
                        : "bg-white/[0.01] border-white/[0.04] opacity-40"
                    }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    <p className="text-[10px] text-white/60 mt-1 font-medium">{m.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Bell className="w-4 h-4 text-blue-400" />
                <h3 className="font-semibold text-white text-sm">Notifications</h3>
              </div>
              <div className="space-y-3">
                {[
                  { key: "workoutReminder", label: "Workout Reminders" },
                  { key: "restDay", label: "Rest Day Alerts" },
                  { key: "achievements", label: "Achievement Alerts" },
                  { key: "weeklyReport", label: "Weekly Report" },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <span className="text-sm text-white/70">{item.label}</span>
                    <button
                      onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key as keyof typeof prev] }))}
                      className={`w-11 h-6 rounded-full transition-all relative ${
                        notifications[item.key as keyof typeof notifications]
                          ? "bg-fuchsia-500"
                          : "bg-white/10"
                      }`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${
                        notifications[item.key as keyof typeof notifications] ? "left-[22px]" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
