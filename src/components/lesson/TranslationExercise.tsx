import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lightbulb, Check, X, Languages } from "lucide-react";
import type { Exercise } from "@/types/lesson";
import { useTTS, getLanguageCode } from "@/hooks/useTTS";
import { AudioButton } from "@/components/ui/AudioButton";

interface TranslationExerciseProps {
  exercise: Exercise;
  onAnswer: (isCorrect: boolean) => void;
  languageName?: string;
}

export const TranslationExercise = ({
  exercise,
  onAnswer,
  languageName = "en",
}: TranslationExerciseProps) => {
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const { speak, isSpeaking, isSupported } = useTTS();
  const langCode = getLanguageCode(languageName);

  const handleSpeak = (text: string) => {
    speak(text, { lang: langCode });
  };

  const handleSubmit = () => {
    if (!answer.trim() || hasSubmitted) return;

    // Case-insensitive, trim whitespace, handle special characters
    const normalizedAnswer = answer.trim().toLowerCase();
    const normalizedCorrect = exercise.correctAnswer?.trim().toLowerCase() || "";

    // Allow for slight variations (remove accents for comparison)
    const removeAccents = (str: string) =>
      str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    const correct =
      normalizedAnswer === normalizedCorrect ||
      removeAccents(normalizedAnswer) === removeAccents(normalizedCorrect);

    setIsCorrect(correct);
    setHasSubmitted(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (hasSubmitted) {
        handleContinue();
      } else {
        handleSubmit();
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Question */}
      <motion.div
        className="text-center space-y-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex justify-center">
          <div className="bg-primary/10 p-3 rounded-full">
            <Languages className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          <h2 className="text-xl md:text-2xl font-display font-bold">
            {exercise.question}
          </h2>
          <AudioButton
            onClick={() => handleSpeak(exercise.question)}
            isSpeaking={isSpeaking}
            isSupported={isSupported}
            size="md"
          />
        </div>
      </motion.div>

      {/* Input */}
      <motion.div
        className="max-w-md mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative">
          <Input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type the translation..."
            className={`text-lg py-6 text-center ${
              hasSubmitted
                ? isCorrect
                  ? "border-green-500 focus-visible:ring-green-500"
                  : "border-red-500 focus-visible:ring-red-500"
                : ""
            }`}
            disabled={hasSubmitted}
          />
          {hasSubmitted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {isCorrect ? (
                <Check className="w-6 h-6 text-green-500" />
              ) : (
                <X className="w-6 h-6 text-red-500" />
              )}
            </motion.div>
          )}
        </div>
        <p className="text-xs text-center text-muted-foreground mt-2">
          Don't worry about accents - we'll accept both versions
        </p>
      </motion.div>

      {/* Hint */}
      {exercise.hint && !hasSubmitted && (
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {showHint ? (
            <div className="bg-muted p-3 rounded-lg text-sm text-muted-foreground flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              {exercise.hint}
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowHint(true)}
              className="text-muted-foreground gap-2"
            >
              <Lightbulb className="w-4 h-4" />
              Show hint
            </Button>
          )}
        </motion.div>
      )}

      {/* Feedback */}
      {hasSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg text-center ${
            isCorrect
              ? "bg-green-500/20 border border-green-500/50"
              : "bg-red-500/20 border border-red-500/50"
          }`}
        >
          <p className={`font-bold ${isCorrect ? "text-green-600" : "text-red-600"}`}>
            {isCorrect ? "🎉 Excellent translation!" : "❌ Not quite right"}
          </p>
          {!isCorrect && (
            <p className="text-sm text-muted-foreground mt-1">
              The correct answer was:{" "}
              <span className="font-semibold">{exercise.correctAnswer}</span>
            </p>
          )}
        </motion.div>
      )}

      {/* Action Button */}
      <div className="flex justify-center">
        {!hasSubmitted ? (
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={!answer.trim()}
            className="px-12"
          >
            Check
          </Button>
        ) : (
          <Button size="lg" onClick={handleContinue} className="px-12">
            Continue
          </Button>
        )}
      </div>
    </div>
  );
};
