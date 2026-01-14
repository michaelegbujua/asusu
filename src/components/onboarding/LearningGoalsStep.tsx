import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, Coffee, Clock, Target, Flame, Check } from "lucide-react";

interface LearningGoal {
  id: string;
  name: string;
  duration: string;
  description: string;
  icon: typeof Coffee;
  color: string;
  xpPerDay: number;
}

const learningGoals: LearningGoal[] = [
  {
    id: "casual",
    name: "Casual",
    duration: "5 min/day",
    description: "Perfect for busy schedules. Learn at a relaxed pace.",
    icon: Coffee,
    color: "from-blue-400 to-blue-500",
    xpPerDay: 10,
  },
  {
    id: "regular",
    name: "Regular",
    duration: "15 min/day",
    description: "Balanced learning with steady progress.",
    icon: Clock,
    color: "from-amber-400 to-amber-500",
    xpPerDay: 30,
  },
  {
    id: "serious",
    name: "Serious",
    duration: "30 min/day",
    description: "Committed learning for faster fluency.",
    icon: Target,
    color: "from-orange-400 to-orange-500",
    xpPerDay: 50,
  },
  {
    id: "intense",
    name: "Intense",
    duration: "60 min/day",
    description: "Maximum immersion for rapid progress.",
    icon: Flame,
    color: "from-red-400 to-red-500",
    xpPerDay: 100,
  },
];

interface LearningGoalsStepProps {
  onNext: (goal: string) => void;
  onBack: () => void;
}

export const LearningGoalsStep = ({ onNext, onBack }: LearningGoalsStepProps) => {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="max-w-2xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl md:text-4xl font-bold mb-3"
        >
          Set Your <span className="text-gradient-hero">Daily Goal</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground"
        >
          How much time can you dedicate to learning each day?
        </motion.p>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {learningGoals.map((goal, index) => {
          const isSelected = selectedGoal === goal.id;
          const Icon = goal.icon;
          
          return (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`relative overflow-hidden cursor-pointer transition-all duration-300 ${
                  isSelected 
                    ? "ring-2 ring-primary shadow-lg" 
                    : "hover:shadow-md"
                }`}
                onClick={() => setSelectedGoal(goal.id)}
              >
                {/* Selected indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                )}

                <div className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${goal.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-display text-lg font-bold">{goal.name}</h3>
                        <span className="text-sm text-primary font-medium">{goal.duration}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{goal.description}</p>
                      
                      {/* XP indicator */}
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full bg-gradient-to-r ${goal.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${(goal.xpPerDay / 100) * 100}%` }}
                            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">
                          {goal.xpPerDay} XP/day
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Motivation Text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center mb-8"
      >
        <p className="text-sm text-muted-foreground">
          💡 You can always change this later in your settings
        </p>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        
        <Button 
          onClick={() => selectedGoal && onNext(selectedGoal)}
          disabled={!selectedGoal}
          className="gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default LearningGoalsStep;
