"use client";

import { motion } from "framer-motion";
import { Activity, Flame, TrendingUp, Dumbbell, Calendar, ChevronRight, Clock, Award, Zap, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import MuscleHeatmap from "@/components/MuscleHeatmap";
import { useTheme } from "@/components/ThemeProvider";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 5) return { text: "Burning the midnight oil?", sub: "Late-night lifters are a different breed" };
  if (h < 12) return { text: "Morning, champ ☀️", sub: "Early sessions hit different" };
  if (h < 17) return { text: "Afternoon grind 💪", sub: "Perfect time to move some weight" };
  if (h < 21) return { text: "Evening session?", sub: "Let's finish the day strong" };
  return { text: "Night owl mode 🌙", sub: "Late workouts, no judgment here" };
}

export default function Dashboard() {
  const { theme } = useTheme();
  const c = theme.colors;
  const greeting = getGreeting();
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-5 pt-8 space-y-7">
        {/* Header — warm and personal */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: c.accent }}>{greeting.sub}</p>
            <h1 className="text-3xl font-bold text-white leading-tight">
              {greeting.text}
            </h1>
            <p className="text-white/40 mt-1.5 text-sm">{dayName}, {monthDay} — Week 12</p>
          </div>
          <Link href="/workout">
            <Button
              className="text-white font-semibold rounded-2xl px-6 h-11 transition-all border-0"
              style={{ background: c.gradient, boxShadow: `0 8px 30px ${c.glow}` }}
            >
              <Activity className="w-4 h-4 mr-2" /> Start Workout
            </Button>
          </Link>
        </motion.header>

        {/* Today&apos;s Workout Card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05, duration: 0.5 }}>
          <Card
            className="border overflow-hidden relative rounded-2xl"
            style={{ background: c.gradientSubtle, borderColor: `color-mix(in srgb, ${c.accent} 20%, transparent)` }}
          >
            <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at top right, ${c.accentSoft}, transparent 70%)` }} />
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: c.accent }}>up next</span>
                    <span className="flex h-1.5 w-1.5 rounded-full animate-pulse" style={{ backgroundColor: c.accent }} />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-1">Upper Power</h2>
                  <p className="text-white/40 text-sm mb-5">Chest & triceps focus · ~50 min</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {["Bench Press 4×8", "OHP 3×10", "Incline Press 4×10", "Tricep Pushdowns 3×12"].map((ex) => (
                      <span key={ex} className="text-xs bg-white/[0.04] text-white/50 px-3 py-1.5 rounded-lg border border-white/[0.06]">{ex}</span>
                    ))}
                  </div>
                  <Link href="/workout">
                    <Button className="bg-white text-black hover:bg-white/90 rounded-xl px-6 font-semibold h-10 shadow-lg">
                      Let&apos;s Go <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
                <div className="hidden md:flex items-center gap-2">
                  {[
                    { icon: <Clock className="w-4 h-4 text-white/30" />, val: "50", unit: "MIN" },
                    { icon: <Flame className="w-4 h-4" style={{ color: c.warm }} />, val: "380", unit: "KCAL" },
                    { icon: <Dumbbell className="w-4 h-4" style={{ color: c.accent }} />, val: "5", unit: "EXERCISES" },
                  ].map((s, i) => (
                    <div key={i} className="text-center bg-black/20 rounded-xl p-3 border border-white/[0.04] min-w-[60px]">
                      <div className="mx-auto mb-1">{s.icon}</div>
                      <p className="text-lg font-bold text-white">{s.val}</p>
                      <p className="text-[9px] text-white/30">{s.unit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Stats Row */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}>
          <div className="grid grid-cols-3 gap-3">
            <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Dumbbell className="h-4 w-4" style={{ color: c.accent }} />
                  <span className="text-[10px] font-medium" style={{ color: c.success }}>+1</span>
                </div>
                <p className="text-2xl font-bold text-white">4/5</p>
                <p className="text-[10px] text-white/35 uppercase mt-1 tracking-wide">Weekly Workouts</p>
                <Progress value={80} className="h-1 mt-3 bg-white/[0.06]" style={{ ["--tw-progress-fill" as string]: c.accent }} />
              </CardContent>
            </Card>

            <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Flame className="h-4 w-4" style={{ color: c.warm }} />
                </div>
                <p className="text-2xl font-bold text-white">2,450</p>
                <p className="text-[10px] text-white/35 uppercase mt-1 tracking-wide">Calories Burned</p>
                <p className="text-[10px] text-white/20 mt-3">This week</p>
              </CardContent>
            </Card>

            <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <TrendingUp className="h-4 w-4" style={{ color: c.success }} />
                  <span className="text-[10px] text-white/25">PB: 14</span>
                </div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-[10px] text-white/35 uppercase mt-1 tracking-wide">Day Streak</p>
                <div className="flex gap-0.5 mt-3">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div key={i} className="flex-1 h-1 rounded-full" style={{ backgroundColor: i < 5 ? c.success : "rgba(255,255,255,0.06)" }} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Muscle Recovery Heatmap */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}>
          <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-white text-sm flex items-center gap-2">
                  <Zap className="w-4 h-4" style={{ color: c.accent }} /> Muscle Recovery Map
                </CardTitle>
                <span className="text-[10px] text-white/25 uppercase">Last 7 days</span>
              </div>
            </CardHeader>
            <CardContent className="flex justify-center pb-12 pt-4">
              <MuscleHeatmap />
            </CardContent>
          </Card>
        </motion.div>

        {/* Volume Targets */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Target className="w-4 h-4" style={{ color: c.warm }} /> Weekly Volume Targets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3.5">
              {[
                { group: "Chest", done: 18, target: 20 },
                { group: "Back", done: 22, target: 20 },
                { group: "Legs", done: 14, target: 22 },
                { group: "Shoulders", done: 12, target: 16 },
                { group: "Arms", done: 10, target: 14 },
              ].map((v, i) => (
                <div key={v.group}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-white/50">{v.group}</span>
                    <span className="text-xs text-white/30">{v.done}/{v.target} sets</span>
                  </div>
                  <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: i % 2 === 0 ? c.accent : c.secondary }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((v.done / v.target) * 100, 100)}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.06 }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Schedule & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.5 }} className="lg:col-span-2">
            <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl h-full">
              <CardHeader>
                <CardTitle className="text-white text-sm">This Week&apos;s Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/40 mb-5 text-sm">Laid out for the week — you just show up.</p>
                <div className="space-y-2.5">
                  {[
                    { day: "Today", focus: "Chest & Triceps", status: "pending" },
                    { day: "Tomorrow", focus: "Active Recovery", status: "upcoming" },
                    { day: "Friday", focus: "Back & Biceps", status: "upcoming" },
                  ].map((session, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-black/20 border border-white/[0.04]">
                      <div className="flex items-center space-x-3">
                        <div
                          className="h-9 w-9 rounded-xl flex items-center justify-center"
                          style={{
                            backgroundColor: session.status === "pending" ? c.accentSoft : "rgba(255,255,255,0.03)",
                            color: session.status === "pending" ? c.accent : "rgba(255,255,255,0.2)",
                          }}
                        >
                          <Calendar className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium text-white text-sm">{session.day}</p>
                          <p className="text-xs text-white/35">{session.focus}</p>
                        </div>
                      </div>
                      {session.status === "pending" && (
                        <Link href="/workout">
                          <Button variant="ghost" size="sm" className="text-xs hover:bg-white/[0.04] rounded-lg" style={{ color: c.accent }}>
                            Start <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
            <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white text-sm">Recent Activity</CardTitle>
                  <Link href="/history" className="text-[10px] hover:underline" style={{ color: c.accent }}>View All</Link>
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                {[
                  { activity: "Leg Day", date: "Yesterday", score: "92%" },
                  { activity: "Core Circuit", date: "3 days ago", score: "100%" },
                  { activity: "Push Day", date: "5 days ago", score: "88%" },
                ].map((log, i) => (
                  <div key={i} className="relative pl-6 border-l-2 border-white/[0.06] last:border-transparent pb-5 last:pb-0">
                    <div className="absolute w-2.5 h-2.5 rounded-full -left-[6px] top-1" style={{ backgroundColor: c.accent, boxShadow: `0 0 8px ${c.glow}` }} />
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-white font-medium text-sm">{log.activity}</h4>
                        <p className="text-[10px] text-white/30 mt-0.5">{log.date}</p>
                      </div>
                      <span className="text-xs font-semibold" style={{ color: c.success }}>{log.score}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Milestones */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.5 }}>
          <Card className="bg-white/[0.025] border-white/[0.06] rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-white text-sm flex items-center gap-2">
                <Award className="w-4 h-4" style={{ color: c.warm }} /> Milestones
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
                {[
                  { label: "7 Day Streak", icon: "🔥", achieved: true },
                  { label: "50 Sessions", icon: "💪", achieved: true },
                  { label: "100 Sessions", icon: "🏆", achieved: false },
                  { label: "First PR", icon: "⚡", achieved: true },
                  { label: "30 Day Streak", icon: "🌟", achieved: false },
                ].map((m, i) => (
                  <div
                    key={i}
                    className={`shrink-0 text-center p-3 rounded-xl border min-w-[80px] ${
                      m.achieved ? "bg-white/[0.025] border-white/[0.06]" : "bg-white/[0.01] border-white/[0.03] opacity-30"
                    }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    <p className="text-[10px] text-white/50 mt-1 font-medium">{m.label}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
