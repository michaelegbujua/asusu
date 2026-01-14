import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, SkipForward, Volume2, Check, X } from "lucide-react";
import { CowrieIcon } from "@/components/ui/CowrieIcon";

interface Question {
  id: number;
  type: "multiple-choice" | "matching" | "listening";
  question: string;
  options: string[];
  correctAnswer: number;
  audio?: string;
  hint?: string;
}

const placementQuestions: Question[] = [
  {
    id: 1,
    type: "multiple-choice",
    question: "How do you say 'Hello' in Yoruba?",
    options: ["Bawo ni", "Nagode", "Salam", "Nnọọ"],
    correctAnswer: 0,
    hint: "Think of a greeting you might hear in Lagos",
  },
  {
    id: 2,
    type: "multiple-choice",
    question: "What does 'Asante' mean in Swahili?",
    options: ["Goodbye", "Hello", "Thank you", "Please"],
    correctAnswer: 2,
    hint: "It's something you say when someone helps you",
  },
  {
    id: 3,
    type: "multiple-choice",
    question: "How do you say 'Mother' in Igbo?",
    options: ["Baba", "Nne", "Maama", "Iya"],
    correctAnswer: 1,
    hint: "It starts with 'N'",
  },
  {
    id: 4,
    type: "multiple-choice",
    question: "What is 'Sawubona' in Zulu?",
    options: ["Thank you", "I see you (Hello)", "Goodbye", "Good night"],
    correctAnswer: 1,
    hint: "It literally means 'I see you'",
  },
  {
    id: 5,
    type: "multiple-choice",
    question: "How do you say 'Water' in Hausa?",
    options: ["Ruwa", "Maji", "Amanzi", "Omi"],
    correctAnswer: 0,
    hint: "Think of the sound of flowing water",
  },
];

interface PlacementTestStepProps {
  onNext: (score: number) => void;
  onBack: () => void;
  onSkip: () => void;
}

export const PlacementTestStep = ({ onNext, onBack, onSkip }: PlacementTestStepProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isComplete, setIsComplete] = useState(false);

  const question = placementQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / placementQuestions.length) * 100;

  const handleAnswer = (answerIndex: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === question.correctAnswer) {
      setScore(prev => prev + 1);
    } else {
      setLives(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < placementQuestions.length - 1 && lives > 0) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
    }
  };

  const getLevel = () => {
    const percentage = (score / placementQuestions.length) * 100;
    if (percentage >= 80) return { level: "Intermediate", color: "text-yellow-500" };
    if (percentage >= 50) return { level: "Elementary", color: "text-blue-500" };
    return { level: "Beginner", color: "text-green-500" };
  };

  if (isComplete) {
    const { level, color } = getLevel();
    
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto px-4 py-8 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
        >
          <Check className="w-12 h-12 text-primary-foreground" />
        </motion.div>

        <h2 className="font-display text-3xl font-bold mb-2">Test Complete!</h2>
        <p className="text-muted-foreground mb-6">
          Based on your results, we recommend starting at:
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <span className={`font-display text-4xl font-bold ${color}`}>
            {level}
          </span>
          <p className="text-sm text-muted-foreground mt-2">
            You got {score} out of {placementQuestions.length} correct
          </p>
        </motion.div>

        <Button onClick={() => onNext(score)} size="lg" className="w-full">
          Start Learning
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-2xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        
        {/* Lives */}
        <div className="flex items-center gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 1 }}
              animate={{ 
                scale: i >= lives ? 0.8 : 1,
                opacity: i >= lives ? 0.3 : 1 
              }}
            >
              <CowrieIcon 
                size={24} 
                className={i >= lives ? "text-muted" : "text-primary"} 
              />
            </motion.div>
          ))}
        </div>

        <Button variant="ghost" size="sm" onClick={onSkip}>
          <SkipForward className="w-4 h-4 mr-1" />
          Skip
        </Button>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Question {currentQuestion + 1} of {placementQuestions.length}</span>
          <span className="font-medium">{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <Card className="p-6 mb-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-display text-xl font-bold">{question.question}</h3>
              {question.type === "listening" && (
                <Button variant="ghost" size="icon">
                  <Volume2 className="w-5 h-5" />
                </Button>
              )}
            </div>

            {question.hint && !showResult && (
              <p className="text-sm text-muted-foreground mb-4">
                💡 Hint: {question.hint}
              </p>
            )}

            <div className="grid gap-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    whileHover={!showResult ? { scale: 1.01 } : {}}
                    whileTap={!showResult ? { scale: 0.99 } : {}}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      showCorrect
                        ? "border-green-500 bg-green-500/10"
                        : showIncorrect
                        ? "border-red-500 bg-red-500/10"
                        : isSelected
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50 hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option}</span>
                      {showCorrect && <Check className="w-5 h-5 text-green-500" />}
                      {showIncorrect && <X className="w-5 h-5 text-red-500" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Continue Button */}
      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            <Button onClick={handleNext} className="w-full" size="lg">
              {currentQuestion < placementQuestions.length - 1 && lives > 0
                ? "Next Question"
                : "See Results"
              }
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PlacementTestStep;
