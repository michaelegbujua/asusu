import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X } from "lucide-react";
import type { Exercise, ExerciseOption } from "@/types/lesson";
import { useTTS, getLanguageCode } from "@/hooks/useTTS";
import { AudioButton } from "@/components/ui/AudioButton";

interface MultipleChoiceExerciseProps {
  exercise: Exercise;
  onAnswer: (isCorrect: boolean) => void;
  languageName?: string;
}

export const MultipleChoiceExercise = ({
  exercise,
  onAnswer,
  languageName = "en",
}: MultipleChoiceExerciseProps) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const { speak, isSpeaking, isSupported } = useTTS();
  const langCode = getLanguageCode(languageName);

  const handleSpeak = (text: string) => {
    speak(text, { lang: langCode });
  };

  const handleSelect = (optionId: string) => {
    if (hasSubmitted) return;
    setSelectedOption(optionId);
  };

  const handleSubmit = () => {
    if (!selectedOption || hasSubmitted) return;

    const selected = exercise.options?.find((o) => o.id === selectedOption);
    const correct = selected?.isCorrect || false;
    setIsCorrect(correct);
    setHasSubmitted(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
  };

  const getOptionClasses = (option: ExerciseOption) => {
    const baseClasses =
      "p-4 cursor-pointer border-2 transition-all duration-200";

    if (!hasSubmitted) {
      if (selectedOption === option.id) {
        return `${baseClasses} border-primary bg-primary/10`;
      }
      return `${baseClasses} border-border hover:border-primary/50 hover:bg-muted/50`;
    }

    // After submission
    if (option.isCorrect) {
      return `${baseClasses} border-green-500 bg-green-500/10`;
    }
    if (selectedOption === option.id && !option.isCorrect) {
      return `${baseClasses} border-red-500 bg-red-500/10`;
    }
    return `${baseClasses} border-border opacity-50`;
  };

  return (
    <div className="space-y-6">
      <motion.div
        className="flex items-center justify-center gap-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-xl md:text-2xl font-display font-bold text-center">
          {exercise.question}
        </h2>
        <AudioButton
          onClick={() => handleSpeak(exercise.question)}
          isSpeaking={isSpeaking}
          isSupported={isSupported}
          size="md"
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {exercise.options?.map((option, index) => (
          <motion.div
            key={option.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className={getOptionClasses(option)}
              onClick={() => handleSelect(option.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{option.text}</span>
                  <AudioButton
                    onClick={() => handleSpeak(option.text)}
                    isSpeaking={isSpeaking}
                    isSupported={isSupported}
                    size="sm"
                  />
                </div>
                {hasSubmitted && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {option.isCorrect ? (
                      <Check className="w-6 h-6 text-green-500" />
                    ) : selectedOption === option.id ? (
                      <X className="w-6 h-6 text-red-500" />
                    ) : null}
                  </motion.div>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Feedback */}
      {hasSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg ${
            isCorrect
              ? "bg-green-500/20 border border-green-500/50"
              : "bg-red-500/20 border border-red-500/50"
          }`}
        >
          <p className={`font-bold ${isCorrect ? "text-green-600" : "text-red-600"}`}>
            {isCorrect ? "🎉 Correct!" : "❌ Not quite!"}
          </p>
          {!isCorrect && (
            <p className="text-sm text-muted-foreground mt-1">
              The correct answer was:{" "}
              <span className="font-semibold">
                {exercise.options?.find((o) => o.isCorrect)?.text}
              </span>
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
            disabled={!selectedOption}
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
