"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Sparkles, CheckCircle2, ChevronRight, Activity, Dumbbell, Target, Flame, Shield, Zap, Clock, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

const goalOptions = [
  { id: "hypertrophy", label: "Muscle Building", description: "Maximize muscle growth with hypertrophy-focused training", icon: <Dumbbell className="w-6 h-6" />, color: "from-fuchsia-500 to-violet-500" },
  { id: "strength", label: "Strength", description: "Build raw power with progressive overload", icon: <Zap className="w-6 h-6" />, color: "from-amber-500 to-orange-500" },
  { id: "endurance", label: "Endurance", description: "Improve stamina and cardiovascular fitness", icon: <Flame className="w-6 h-6" />, color: "from-emerald-500 to-teal-500" },
  { id: "general", label: "General Fitness", description: "Stay fit with a balanced routine", icon: <Shield className="w-6 h-6" />, color: "from-blue-500 to-cyan-500" },
];

const equipmentOptions = [
  { id: "full-gym", label: "Full Gym", emoji: "🏋️", desc: "Barbells, machines, cables" },
  { id: "home-gym", label: "Home Gym", emoji: "🏠", desc: "Dumbbells, bench, rack" },
  { id: "dumbbells", label: "Dumbbells Only", emoji: "💪", desc: "Adjustable dumbbells" },
  { id: "bodyweight", label: "Bodyweight", emoji: "🤸", desc: "No equipment needed" },
];

const scheduleOptions = [3, 4, 5, 6];

const generatedPlan = [
  {
    day: "Day 1",
    title: "Upper Power",
    focus: "Chest, Shoulders, Triceps",
    duration: "50 min",
    exercises: [
      { name: "Bench Press", sets: "5×5", target: "Chest" },
      { name: "Overhead Press", sets: "4×6", target: "Shoulders" },
      { name: "Barbell Row", sets: "4×8", target: "Back" },
      { name: "Skullcrushers", sets: "3×10", target: "Triceps" },
    ],
  },
  {
    day: "Day 2",
    title: "Lower Power",
    focus: "Quads, Hamstrings, Glutes",
    duration: "55 min",
    exercises: [
      { name: "Barbell Squat", sets: "5×5", target: "Quads" },
      { name: "Romanian Deadlift", sets: "4×8", target: "Hamstrings" },
      { name: "Leg Press", sets: "4×10", target: "Quads" },
      { name: "Calf Raises", sets: "4×15", target: "Calves" },
    ],
  },
  {
    day: "Day 3",
    title: "Pull Hypertrophy",
    focus: "Back, Biceps, Rear Delts",
    duration: "48 min",
    exercises: [
      { name: "Pull-Ups", sets: "4×8", target: "Lats" },
      { name: "Cable Rows", sets: "4×10", target: "Back" },
      { name: "Hammer Curls", sets: "3×12", target: "Biceps" },
      { name: "Face Pulls", sets: "3×15", target: "Rear Delts" },
    ],
  },
  {
    day: "Day 4",
    title: "Push Hypertrophy",
    focus: "Chest, Shoulders, Triceps",
    duration: "45 min",
    exercises: [
      { name: "Incline DB Press", sets: "4×10", target: "Upper Chest" },
      { name: "Arnold Press", sets: "4×10", target: "Shoulders" },
      { name: "Cable Flyes", sets: "3×12", target: "Chest" },
      { name: "Tricep Pushdowns", sets: "3×15", target: "Triceps" },
    ],
  },
  {
    day: "Day 5",
    title: "Legs & Core",
    focus: "Quads, Glutes, Abs",
    duration: "52 min",
    exercises: [
      { name: "Front Squat", sets: "4×6", target: "Quads" },
      { name: "Bulgarian Split Squat", sets: "3×10", target: "Glutes" },
      { name: "Walking Lunges", sets: "3×12", target: "Legs" },
      { name: "Hanging Leg Raise", sets: "3×12", target: "Core" },
    ],
  },
];

