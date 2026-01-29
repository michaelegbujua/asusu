import { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { X, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { ExerciseProgress } from "@/components/lesson/ExerciseProgress";
import { MultipleChoiceExercise } from "@/components/lesson/MultipleChoiceExercise";
import { FillBlankExercise } from "@/components/lesson/FillBlankExercise";
import { MatchingExercise } from "@/components/lesson/MatchingExercise";
import { TranslationExercise } from "@/components/lesson/TranslationExercise";
import { LessonComplete } from "@/components/lesson/LessonComplete";
import { generateExercisesForLesson, type Exercise } from "@/types/lesson";

const Lesson = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const { user, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [xpEarned, setXpEarned] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  // Fetch lesson data
  const { data: lesson, isLoading: lessonLoading } = useQuery({
    queryKey: ["lesson", lessonId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lessons")
        .select(`*, languages(name, native_name, flag)`)
        .eq("id", lessonId)
        .single();

      if (error) throw error;
      return data;
    },
    enabled: !!lessonId && !!user,
  });

  // Generate exercises based on lesson
  const exercises: Exercise[] = useMemo(() => {
    if (!lesson) return [];
    const languageName = (lesson.languages as any)?.name || "Igbo";
    return generateExercisesForLesson(lesson.id, lesson.title, languageName);
  }, [lesson]);

  // Save progress mutation
  const saveProgressMutation = useMutation({
    mutationFn: async (progressData: {
      completed: boolean;
      score: number;
      xpEarned: number;
      heartsRemaining: number;
    }) => {
      if (!user || !lessonId) return;

      // Check if progress exists
      const { data: existingProgress } = await supabase
        .from("user_progress")
        .select("id")
        .eq("user_id", user.id)
        .eq("lesson_id", lessonId)
        .single();

      const progressPayload = {
        user_id: user.id,
        lesson_id: lessonId,
        completed: progressData.completed,
        score: progressData.score,
        xp_earned: progressData.xpEarned,
        hearts_remaining: progressData.heartsRemaining,
        completed_at: progressData.completed ? new Date().toISOString() : null,
      };

      if (existingProgress) {
        const { error } = await supabase
          .from("user_progress")
          .update(progressPayload)
          .eq("id", existingProgress.id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("user_progress").insert(progressPayload);
        if (error) throw error;
      }

      // Update user streaks
      const { data: streakData } = await supabase
        .from("user_streaks")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (streakData) {
        const today = new Date().toISOString().split("T")[0];
        const lastActivity = streakData.last_activity_date;
        let newStreak = streakData.current_streak || 0;

        if (lastActivity !== today) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split("T")[0];

          if (lastActivity === yesterdayStr) {
            newStreak += 1;
          } else if (lastActivity !== today) {
            newStreak = 1;
          }
        }

        await supabase
          .from("user_streaks")
          .update({
            current_streak: newStreak,
            longest_streak: Math.max(newStreak, streakData.longest_streak || 0),
            total_xp: (streakData.total_xp || 0) + progressData.xpEarned,
            total_lessons: (streakData.total_lessons || 0) + (progressData.completed ? 1 : 0),
            last_activity_date: today,
          })
          .eq("user_id", user.id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user_progress"] });
      queryClient.invalidateQueries({ queryKey: ["user_streaks"] });
    },
  });

  const handleAnswer = (isCorrect: boolean) => {
    const currentExercise = exercises[currentExerciseIndex];

    if (isCorrect) {
      setXpEarned((prev) => prev + currentExercise.xpReward);
      setCorrectAnswers((prev) => prev + 1);
    } else {
      setHearts((prev) => Math.max(0, prev - 1));
    }

    // Check if lesson is complete or hearts depleted
    if (currentExerciseIndex + 1 >= exercises.length || hearts - (isCorrect ? 0 : 1) <= 0) {
      setIsComplete(true);
      const finalScore = Math.round(
        ((correctAnswers + (isCorrect ? 1 : 0)) / exercises.length) * 100
      );
      const finalXp = xpEarned + (isCorrect ? currentExercise.xpReward : 0);

      saveProgressMutation.mutate({
        completed: hearts - (isCorrect ? 0 : 1) > 0,
        score: finalScore,
        xpEarned: finalXp,
        heartsRemaining: hearts - (isCorrect ? 0 : 1),
      });

      if (hearts - (isCorrect ? 0 : 1) <= 0) {
        toast.error("You ran out of hearts! Try again later.");
      }
    } else {
      setCurrentExerciseIndex((prev) => prev + 1);
    }
  };

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setHearts(5);
    setXpEarned(0);
    setCorrectAnswers(0);
    setIsComplete(false);
  };

  const handleExit = () => {
    // Save current progress before exiting
    if (currentExerciseIndex > 0) {
      const currentScore = Math.round((correctAnswers / currentExerciseIndex) * 100);
      saveProgressMutation.mutate({
        completed: false,
        score: currentScore,
        xpEarned,
        heartsRemaining: hearts,
      });
    }
    navigate("/dashboard");
  };

  if (authLoading || lessonLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-lg text-muted-foreground">Lesson not found</p>
        <Button asChild>
          <Link to="/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
    );
  }

  const currentExercise = exercises[currentExerciseIndex];
  const accuracy = exercises.length > 0 ? Math.round((correctAnswers / exercises.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleExit}
              className="shrink-0"
            >
              <X className="w-5 h-5" />
            </Button>
            <ExerciseProgress
              currentExercise={currentExerciseIndex + 1}
              totalExercises={exercises.length}
              hearts={hearts}
              xpEarned={xpEarned}
            />
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-2xl">
        <AnimatePresence mode="wait">
          {isComplete ? (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <LessonComplete
                lessonTitle={lesson.title}
                xpEarned={xpEarned}
                accuracy={accuracy}
                exercisesCompleted={exercises.length}
                onRestart={handleRestart}
              />
            </motion.div>
          ) : currentExercise ? (
            <motion.div
              key={currentExercise.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {currentExercise.type === "multiple_choice" && (
                <MultipleChoiceExercise
                  exercise={currentExercise}
                  onAnswer={handleAnswer}
                  languageName={(lesson.languages as any)?.name}
                />
              )}
              {currentExercise.type === "fill_blank" && (
                <FillBlankExercise
                  exercise={currentExercise}
                  onAnswer={handleAnswer}
                  languageName={(lesson.languages as any)?.name}
                />
              )}
              {currentExercise.type === "matching" && (
                <MatchingExercise
                  exercise={currentExercise}
                  onAnswer={handleAnswer}
                  languageName={(lesson.languages as any)?.name}
                />
              )}
              {currentExercise.type === "translation" && (
                <TranslationExercise
                  exercise={currentExercise}
                  onAnswer={handleAnswer}
                  languageName={(lesson.languages as any)?.name}
                />
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Lesson;
