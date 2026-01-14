import { motion } from "framer-motion";

interface OnboardingProgressProps {
  currentStep: number;
  totalSteps: number;
}

export const OnboardingProgress = ({ currentStep, totalSteps }: OnboardingProgressProps) => {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: totalSteps }, (_, i) => (
        <motion.div
          key={i}
          className={`h-2 rounded-full transition-colors ${
            i < currentStep
              ? "bg-primary"
              : i === currentStep
              ? "bg-primary/60"
              : "bg-muted"
          }`}
          initial={{ width: 24 }}
          animate={{ 
            width: i === currentStep ? 48 : 24,
          }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );
};

export default OnboardingProgress;
