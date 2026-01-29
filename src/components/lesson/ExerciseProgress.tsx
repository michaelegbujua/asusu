import { Progress } from "@/components/ui/progress";
import { Heart, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface ExerciseProgressProps {
  currentExercise: number;
  totalExercises: number;
  hearts: number;
  xpEarned: number;
}

export const ExerciseProgress = ({
  currentExercise,
  totalExercises,
  hearts,
  xpEarned,
}: ExerciseProgressProps) => {
  const progressPercent = (currentExercise / totalExercises) * 100;

  return (
    <div className="flex items-center gap-4 w-full">
      {/* Hearts */}
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{
              scale: i < hearts ? 1 : 0.8,
              opacity: i < hearts ? 1 : 0.3,
            }}
          >
            <Heart
              className={`w-5 h-5 ${
                i < hearts ? "fill-red-500 text-red-500" : "text-muted-foreground"
              }`}
            />
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <div className="flex-1">
        <Progress value={progressPercent} className="h-3" />
      </div>

      {/* XP Counter */}
      <motion.div
        className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full"
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 0.3 }}
        key={xpEarned}
      >
        <Zap className="w-4 h-4 text-primary fill-primary" />
        <span className="font-bold text-primary">{xpEarned}</span>
      </motion.div>
    </div>
  );
};
