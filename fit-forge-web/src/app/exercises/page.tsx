"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Dumbbell, ChevronRight, Flame, Zap, Target, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { exercises, MUSCLE_GROUPS, searchExercises, getExercisesByMuscleGroup, type Exercise, type MuscleGroup } from "@/lib/exerciseData";

const difficultyColors = {
  Beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Intermediate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

const categoryIcons: Record<string, React.ReactNode> = {
  Compound: <Zap className="w-3.5 h-3.5" />,
  Strength: <Dumbbell className="w-3.5 h-3.5" />,
  Cardio: <Flame className="w-3.5 h-3.5" />,
  Mobility: <Target className="w-3.5 h-3.5" />,
};

export default function ExerciseLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGroup, setSelectedGroup] = useState<MuscleGroup | "All">("All");
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = useMemo(() => {
    let result = exercises;
    if (selectedGroup !== "All") {
      result = getExercisesByMuscleGroup(selectedGroup);
    }
    if (searchQuery.trim()) {
      const searched = searchExercises(searchQuery);
      result = result.filter(e => searched.includes(e));
    }
    return result;
  }, [searchQuery, selectedGroup]);

  return (
    <div className="min-h-screen bg-black text-white pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 pt-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-white">Exercise Library</h1>
          <p className="text-white/50 text-sm mt-1">{exercises.length} exercises across {MUSCLE_GROUPS.length} muscle groups</p>
        </motion.div>

        {/* Search */}
        <div className="relative mb-5">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search exercises, muscles, or equipment..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-11 pr-10 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Muscle Group Filter Chips */}
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-4">
          <button
            onClick={() => setSelectedGroup("All")}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              selectedGroup === "All"
                ? "bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/40"
                : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
            }`}
          >
            All
          </button>
          {MUSCLE_GROUPS.map((group) => (
            <button
              key={group}
              onClick={() => setSelectedGroup(group)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                selectedGroup === group
                  ? "bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/40"
                  : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10"
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-xs text-white/40 mb-4">{filteredExercises.length} exercise{filteredExercises.length !== 1 ? "s" : ""} found</p>

        {/* Exercise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredExercises.map((exercise, i) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <Card
                className="bg-white/[0.03] border-white/[0.08] backdrop-blur-sm p-4 cursor-pointer hover:bg-white/[0.06] hover:border-white/15 transition-all group"
                onClick={() => setSelectedExercise(exercise)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-white/30">{categoryIcons[exercise.category]}</span>
                      <h3 className="font-semibold text-white text-sm truncate">{exercise.name}</h3>
                    </div>
                    <p className="text-xs text-white/40 mb-2.5">{exercise.targetMuscles.join(", ")}</p>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${difficultyColors[exercise.difficulty]}`}>
                        {exercise.difficulty}
                      </span>
                      <span className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
                        {exercise.equipment}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-fuchsia-400 transition-colors shrink-0 mt-1" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="text-center py-20">
            <Dumbbell className="w-12 h-12 text-white/10 mx-auto mb-4" />
            <p className="text-white/40">No exercises found</p>
            <p className="text-white/25 text-sm mt-1">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Exercise Detail Modal */}
      <AnimatePresence>
        {selectedExercise && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setSelectedExercise(null)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ type: "spring", damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-lg max-h-[85vh] overflow-y-auto"
            >
              {/* Modal header with gradient */}
              <div className="relative p-6 pb-4 border-b border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-indigo-500/10 rounded-t-3xl" />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${difficultyColors[selectedExercise.difficulty]}`}>
                        {selectedExercise.difficulty}
                      </span>
                      <h2 className="text-2xl font-bold text-white mt-2">{selectedExercise.name}</h2>
                      <p className="text-sm text-white/50 mt-1">{selectedExercise.muscleGroup}</p>
                    </div>
                    <button onClick={() => setSelectedExercise(null)} className="text-white/40 hover:text-white p-1">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Muscles */}
                <div>
                  <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Target Muscles</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExercise.targetMuscles.map(m => (
                      <span key={m} className="text-xs bg-fuchsia-500/15 text-fuchsia-400 px-3 py-1 rounded-full border border-fuchsia-500/20">{m}</span>
                    ))}
                    {selectedExercise.secondaryMuscles.map(m => (
                      <span key={m} className="text-xs bg-white/5 text-white/50 px-3 py-1 rounded-full border border-white/10">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Equipment & Defaults */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-[10px] text-white/40 uppercase mb-1">Equipment</p>
                    <p className="text-xs font-medium text-white">{selectedExercise.equipment}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-[10px] text-white/40 uppercase mb-1">Sets</p>
                    <p className="text-lg font-bold text-white">{selectedExercise.defaultSets}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3 text-center">
                    <p className="text-[10px] text-white/40 uppercase mb-1">Reps</p>
                    <p className="text-lg font-bold text-white">{selectedExercise.defaultReps}</p>
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">How to Perform</h4>
                  <div className="space-y-2">
                    {selectedExercise.instructions.map((step, i) => (
                      <div key={i} className="flex gap-3">
                        <span className="shrink-0 w-6 h-6 rounded-full bg-fuchsia-500/20 text-fuchsia-400 text-xs font-bold flex items-center justify-center">{i + 1}</span>
                        <p className="text-sm text-white/70 pt-0.5">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coaching Cues */}
                <div>
                  <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Star className="w-3.5 h-3.5 text-amber-400" /> Coaching Cues
                  </h4>
                  <div className="space-y-2">
                    {selectedExercise.coachingCues.map((cue, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="text-amber-400 mt-1">•</span>
                        <p className="text-sm text-white/60">{cue}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Start Exercise Button */}
                <Button className="w-full h-12 rounded-xl bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 text-white font-semibold shadow-[0_0_30px_rgba(192,38,211,0.3)]">
                  Add to Workout
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
