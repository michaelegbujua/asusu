import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Check, X, ArrowRight } from "lucide-react";
import CowrieIcon from "@/components/ui/CowrieIcon";
import { useState } from "react";
import { Link } from "react-router-dom";

export const LessonPreview = () => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const correctAnswer = 1;

  const question = {
    word: "Bawo ni",
    pronunciation: "/ba-wo nee/",
    meaning: "How are you?",
    language: "Yoruba",
    options: [
      { id: 0, text: "Good morning", emoji: "🌅" },
      { id: 1, text: "How are you?", emoji: "👋" },
      { id: 2, text: "Thank you", emoji: "🙏" },
      { id: 3, text: "Goodbye", emoji: "👋" },
    ],
  };

  return (
    <section className="py-24 bg-muted">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Try a <span className="text-gradient-hero">Sample Lesson</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Experience our interactive learning format
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <Card className="p-6 shadow-xl">
            {/* Lives/Cowries */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <CowrieIcon key={i} size={20} filled={true} />
                ))}
              </div>
              <span className="text-sm font-medium text-muted-foreground">Lesson 1</span>
            </div>

            {/* Question */}
            <div className="text-center mb-8">
              <p className="text-sm text-muted-foreground mb-2">What does this mean?</p>
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-primary/10 rounded-2xl p-6 mb-4"
              >
                <h3 className="font-display text-3xl font-bold text-primary mb-1">
                  {question.word}
                </h3>
                <p className="text-sm text-muted-foreground">{question.pronunciation}</p>
              </motion.div>
              <Button variant="ghost" size="sm" className="gap-2">
                <Volume2 className="w-4 h-4" />
                Play Audio
              </Button>
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {question.options.map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedAnswer(option.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    selectedAnswer === option.id
                      ? selectedAnswer === correctAnswer
                        ? "border-success bg-success/10"
                        : "border-destructive bg-destructive/10"
                      : "border-border hover:border-primary/50 hover:bg-primary/5"
                  }`}
                >
                  <span className="text-2xl mb-2 block">{option.emoji}</span>
                  <span className="text-sm font-medium">{option.text}</span>
                  {selectedAnswer === option.id && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="float-right"
                    >
                      {selectedAnswer === correctAnswer ? (
                        <Check className="w-5 h-5 text-success" />
                      ) : (
                        <X className="w-5 h-5 text-destructive" />
                      )}
                    </motion.span>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Result */}
            {selectedAnswer !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-xl mb-4 ${
                  selectedAnswer === correctAnswer
                    ? "bg-success/10 border border-success/30"
                    : "bg-destructive/10 border border-destructive/30"
                }`}
              >
                {selectedAnswer === correctAnswer ? (
                  <p className="text-success font-medium">
                    ✨ Excellent! "Bawo ni" means "How are you?"
                  </p>
                ) : (
                  <p className="text-destructive font-medium">
                    Not quite! The correct answer is "How are you?"
                  </p>
                )}
              </motion.div>
            )}

            {/* Continue Button */}
            <Button className="w-full gap-2" size="lg" asChild>
              <Link to="/onboarding">
                Continue Learning
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default LessonPreview;
