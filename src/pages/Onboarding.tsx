import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { OnboardingProgress } from "@/components/onboarding/OnboardingProgress";
import { WelcomeStep } from "@/components/onboarding/WelcomeStep";
import { LanguageSelectionStep } from "@/components/onboarding/LanguageSelectionStep";
import { LearningGoalsStep } from "@/components/onboarding/LearningGoalsStep";
import { PlacementTestStep } from "@/components/onboarding/PlacementTestStep";
import { CowrieIcon } from "@/components/ui/CowrieIcon";

type OnboardingStep = "welcome" | "languages" | "goals" | "placement";

interface OnboardingData {
  languages: string[];
  goal: string;
  placementScore: number;
}

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    languages: [],
    goal: "",
    placementScore: 0,
  });

  const steps: OnboardingStep[] = ["welcome", "languages", "goals", "placement"];
  const currentStepIndex = steps.indexOf(currentStep);

  const handleComplete = (score?: number) => {
    const finalData = {
      ...onboardingData,
      placementScore: score ?? 0,
    };
    
    // In a real app, save to backend/localStorage
    console.log("Onboarding complete:", finalData);
    localStorage.setItem("onboardingData", JSON.stringify(finalData));
    localStorage.setItem("onboardingComplete", "true");
    
    // Navigate to dashboard or home
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      {/* Header with Progress */}
      {currentStep !== "welcome" && (
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
        >
          <div className="container py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CowrieIcon size={24} />
              <span className="font-display font-bold">Asusu</span>
            </div>
            <OnboardingProgress 
              currentStep={currentStepIndex} 
              totalSteps={steps.length} 
            />
          </div>
        </motion.header>
      )}

      {/* Main Content */}
      <main className={currentStep !== "welcome" ? "pt-20" : ""}>
        <AnimatePresence mode="wait">
          {currentStep === "welcome" && (
            <WelcomeStep 
              key="welcome"
              onNext={() => setCurrentStep("languages")} 
            />
          )}

          {currentStep === "languages" && (
            <LanguageSelectionStep
              key="languages"
              onNext={(languages) => {
                setOnboardingData(prev => ({ ...prev, languages }));
                setCurrentStep("goals");
              }}
              onBack={() => setCurrentStep("welcome")}
            />
          )}

          {currentStep === "goals" && (
            <LearningGoalsStep
              key="goals"
              onNext={(goal) => {
                setOnboardingData(prev => ({ ...prev, goal }));
                setCurrentStep("placement");
              }}
              onBack={() => setCurrentStep("languages")}
            />
          )}

          {currentStep === "placement" && (
            <PlacementTestStep
              key="placement"
              onNext={(score) => handleComplete(score)}
              onBack={() => setCurrentStep("goals")}
              onSkip={() => handleComplete(0)}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Onboarding;