export default function PlanGenerator() {
  const [step, setStep] = useState<"goal" | "equipment" | "schedule" | "generating" | "done">("goal");
  const [selectedGoal, setSelectedGoal] = useState("");
  const [selectedEquipment, setSelectedEquipment] = useState("");
  const [selectedSchedule, setSelectedSchedule] = useState(4);

  const startGenerating = () => {
    setStep("generating");
    setTimeout(() => setStep("done"), 3500);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans flex flex-col items-center">
      <div className="w-full max-w-4xl px-4 pt-8 md:pt-16">
        <AnimatePresence mode="wait">
          {/* Step 1: Goal Selection */}
          {step === "goal" && (
            <motion.div key="goal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center rounded-2xl mb-6">
                  <Target className="w-8 h-8 text-fuchsia-500" />
                </div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">What&apos;s your goal?</h1>
                <p className="text-white/50 mt-2 text-sm max-w-md mx-auto">This helps our AI generate the perfect training protocol for you.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {goalOptions.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`p-5 rounded-2xl border text-left transition-all ${
                      selectedGoal === goal.id
                        ? "bg-fuchsia-500/10 border-fuchsia-500/40 shadow-[0_0_20px_rgba(192,38,211,0.15)]"
                        : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${goal.color} flex items-center justify-center mb-3 text-white`}>
                      {goal.icon}
                    </div>
                    <p className="font-semibold text-white text-sm mb-1">{goal.label}</p>
                    <p className="text-xs text-white/40">{goal.description}</p>
                  </button>
                ))}
              </div>
              <div className="text-center pt-4">
                <Button
                  disabled={!selectedGoal}
                  onClick={() => setStep("equipment")}
                  className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 font-semibold disabled:opacity-30 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                >
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Equipment */}
          {step === "equipment" && (
            <motion.div key="equipment" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center rounded-2xl mb-6">
                  <Dumbbell className="w-8 h-8 text-violet-500" />
                </div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">What equipment do you have?</h1>
                <p className="text-white/50 mt-2 text-sm">We&apos;ll tailor exercises to your setup.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                {equipmentOptions.map((eq) => (
                  <button
                    key={eq.id}
                    onClick={() => setSelectedEquipment(eq.id)}
                    className={`p-5 rounded-2xl border text-center transition-all ${
                      selectedEquipment === eq.id
                        ? "bg-violet-500/10 border-violet-500/40"
                        : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="text-3xl">{eq.emoji}</span>
                    <p className="font-semibold text-white text-sm mt-2">{eq.label}</p>
                    <p className="text-[10px] text-white/40 mt-1">{eq.desc}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-3 pt-4">
                <Button variant="outline" onClick={() => setStep("goal")} className="border-white/10 text-white/60 bg-transparent hover:bg-white/5 rounded-full px-6 h-12">Back</Button>
                <Button disabled={!selectedEquipment} onClick={() => setStep("schedule")} className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 font-semibold disabled:opacity-30">
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Schedule */}
          {step === "schedule" && (
            <motion.div key="schedule" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
              <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center rounded-2xl mb-6">
                  <Calendar className="w-8 h-8 text-indigo-500" />
                </div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">How often can you train?</h1>
                <p className="text-white/50 mt-2 text-sm">We&apos;ll optimize your split for recovery.</p>
              </div>
              <div className="flex gap-3 justify-center max-w-md mx-auto">
                {scheduleOptions.map((n) => (
                  <button
                    key={n}
                    onClick={() => setSelectedSchedule(n)}
                    className={`w-20 h-20 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                      selectedSchedule === n
                        ? "bg-indigo-500/10 border-indigo-500/40"
                        : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.05]"
                    }`}
                  >
                    <span className="text-2xl font-black text-white">{n}</span>
                    <span className="text-[10px] text-white/40">days/wk</span>
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-3 pt-4">
                <Button variant="outline" onClick={() => setStep("equipment")} className="border-white/10 text-white/60 bg-transparent hover:bg-white/5 rounded-full px-6 h-12">Back</Button>
                <Button onClick={startGenerating} className="bg-white text-black hover:bg-white/90 rounded-full px-8 h-12 font-semibold shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                  <Sparkles className="w-4 h-4 mr-2" /> Generate My Plan
                </Button>
              </div>
            </motion.div>
          )}

          {/* Generating */}
          {step === "generating" && (
            <motion.div key="generating" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center justify-center py-32">
              <div className="relative w-28 h-28 flex items-center justify-center mb-8">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-4 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full" />
                <motion.div animate={{ rotate: -360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="absolute inset-2 border-2 border-violet-500/20 border-b-violet-500 rounded-full" />
                <Brain className="w-10 h-10 text-white animate-pulse" />
              </div>
              <h2 className="text-xl font-bold mb-2">Forging Your Protocol...</h2>
              <p className="text-white/40 text-sm">Analyzing goals, equipment, and optimal recovery</p>
            </motion.div>
          )}

          {/* Done — Generated Plan */}
          {step === "done" && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
              <div className="text-center mb-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                </motion.div>
                <h2 className="text-3xl font-bold">Protocol Generated.</h2>
                <p className="text-white/50 mt-2 text-sm">Your personalized {selectedSchedule}-day split is ready.</p>
              </div>

              <div className="space-y-3">
                {generatedPlan.slice(0, selectedSchedule).map((day, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08 }}>
                    <Card className="bg-white/[0.03] border-white/[0.08] overflow-hidden">
                      <div className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] bg-fuchsia-500/20 text-fuchsia-400 px-2 py-0.5 rounded-full font-semibold">{day.day}</span>
                              <span className="text-[10px] text-white/30">{day.duration}</span>
                            </div>
                            <h3 className="text-base font-bold text-white">{day.title}</h3>
                            <p className="text-xs text-white/40 mt-0.5">{day.focus}</p>
                          </div>
                          <Clock className="w-4 h-4 text-white/20" />
                        </div>
                        <div className="space-y-1.5">
                          {day.exercises.map((ex, j) => (
                            <div key={j} className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-black/20 text-xs">
                              <div className="flex items-center gap-2">
                                <Activity className="w-3 h-3 text-white/20" />
                                <span className="text-white/70">{ex.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-white/40">{ex.sets}</span>
                                <span className="text-[10px] text-fuchsia-400/50">{ex.target}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <div className="flex justify-center pt-6">
                <Link href="/dashboard">
                  <Button size="lg" className="bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 text-white rounded-full px-8 h-12 font-bold shadow-[0_0_30px_rgba(192,38,211,0.3)]">
                    Activate Plan <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Indicator */}
        {(step === "goal" || step === "equipment" || step === "schedule") && (
          <div className="flex justify-center gap-2 mt-10">
            {["goal", "equipment", "schedule"].map((s, i) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${
                s === step ? "w-8 bg-fuchsia-500" : i < ["goal", "equipment", "schedule"].indexOf(step) ? "w-4 bg-fuchsia-500/40" : "w-4 bg-white/10"
              }`} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
