import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, RefreshCw } from "lucide-react";
import type { Exercise, MatchingPair } from "@/types/lesson";
import { useTTS, getLanguageCode } from "@/hooks/useTTS";
import { AudioButton } from "@/components/ui/AudioButton";

interface MatchingExerciseProps {
  exercise: Exercise;
  onAnswer: (isCorrect: boolean) => void;
  languageName?: string;
}

export const MatchingExercise = ({
  exercise,
  onAnswer,
  languageName = "en",
}: MatchingExerciseProps) => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const { speak, isSpeaking, isSupported } = useTTS();
  const langCode = getLanguageCode(languageName);

  const handleSpeak = (text: string, isNative: boolean = true) => {
    speak(text, { lang: isNative ? langCode : "en" });
  };

  // Shuffle right side options
  const shuffledRight = useMemo(() => {
    const pairs = exercise.matchingPairs || [];
    return [...pairs].sort(() => Math.random() - 0.5);
  }, [exercise.matchingPairs]);

  const handleLeftClick = (pairId: string) => {
    if (hasSubmitted || matches[pairId]) return;
    setSelectedLeft(pairId);
  };

  const handleRightClick = (right: string) => {
    if (hasSubmitted || !selectedLeft) return;

    // Check if this right option is already matched
    const isRightUsed = Object.values(matches).includes(right);
    if (isRightUsed) return;

    setMatches((prev) => ({
      ...prev,
      [selectedLeft]: right,
    }));
    setSelectedLeft(null);
  };

  const handleClearMatch = (pairId: string) => {
    if (hasSubmitted) return;
    setMatches((prev) => {
      const updated = { ...prev };
      delete updated[pairId];
      return updated;
    });
  };

  const handleSubmit = () => {
    if (hasSubmitted) return;

    const pairs = exercise.matchingPairs || [];
    const newResults: Record<string, boolean> = {};
    let allCorrect = true;

    pairs.forEach((pair) => {
      const isCorrect = matches[pair.id] === pair.right;
      newResults[pair.id] = isCorrect;
      if (!isCorrect) allCorrect = false;
    });

    setResults(newResults);
    setHasSubmitted(true);
  };

  const handleContinue = () => {
    const correctCount = Object.values(results).filter(Boolean).length;
    const totalCount = Object.values(results).length;
    // Consider correct if more than half are right
    onAnswer(correctCount >= totalCount / 2);
  };

  const allMatched =
    Object.keys(matches).length === (exercise.matchingPairs?.length || 0);

  const getLeftCardClasses = (pairId: string) => {
    const baseClasses = "p-3 cursor-pointer border-2 transition-all duration-200";

    if (hasSubmitted) {
      return results[pairId]
        ? `${baseClasses} border-green-500 bg-green-500/10`
        : `${baseClasses} border-red-500 bg-red-500/10`;
    }

    if (matches[pairId]) {
      return `${baseClasses} border-primary bg-primary/10`;
    }

    if (selectedLeft === pairId) {
      return `${baseClasses} border-primary ring-2 ring-primary/50`;
    }

    return `${baseClasses} border-border hover:border-primary/50`;
  };

  const getRightCardClasses = (right: string) => {
    const baseClasses = "p-3 cursor-pointer border-2 transition-all duration-200";
    const isUsed = Object.values(matches).includes(right);

    if (hasSubmitted) {
      return `${baseClasses} border-border opacity-50`;
    }

    if (isUsed) {
      return `${baseClasses} border-muted bg-muted/50 opacity-50`;
    }

    if (selectedLeft) {
      return `${baseClasses} border-border hover:border-primary/50 hover:bg-primary/5`;
    }

    return `${baseClasses} border-border`;
  };

  return (
    <div className="space-y-6">
      <motion.h2
        className="text-xl md:text-2xl font-display font-bold text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {exercise.question}
      </motion.h2>

      <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
        {/* Left Column */}
        <div className="space-y-3">
          {exercise.matchingPairs?.map((pair, index) => (
            <motion.div
              key={pair.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={getLeftCardClasses(pair.id)}
                onClick={() =>
                  matches[pair.id]
                    ? handleClearMatch(pair.id)
                    : handleLeftClick(pair.id)
                }
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <span className="font-medium">{pair.left}</span>
                    <AudioButton
                      onClick={() => handleSpeak(pair.left, true)}
                      isSpeaking={isSpeaking}
                      isSupported={isSupported}
                      size="sm"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    {matches[pair.id] && !hasSubmitted && (
                      <RefreshCw className="w-4 h-4 text-muted-foreground" />
                    )}
                    {hasSubmitted && (
                      results[pair.id] ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <X className="w-5 h-5 text-red-500" />
                      )
                    )}
                  </div>
                </div>
                {matches[pair.id] && (
                  <div className="mt-2 text-sm text-primary">
                    → {matches[pair.id]}
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          {shuffledRight.map((pair, index) => (
            <motion.div
              key={pair.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={getRightCardClasses(pair.right)}
                onClick={() => handleRightClick(pair.right)}
              >
                <div className="flex items-center gap-1">
                  <span className="font-medium">{pair.right}</span>
                  <AudioButton
                    onClick={() => handleSpeak(pair.right, false)}
                    isSpeaking={isSpeaking}
                    isSupported={isSupported}
                    size="sm"
                  />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Instructions */}
      {!hasSubmitted && !allMatched && (
        <p className="text-center text-sm text-muted-foreground">
          {selectedLeft
            ? "Now select the matching answer on the right"
            : "Select an item on the left to match"}
        </p>
      )}

      {/* Feedback */}
      {hasSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-lg text-center ${
            Object.values(results).every(Boolean)
              ? "bg-green-500/20 border border-green-500/50"
              : "bg-amber-500/20 border border-amber-500/50"
          }`}
        >
          <p className="font-bold">
            {Object.values(results).every(Boolean)
              ? "🎉 Perfect match!"
              : `You got ${Object.values(results).filter(Boolean).length} of ${
                  Object.values(results).length
                } correct!`}
          </p>
        </motion.div>
      )}

      {/* Action Button */}
      <div className="flex justify-center">
        {!hasSubmitted ? (
          <Button
            size="lg"
            onClick={handleSubmit}
            disabled={!allMatched}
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
