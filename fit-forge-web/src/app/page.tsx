"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity, Camera, Dumbbell, ShieldCheck, Brain, TrendingUp, BarChart3, Zap, ChevronRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import MuscleHeatmap from "@/components/MuscleHeatmap";
import { useTheme } from "@/components/ThemeProvider";

export default function Home() {
  const { theme } = useTheme();
  const c = theme.colors;

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-amber-500/30 selection:text-white overflow-hidden font-sans">
      {/* Soft radial backgrounds for warmth */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] bg-amber-900/20 rounded-full blur-[200px] -top-40 -right-40 mix-blend-screen" />
        <div className="absolute w-[500px] h-[500px] bottom-0 left-0 rounded-full blur-[200px] mix-blend-screen" style={{ backgroundColor: `color-mix(in srgb, ${c.accent} 12%, transparent)` }} />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
          <div className="flex items-center space-x-2.5">
            <Dumbbell className="h-6 w-6" style={{ color: c.accent }} />
            <span className="text-lg font-bold tracking-tight text-white">FIT FORGE</span>
          </div>
          <div className="flex items-center space-x-5">
            <Link href="/dashboard" className="text-sm font-medium text-white/45 hover:text-white transition-colors">Dashboard</Link>
            <Link href="/exercises" className="text-sm font-medium text-white/45 hover:text-white transition-colors hidden sm:block">Exercises</Link>
            <Link href="/dashboard">
              <Button variant="outline" className="border-white/15 text-white hover:bg-white/[0.06] bg-transparent text-sm rounded-xl">
                Get Started
              </Button>
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-white/[0.04] border border-white/[0.07] rounded-full px-4 py-1.5 mb-10"
          >
            <span className="flex h-2 w-2 rounded-full animate-pulse" style={{ backgroundColor: c.accent }} />
            <span className="text-xs font-medium text-white/60 uppercase tracking-widest">Next-Gen AI Fitness</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-7 leading-[0.95]"
          >
            Your body.
            <br />
            <span style={{ color: c.accent }}>Your data.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-white/40 max-w-xl mb-14 font-light leading-relaxed"
          >
            We built the fitness tracker we wished existed — one that actually watches your form, builds plans around <em>your</em> equipment, and never sends your data anywhere.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="/dashboard">
              <Button
                size="lg"
                className="h-14 px-10 rounded-2xl text-lg font-bold text-white transition-all transform hover:scale-[1.03]"
                style={{ background: c.gradient, boxShadow: `0 12px 40px ${c.glow}` }}
              >
                Start for Free
              </Button>
            </Link>
            <Link href="/plans">
              <Button size="lg" variant="outline" className="h-14 px-10 rounded-2xl text-lg font-medium border-white/15 hover:bg-white/[0.04] text-white/80 transition-all">
                Build My Plan
              </Button>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-20">
            <ChevronDown className="w-5 h-5 text-white/15 animate-bounce mx-auto" />
          </motion.div>
        </main>

        {/* Stats Bar */}
        <section className="border-y border-white/[0.04] bg-white/[0.015]">
          <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "30+", label: "Exercises", icon: <Dumbbell className="w-4 h-4" style={{ color: c.accent }} /> },
              { value: "14", label: "Muscle Groups", icon: <Zap className="w-4 h-4" style={{ color: c.secondary }} /> },
              { value: "AI", label: "Powered Plans", icon: <Brain className="w-4 h-4" style={{ color: c.warm }} /> },
              { value: "100%", label: "Private", icon: <ShieldCheck className="w-4 h-4" style={{ color: c.success }} /> },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex flex-col items-center gap-1.5"
              >
                {stat.icon}
                <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                <p className="text-xs text-white/35">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-28 relative z-20">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: c.accent }}>Why people switch to us</p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight">No fluff. Just the stuff<br className="hidden md:block" /> that actually helps.</h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: <Camera className="h-6 w-6" style={{ color: c.accent }} />, title: "Watches your form (literally)", description: "Point your camera, start lifting. Our on-device ML catches when your back rounds, your knees cave in, or your reps get sloppy." },
                { icon: <Brain className="h-6 w-6" style={{ color: c.secondary }} />, title: "Plans that aren't random", description: "Tell us your goal, your gear, and how many days you've got. We'll build a program that actually progresses." },
                { icon: <ShieldCheck className="h-6 w-6" style={{ color: c.success }} />, title: "Your camera, your business", description: "Everything runs on your phone. No cloud. No uploads. We literally couldn't see your data even if we wanted to." },
                { icon: <Zap className="h-6 w-6" style={{ color: c.warm }} />, title: "Know when to chill", description: "Hammered chest yesterday? The recovery map turns it red so you don't accidentally fry the same muscles two days in a row." },
                { icon: <TrendingUp className="h-6 w-6" style={{ color: c.accent }} />, title: "See yourself getting stronger", description: "Track estimated 1RMs, weekly volume, and PRs with dead-simple charts. No spreadsheets required." },
                { icon: <BarChart3 className="h-6 w-6" style={{ color: c.secondary }} />, title: "Everything mid-workout", description: "Rest timers that auto-start, RPE logging so you remember how hard it felt, a plate calculator for mental math avoidance." },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all group"
                >
                  <div className="h-11 w-11 rounded-xl bg-white/[0.04] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-[15px] font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Muscle Heatmap Showcase */}
        <section className="py-28 border-t border-white/[0.04] bg-white/[0.01]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: c.accent }}>Signature Feature</p>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-5">Stop guessing<br /> which muscles need rest.</h2>
                <p className="text-white/40 leading-relaxed text-[15px]">
                  Trained chest yesterday but can&apos;t remember? The heatmap knows. It color-codes every muscle group so you can see at a glance what&apos;s recovered and what needs another day. No more accidentally frying the same body parts.
                </p>
                <div className="grid grid-cols-3 gap-3 mt-8">
                  {[
                    { emoji: "🟢", label: "Fresh" },
                    { emoji: "🟡", label: "Moderate" },
                    { emoji: "🔴", label: "Fatigued" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white/[0.025] border border-white/[0.06] rounded-xl p-3 text-center">
                      <span className="text-xl">{s.emoji}</span>
                      <p className="text-xs text-white/45 mt-1">{s.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex justify-center">
                <div className="bg-white/[0.015] border border-white/[0.06] rounded-3xl p-8">
                  <MuscleHeatmap compact />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Exercise Library Preview */}
        <section className="py-28 border-t border-white/[0.04]">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: c.secondary }}>Exercise library</p>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">Every exercise comes with actual coaching</h2>
              <p className="text-white/40 max-w-xl mx-auto mb-14">
                Not just &ldquo;do 3 sets of 10.&rdquo; Each exercise includes form cues, target muscles, equipment needed, and smart scaling options.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
              {["Bench Press", "Back Squat", "Deadlift", "Pull-Ups", "Overhead Press", "Barbell Row", "Lunges", "Plank"].map((ex, i) => (
                <motion.div
                  key={ex}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 hover:bg-white/[0.04] transition-all"
                >
                  <Dumbbell className="w-5 h-5 mx-auto mb-2" style={{ color: `color-mix(in srgb, ${c.accent} 50%, transparent)` }} />
                  <p className="text-sm font-medium text-white/60">{ex}</p>
                </motion.div>
              ))}
            </div>
            <Link href="/exercises">
              <Button variant="outline" className="border-white/15 text-white hover:bg-white/[0.05] bg-transparent rounded-xl px-6 h-11 font-semibold">
                Browse All Exercises <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="py-28 border-t border-white/[0.04] relative">
          <div className="absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(to bottom, ${c.accentMuted}, transparent)` }} />
          <div className="max-w-3xl mx-auto px-6 text-center relative">
            <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-5">
                Honestly, just <span style={{ color: c.accent }}>try it</span>.
              </h2>
              <p className="text-white/40 mb-10 max-w-md mx-auto">
                It&apos;s free, it&apos;s private, and you&apos;ll wonder why your old tracker didn&apos;t do any of this.
              </p>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="h-14 px-10 rounded-2xl text-lg font-bold text-white transition-all hover:scale-[1.03]"
                  style={{ background: c.gradient, boxShadow: `0 12px 50px ${c.glow}` }}
                >
                  Let&apos;s Go
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.04] py-8">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs text-white/25">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-4 w-4" style={{ color: `color-mix(in srgb, ${c.accent} 40%, transparent)` }} />
              <span>FIT FORGE</span>
            </div>
            <span>© 2026 FIT FORGE. Made by real lifters.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
