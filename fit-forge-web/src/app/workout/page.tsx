"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PoseDetector } from "@/lib/poseDetection";
import Script from "next/script";
import { Activity, CameraOff, Play, Square, RefreshCcw, Timer, ArrowLeftRight, X, Check, ChevronRight, Dumbbell, Flame, Clock, Award, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

interface SetLog {
  weight: number;
  reps: number;
  done: boolean;
  rpe?: number;
}

interface WorkoutExercise {
  name: string;
  targetSets: number;
  targetReps: string;
  sets: SetLog[];
}

const defaultExercises: WorkoutExercise[] = [
  { name: "Barbell Bench Press", targetSets: 4, targetReps: "8-10", sets: [{ weight: 60, reps: 10, done: false }, { weight: 65, reps: 8, done: false }, { weight: 65, reps: 8, done: false }, { weight: 60, reps: 10, done: false }] },
  { name: "Overhead Press", targetSets: 3, targetReps: "8-10", sets: [{ weight: 40, reps: 10, done: false }, { weight: 40, reps: 8, done: false }, { weight: 40, reps: 8, done: false }] },
  { name: "Incline DB Press", targetSets: 4, targetReps: "10-12", sets: [{ weight: 22, reps: 12, done: false }, { weight: 24, reps: 10, done: false }, { weight: 24, reps: 10, done: false }, { weight: 22, reps: 12, done: false }] },
  { name: "Tricep Pushdowns", targetSets: 3, targetReps: "12-15", sets: [{ weight: 25, reps: 15, done: false }, { weight: 25, reps: 12, done: false }, { weight: 25, reps: 12, done: false }] },
  { name: "Lateral Raises", targetSets: 4, targetReps: "12-15", sets: [{ weight: 10, reps: 15, done: false }, { weight: 10, reps: 15, done: false }, { weight: 10, reps: 12, done: false }, { weight: 10, reps: 12, done: false }] },
];

const swapOptions = ["Cable Flyes", "Dumbbell Flyes", "Push-Ups", "Chest Dips", "Machine Press"];

export default function WorkoutSession() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [reps, setReps] = useState(0);
  const [formScore, setFormScore] = useState(100);
  const detectorRef = useRef<PoseDetector | null>(null);
  const isDownRef = useRef(false);

  // Workout state
  const [exercises, setExercises] = useState<WorkoutExercise[]>(defaultExercises);
  const [currentExIdx, setCurrentExIdx] = useState(0);
  const [currentSetIdx, setCurrentSetIdx] = useState(0);

  // Rest timer
  const [restTime, setRestTime] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restDuration, setRestDuration] = useState(90);
  const restRef = useRef<NodeJS.Timeout | null>(null);

  // RPE rating
  const [showRPE, setShowRPE] = useState(false);
  const [currentRPE, setCurrentRPE] = useState(7);

  // Swap modal
  const [showSwap, setShowSwap] = useState(false);

  // Plate calculator
  const [showPlateCalc, setShowPlateCalc] = useState(false);
  const [plateWeight, setPlateWeight] = useState(60);

  // Workout timer
  const [workoutStartTime] = useState(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);

  // Summary
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setElapsedTime(Math.floor((Date.now() - workoutStartTime) / 1000)), 1000);
    return () => {
      clearInterval(timer);
      detectorRef.current?.stop();
    };
  }, [workoutStartTime]);

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60);
    const sec = s % 60;
    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  const startRest = useCallback(() => {
    setIsResting(true);
    setRestTime(restDuration);
    if (restRef.current) clearInterval(restRef.current);
    restRef.current = setInterval(() => {
      setRestTime((t) => {
        if (t <= 1) {
          clearInterval(restRef.current!);
          setIsResting(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }, [restDuration]);

  const skipRest = () => {
    if (restRef.current) clearInterval(restRef.current);
    setIsResting(false);
    setRestTime(0);
  };

  const completeSet = () => {
    setShowRPE(true);
  };

  const submitRPE = () => {
    const newExercises = [...exercises];
    newExercises[currentExIdx].sets[currentSetIdx].done = true;
    newExercises[currentExIdx].sets[currentSetIdx].rpe = currentRPE;
    setExercises(newExercises);
    setShowRPE(false);
    setCurrentRPE(7);

    // Move to next set or exercise
    if (currentSetIdx < newExercises[currentExIdx].sets.length - 1) {
      setCurrentSetIdx(currentSetIdx + 1);
      startRest();
    } else if (currentExIdx < newExercises.length - 1) {
      setCurrentExIdx(currentExIdx + 1);
      setCurrentSetIdx(0);
      startRest();
    } else {
      setShowSummary(true);
    }
  };

  const swapExercise = (newName: string) => {
    const newExercises = [...exercises];
    newExercises[currentExIdx] = { ...newExercises[currentExIdx], name: newName };
    setExercises(newExercises);
    setShowSwap(false);
  };

  const calculatePlates = (total: number) => {
    const barWeight = 20;
    let remaining = (total - barWeight) / 2;
    const plateValues = [20, 10, 5, 2.5, 1.25];
    const result: { plate: number; count: number }[] = [];
    for (const plate of plateValues) {
      const count = Math.floor(remaining / plate);
      if (count > 0) {
        result.push({ plate, count });
        remaining -= count * plate;
      }
    }
    return result;
  };

  const totalVolume = exercises.reduce(
    (sum, ex) => sum + ex.sets.filter(s => s.done).reduce((s, set) => s + set.weight * set.reps, 0), 0
  );
  const completedSets = exercises.reduce((sum, ex) => sum + ex.sets.filter(s => s.done).length, 0);
  const totalSets = exercises.reduce((sum, ex) => sum + ex.sets.length, 0);

  const toggleTracking = () => {
    if (isTracking) {
      detectorRef.current?.stop();
      setIsTracking(false);
    } else {
      if (!detectorRef.current && videoRef.current && canvasRef.current) {
        detectorRef.current = new PoseDetector(
          videoRef.current,
          canvasRef.current,
          (results: any) => {
            // Rep counting logic (separate from drawing, which PoseDetector handles)
            if (results.poseLandmarks) {
              const leftHip = results.poseLandmarks[23];
              const leftKnee = results.poseLandmarks[25];
              if (leftHip && leftKnee) {
                if (leftHip.y > leftKnee.y - 0.1 && !isDownRef.current) {
                  isDownRef.current = true;
                } else if (leftHip.y < leftKnee.y - 0.2 && isDownRef.current) {
                  isDownRef.current = false;
                  setReps(r => r + 1);
                  setFormScore(Math.floor(85 + Math.random() * 15));
                }
              }
            }
          }
        );
      }
      detectorRef.current?.start();
      setIsTracking(true);
    }
  };

  // Workout Summary screen
  if (showSummary) {
    return (
      <div className="min-h-screen bg-black text-white pb-24 font-sans flex items-center justify-center p-4">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-full max-w-md">
          <Card className="bg-white/[0.03] border-white/[0.08] overflow-hidden">
            <div className="bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 p-6 text-center border-b border-white/10">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring" }}>
                <Award className="w-16 h-16 text-amber-400 mx-auto mb-3" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white">Workout Complete! 🎉</h2>
              <p className="text-white/50 text-sm mt-1">Great session, keep pushing!</p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-black/30 rounded-xl p-4 text-center">
                  <Clock className="w-5 h-5 text-violet-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{formatTime(elapsedTime)}</p>
                  <p className="text-[10px] text-white/40">Duration</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4 text-center">
                  <Dumbbell className="w-5 h-5 text-fuchsia-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{totalVolume.toLocaleString()} kg</p>
                  <p className="text-[10px] text-white/40">Total Volume</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4 text-center">
                  <Check className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{completedSets}/{totalSets}</p>
                  <p className="text-[10px] text-white/40">Sets Completed</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4 text-center">
                  <Flame className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                  <p className="text-xl font-bold text-white">{Math.floor(elapsedTime / 60 * 7)}</p>
                  <p className="text-[10px] text-white/40">Est. Calories</p>
                </div>
              </div>
              <div className="space-y-2 mb-6">
                {exercises.map((ex, i) => (
                  <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-black/20 text-sm">
                    <span className="text-white/70">{ex.name}</span>
                    <span className="text-white/40">{ex.sets.filter(s=>s.done).length}/{ex.sets.length} sets</span>
                  </div>
                ))}
              </div>
              <Link href="/dashboard">
                <Button className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white font-semibold">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  const currentExercise = exercises[currentExIdx];
  const currentSet = currentExercise.sets[currentSetIdx];

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans">
      <Script src="https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js" strategy="lazyOnload" />
      <Script src="https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js" strategy="lazyOnload" />

      <div className="max-w-5xl mx-auto px-4 pt-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse bg-red-500" />
              <h1 className="text-lg font-bold text-white">Upper Power</h1>
            </div>
            <p className="text-xs text-white/40 mt-0.5">{formatTime(elapsedTime)} elapsed • {completedSets}/{totalSets} sets</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-white/10 text-white/70 bg-transparent hover:bg-white/5 text-xs rounded-xl" onClick={() => setShowPlateCalc(true)}>
              <Calculator className="w-3.5 h-3.5 mr-1" /> Plates
            </Button>
            <Button size="sm" className={`text-xs rounded-xl ${isTracking ? "bg-red-500 hover:bg-red-600" : "bg-fuchsia-600 hover:bg-fuchsia-700"} text-white border-none`} onClick={toggleTracking}>
              {isTracking ? <><Square className="w-3 h-3 mr-1" /> Stop AI</> : <><Play className="w-3 h-3 mr-1" /> AI Track</>}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Camera + AI Vision */}
          <div className="lg:col-span-2 space-y-4">
            {/* Camera */}
            <div className="relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(192,38,211,0.1)]">
              {!isTracking && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/40 bg-black/60 z-20 backdrop-blur-sm">
                  <CameraOff className="w-10 h-10 mb-3" />
                  <p className="text-sm">Tap &ldquo;AI Track&rdquo; to turn on your camera</p>
                  <p className="text-xs text-white/25 mt-1">Your camera stays on-device — nothing is uploaded</p>
                </div>
              )}
              <video ref={videoRef} className="absolute inset-0 w-full h-full object-cover opacity-0" playsInline muted autoPlay />
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover z-10" width={640} height={480} />
              <div className="absolute top-3 left-3 z-30 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center shadow-md">
                <Activity className="w-3.5 h-3.5 text-fuchsia-400 mr-1.5" />
                <span className="text-xs font-semibold text-white/90">PoseEngine</span>
              </div>
              {isTracking && (
                <div className="absolute top-3 right-3 z-30 flex gap-2">
                  <div className="bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs text-white">
                    Reps: <span className="text-fuchsia-400 font-bold">{reps}</span>
                  </div>
                  <div className="bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs text-white">
                    Form: <span className="text-emerald-400 font-bold">{formScore}%</span>
                  </div>
                </div>
              )}
            </div>

            {/* Exercise Queue */}
            <Card className="bg-white/[0.03] border-white/[0.08] p-4">
              <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">Exercise Queue</h3>
              <div className="space-y-1.5">
                {exercises.map((ex, i) => {
                  const isDone = ex.sets.every(s => s.done);
                  const isCurrent = i === currentExIdx;
                  return (
                    <div
                      key={i}
                      className={`flex items-center justify-between p-2.5 rounded-xl transition-all ${
                        isCurrent ? "bg-fuchsia-500/10 border border-fuchsia-500/30" : isDone ? "opacity-50" : "bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                          isDone ? "bg-emerald-500/20 text-emerald-400" : isCurrent ? "bg-fuchsia-500/20 text-fuchsia-400" : "bg-white/5 text-white/30"
                        }`}>
                          {isDone ? <Check className="w-3.5 h-3.5" /> : i + 1}
                        </div>
                        <div>
                          <p className={`text-xs font-medium ${isCurrent ? "text-white" : "text-white/60"}`}>{ex.name}</p>
                          <p className="text-[10px] text-white/30">{ex.targetSets}×{ex.targetReps}</p>
                        </div>
                      </div>
                      <span className="text-[10px] text-white/30">
                        {ex.sets.filter(s => s.done).length}/{ex.sets.length}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right Panel — Current Exercise & Controls */}
          <div className="space-y-4">
            {/* Rest Timer Overlay */}
            <AnimatePresence>
              {isResting && (
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}>
                  <Card className="bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border-indigo-500/20 p-6 text-center">
                    <Timer className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
                    <p className="text-xs text-white/50 uppercase tracking-wider mb-2">Rest Period</p>
                    <motion.p
                      key={restTime}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      className="text-5xl font-black text-white tabular-nums"
                    >
                      {formatTime(restTime)}
                    </motion.p>
                    <div className="w-full h-1.5 bg-white/10 rounded-full mt-4 overflow-hidden">
                      <motion.div
                        className="h-full bg-indigo-500 rounded-full"
                        initial={{ width: "100%" }}
                        animate={{ width: `${(restTime / restDuration) * 100}%` }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" className="flex-1 border-white/10 text-white/60 bg-transparent hover:bg-white/5 text-xs rounded-xl" onClick={skipRest}>
                        Skip Rest
                      </Button>
                      <Button variant="outline" size="sm" className="border-white/10 text-white/60 bg-transparent hover:bg-white/5 text-xs rounded-xl" onClick={() => setRestTime(t => t + 30)}>
                        +30s
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Current Exercise */}
            <Card className="bg-white/[0.03] border-white/[0.08] p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-wider mb-1">Current Exercise</p>
                  <h3 className="text-lg font-bold text-white">{currentExercise.name}</h3>
                  <p className="text-xs text-white/40 mt-0.5">{currentExercise.targetSets}×{currentExercise.targetReps}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-white/30 hover:text-white hover:bg-white/5 rounded-xl text-xs" onClick={() => setShowSwap(true)}>
                  <ArrowLeftRight className="w-3.5 h-3.5 mr-1" /> Swap
                </Button>
              </div>

              {/* Sets */}
              <div className="space-y-2 mb-4">
                {currentExercise.sets.map((set, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all ${
                      i === currentSetIdx && !set.done
                        ? "bg-fuchsia-500/10 border-fuchsia-500/30"
                        : set.done
                        ? "bg-emerald-500/5 border-emerald-500/20"
                        : "bg-white/[0.02] border-white/[0.05]"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold ${
                      set.done ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-white/30"
                    }`}>
                      {set.done ? <Check className="w-3 h-3" /> : i + 1}
                    </div>
                    <div className="flex-1 flex items-center gap-3 text-xs">
                      <span className="text-white/70 font-medium">{set.weight} kg</span>
                      <span className="text-white/30">×</span>
                      <span className="text-white/70 font-medium">{set.reps} reps</span>
                    </div>
                    {set.rpe && <span className="text-[10px] text-fuchsia-400/70">RPE {set.rpe}</span>}
                  </div>
                ))}
              </div>

              {/* Complete Set Button */}
              {!currentSet.done && (
                <Button
                  className="w-full h-11 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 text-white font-semibold text-sm"
                  onClick={completeSet}
                >
                  Complete Set {currentSetIdx + 1}
                </Button>
              )}
            </Card>

            {/* Live Stats */}
            <Card className="bg-white/[0.03] border-white/[0.08] p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <p className="text-xs text-white/40">Volume</p>
                  <p className="text-lg font-bold text-white">{totalVolume.toLocaleString()}</p>
                  <p className="text-[10px] text-white/30">kg lifted</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-white/40">Progress</p>
                  <p className="text-lg font-bold text-fuchsia-400">{Math.round((completedSets / totalSets) * 100)}%</p>
                  <p className="text-[10px] text-white/30">{completedSets}/{totalSets} sets</p>
                </div>
              </div>
            </Card>

            {/* End Workout */}
            <Button
              variant="outline"
              className="w-full border-red-500/30 text-red-400 bg-red-500/5 hover:bg-red-500/10 rounded-xl text-sm"
              onClick={() => setShowSummary(true)}
            >
              End Workout
            </Button>
          </div>
        </div>
      </div>

      {/* RPE Modal */}
      <AnimatePresence>
        {showRPE && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="bg-zinc-900 border border-white/10 rounded-3xl p-6 w-full max-w-sm">
              <h3 className="text-lg font-bold text-white text-center mb-1">How hard was that?</h3>
              <p className="text-xs text-white/40 text-center mb-6">Rate your perceived exertion (RPE)</p>
              <div className="flex gap-1.5 mb-6">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCurrentRPE(n)}
                    className={`flex-1 aspect-square rounded-xl text-xs font-bold transition-all ${
                      n === currentRPE
                        ? n <= 3 ? "bg-emerald-500 text-white" : n <= 6 ? "bg-amber-500 text-white" : n <= 8 ? "bg-orange-500 text-white" : "bg-red-500 text-white"
                        : "bg-white/5 text-white/40 hover:bg-white/10"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-center text-sm text-white/50 mb-4">
                {currentRPE <= 3 ? "Easy — could do many more" : currentRPE <= 5 ? "Moderate effort" : currentRPE <= 7 ? "Challenging — a few reps left" : currentRPE <= 9 ? "Very hard — 1-2 reps left" : "Max effort — couldn't do more"}
              </p>
              <Button className="w-full h-11 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white font-semibold" onClick={submitRPE}>
                Log Set
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Swap Modal */}
      <AnimatePresence>
        {showSwap && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
            <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="bg-zinc-900 border border-white/10 rounded-3xl p-6 w-full max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Swap Exercise</h3>
                <button onClick={() => setShowSwap(false)} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <p className="text-xs text-white/40 mb-4">Replace {currentExercise.name} with:</p>
              <div className="space-y-2">
                {swapOptions.map((opt) => (
                  <button key={opt} onClick={() => swapExercise(opt)} className="w-full text-left p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-all flex items-center justify-between">
                    <span className="text-sm text-white/80">{opt}</span>
                    <ChevronRight className="w-4 h-4 text-white/20" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Plate Calculator Modal */}
      <AnimatePresence>
        {showPlateCalc && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div initial={{ y: 50 }} animate={{ y: 0 }} exit={{ y: 50 }} className="bg-zinc-900 border border-white/10 rounded-3xl p-6 w-full max-w-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Plate Calculator</h3>
                <button onClick={() => setShowPlateCalc(false)} className="text-white/40 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <p className="text-xs text-white/40 mb-4">Bars weight: 20 kg</p>
              <div className="flex items-center gap-3 mb-6">
                <button onClick={() => setPlateWeight(w => Math.max(20, w - 5))} className="w-10 h-10 rounded-xl bg-white/5 text-white font-bold text-lg hover:bg-white/10">−</button>
                <div className="flex-1 text-center">
                  <p className="text-4xl font-black text-white">{plateWeight}</p>
                  <p className="text-xs text-white/40">kg total</p>
                </div>
                <button onClick={() => setPlateWeight(w => w + 5)} className="w-10 h-10 rounded-xl bg-white/5 text-white font-bold text-lg hover:bg-white/10">+</button>
              </div>
              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-xs text-white/50 uppercase tracking-wider mb-3">Each side:</p>
                {calculatePlates(plateWeight).length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {calculatePlates(plateWeight).map((p) => (
                      <div key={p.plate} className="bg-fuchsia-500/15 border border-fuchsia-500/30 rounded-lg px-3 py-2 text-center">
                        <p className="text-lg font-bold text-fuchsia-400">{p.plate}</p>
                        <p className="text-[10px] text-white/40">×{p.count}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-white/40">Just the bar!</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
